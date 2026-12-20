import { useMemo, useState } from "react";
import { usePageMeta } from "../lib/meta";
import { sortByDate, useContent } from "../lib/useContent";
import type { Video } from "../lib/types";
import { PageHeader } from "../components/PageHeader";
import { VideoCard } from "../components/Cards";
import { CardSkeletons, Empty, ErrorBox } from "../components/States";
import { ChipFilter, SearchBox, SortSelect } from "../components/Filters";

const PAGE = 9;

export default function Videos() {
  usePageMeta("Vídeos", "Todos los vídeos de Fortnite competitivo: guías, análisis, mecánicas y más.");
  const { data, loading, error, retry } = useContent<Video[]>("videos.json");
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("");
  const [dir, setDir] = useState<"desc" | "asc">("desc");
  const [shown, setShown] = useState(PAGE);

  const cats = useMemo(() => [...new Set((data ?? []).map((v) => v.category))].sort(), [data]);
  const list = useMemo(() => {
    const term = q.trim().toLowerCase();
    return sortByDate(data ?? [], dir).filter(
      (v) =>
        (!cat || v.category === cat) &&
        (!term || [v.title, v.description, v.category, v.platform, ...v.tags].join(" ").toLowerCase().includes(term)),
    );
  }, [data, q, cat, dir]);

  const reset = () => {
    setQ("");
    setCat("");
  };

  return (
    <>
      <PageHeader eyebrow="Biblioteca" title="Vídeos" text="Guías, análisis y mecánicas en vídeo. Se ven en YouTube, Twitch o TikTok." />
      <section className="container-x pb-8">
        <div className="grid gap-4 md:grid-cols-[1fr_260px]">
          <SearchBox value={q} onChange={(v) => { setQ(v); setShown(PAGE); }} placeholder="Buscar por título, etiqueta o plataforma" />
          <SortSelect value={dir} onChange={setDir} />
        </div>
        <div className="mt-4">
          <ChipFilter options={cats} value={cat} onChange={(v) => { setCat(v); setShown(PAGE); }} />
        </div>
      </section>
      <section className="container-x" aria-live="polite">
        {loading ? <CardSkeletons /> : error ? <ErrorBox onRetry={retry} /> : list.length === 0 ? (
          <Empty title={(data ?? []).length === 0 ? "Todavía no hay vídeos" : "No hay vídeos con esos filtros"}>
            {(data ?? []).length > 0 && <button type="button" className="btn btn-ghost mt-2" onClick={reset}>Quitar filtros</button>}
          </Empty>
        ) : (
          <>
            <p className="mb-4 text-sm text-muted">{list.length} {list.length === 1 ? "vídeo" : "vídeos"}</p>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {list.slice(0, shown).map((v) => (
                <VideoCard key={v.slug} v={v} />
              ))}
            </div>
            {shown < list.length && (
              <div className="mt-10 text-center">
                <button type="button" className="btn btn-ghost" onClick={() => setShown((n) => n + PAGE)}>
                  Cargar más ({list.length - shown})
                </button>
              </div>
            )}
          </>
        )}
      </section>
    </>
  );
}
