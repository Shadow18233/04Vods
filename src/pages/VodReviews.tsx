import { useMemo, useState } from "react";
import { usePageMeta } from "../lib/meta";
import { sortByDate, useContent } from "../lib/useContent";
import type { Vod } from "../lib/types";
import { PageHeader } from "../components/PageHeader";
import { VodCard } from "../components/Cards";
import { CardSkeletons, Empty, ErrorBox } from "../components/States";
import { SearchBox, SelectFilter, SortSelect } from "../components/Filters";

const PAGE = 6;
const uniq = (list: string[]) => [...new Set(list)].sort();

export default function VodReviews() {
  usePageMeta("VOD Reviews", "Análisis de partidas de Fortnite: errores, aciertos y recomendaciones concretas para mejorar.");
  const { data, loading, error, retry } = useContent<Vod[]>("vod-reviews.json");
  const [q, setQ] = useState("");
  const [f, setF] = useState({ rank: "", region: "", season: "", matchType: "", problem: "" });
  const [dir, setDir] = useState<"desc" | "asc">("desc");
  const [shown, setShown] = useState(PAGE);

  const opts = useMemo(() => {
    const d = data ?? [];
    return {
      rank: uniq(d.map((v) => v.rank)),
      region: uniq(d.map((v) => v.region)),
      season: uniq(d.map((v) => v.season)),
      matchType: uniq(d.map((v) => v.matchType)),
      problem: uniq(d.map((v) => v.problem)),
    };
  }, [data]);

  const list = useMemo(() => {
    const term = q.trim().toLowerCase();
    return sortByDate(data ?? [], dir).filter(
      (v) =>
        (!f.rank || v.rank === f.rank) &&
        (!f.region || v.region === f.region) &&
        (!f.season || v.season === f.season) &&
        (!f.matchType || v.matchType === f.matchType) &&
        (!f.problem || v.problem === f.problem) &&
        (!term || [v.title, v.player, v.summary, v.mode, ...v.tags].join(" ").toLowerCase().includes(term)),
    );
  }, [data, q, f, dir]);

  const set = (k: keyof typeof f) => (v: string) => {
    setF((o) => ({ ...o, [k]: v }));
    setShown(PAGE);
  };
  const active = q || Object.values(f).some(Boolean);

  return (
    <>
      <PageHeader
        eyebrow="Análisis"
        title="VOD Reviews"
        text="Partidas analizadas momento a momento: qué falló, qué salió bien y qué hacer distinto la próxima vez."
      />
      <section className="container-x pb-8">
        <SearchBox value={q} onChange={(v) => { setQ(v); setShown(PAGE); }} placeholder="Buscar por título, jugador o etiqueta" />
        <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">
          <SelectFilter id="f-nivel" label="Nivel" value={f.rank} onChange={set("rank")} options={opts.rank} />
          <SelectFilter id="f-region" label="Región" value={f.region} onChange={set("region")} options={opts.region} />
          <SelectFilter id="f-temp" label="Temporada" value={f.season} onChange={set("season")} options={opts.season} />
          <SelectFilter id="f-tipo" label="Tipo de partida" value={f.matchType} onChange={set("matchType")} options={opts.matchType} />
          <SelectFilter id="f-prob" label="Problema" value={f.problem} onChange={set("problem")} options={opts.problem} />
          <SortSelect value={dir} onChange={setDir} />
        </div>
        {active && (
          <button
            type="button"
            className="mt-4 text-sm text-blue-300 underline underline-offset-4 hover:text-white"
            onClick={() => { setQ(""); setF({ rank: "", region: "", season: "", matchType: "", problem: "" }); }}
          >
            Quitar todos los filtros
          </button>
        )}
      </section>
      <section className="container-x" aria-live="polite">
        {loading ? <CardSkeletons count={3} /> : error ? <ErrorBox onRetry={retry} /> : list.length === 0 ? (
          <Empty title={(data ?? []).length === 0 ? "Todavía no hay reviews" : "No hay reviews con esos filtros"}>{(data ?? []).length === 0 ? "La primera llegará pronto." : "Prueba a quitar alguno de los filtros."}</Empty>
        ) : (
          <>
            <p className="mb-4 text-sm text-muted">{list.length} {list.length === 1 ? "review" : "reviews"}</p>
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {list.slice(0, shown).map((v) => (
                <VodCard key={v.slug} v={v} />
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
