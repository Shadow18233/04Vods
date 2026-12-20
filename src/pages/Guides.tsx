import { useMemo, useState } from "react";
import { usePageMeta } from "../lib/meta";
import { sortByDate, useContent } from "../lib/useContent";
import type { Guide } from "../lib/types";
import { PageHeader } from "../components/PageHeader";
import { GuideCard } from "../components/Cards";
import { CardSkeletons, Empty, ErrorBox } from "../components/States";
import { ChipFilter, SearchBox, SortSelect } from "../components/Filters";

const PAGE = 9;

export default function Guides() {
  usePageMeta("Guías", "Guías escritas de Fortnite competitivo: mecánicas, rotaciones, edición, aim, mentalidad y más.");
  const { data, loading, error, retry } = useContent<Guide[]>("guias.json");
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("");
  const [dir, setDir] = useState<"desc" | "asc">("desc");
  const [shown, setShown] = useState(PAGE);

  const cats = useMemo(() => [...new Set((data ?? []).map((g) => g.category))].sort(), [data]);
  const list = useMemo(() => {
    const term = q.trim().toLowerCase();
    return sortByDate(data ?? [], dir).filter(
      (g) =>
        (!cat || g.category === cat) &&
        (!term || [g.title, g.summary, g.category, ...g.tags].join(" ").toLowerCase().includes(term)),
    );
  }, [data, q, cat, dir]);

  return (
    <>
      <PageHeader eyebrow="Formación" title="Guías" text="Artículos para consultar con calma, con índice, imágenes y vídeos." />
      <section className="container-x pb-8">
        <div className="grid gap-4 md:grid-cols-[1fr_260px]">
          <SearchBox value={q} onChange={(v) => { setQ(v); setShown(PAGE); }} placeholder="Buscar guías" />
          <SortSelect value={dir} onChange={setDir} />
        </div>
        <div className="mt-4">
          <ChipFilter options={cats} value={cat} onChange={(v) => { setCat(v); setShown(PAGE); }} />
        </div>
      </section>
      <section className="container-x" aria-live="polite">
        {loading ? <CardSkeletons /> : error ? <ErrorBox onRetry={retry} /> : list.length === 0 ? (
          <Empty title={(data ?? []).length === 0 ? "Todavía no hay guías" : "No hay guías con esos filtros"}>
            {(data ?? []).length > 0 && <button type="button" className="btn btn-ghost mt-2" onClick={() => { setQ(""); setCat(""); }}>Quitar filtros</button>}
          </Empty>
        ) : (
          <>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {list.slice(0, shown).map((g) => (
                <GuideCard key={g.slug} g={g} />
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
