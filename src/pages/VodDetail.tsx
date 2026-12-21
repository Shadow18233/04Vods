import { useState, type ReactNode } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, Check, ExternalLink, Lightbulb, Timer, TrendingUp, X } from "lucide-react";
import { usePageMeta } from "../lib/meta";
import { fmtDate, sortByDate, useContent } from "../lib/useContent";
import { toSeconds } from "../lib/media";
import type { Vod } from "../lib/types";
import Player from "../components/Player";
import ShareBar from "../components/ShareBar";
import { ErrorBox } from "../components/States";
import NotFound from "./NotFound";

function Block({ icon, title, tone, items }: { icon: ReactNode; title: string; tone: string; items: string[] }) {
  if (!items.length) return null;
  return (
    <section className="card p-6">
      <h2 className={`mb-4 flex items-center gap-2 text-xl ${tone}`}>
        {icon} {title}
      </h2>
      <ul className="space-y-2.5 text-slate-300">
        {items.map((t) => (
          <li key={t} className="flex gap-3">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-current opacity-60" aria-hidden="true" />
            <span>{t}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function VodDetail() {
  const { slug } = useParams();
  const { data, loading, error, retry } = useContent<Vod[]>("vod-reviews.json");
  const [start, setStart] = useState(0);
  const v = data?.find((x) => x.slug === slug);
  usePageMeta(v ? v.title : "VOD Review", v ? v.summary : "Análisis de partida de Fortnite.");

  if (loading) return <div className="container-x py-16"><div className="skeleton h-72" aria-busy="true" /></div>;
  if (error) return <div className="container-x py-16"><ErrorBox onRetry={retry} /></div>;
  if (!v) return <NotFound />;

  const ordered = sortByDate(data ?? []);
  const idx = ordered.findIndex((x) => x.slug === v.slug);
  const newer = idx > 0 ? ordered[idx - 1] : undefined;
  const older = idx >= 0 && idx < ordered.length - 1 ? ordered[idx + 1] : undefined;

  const info = [
    ["Jugador", v.player],
    ["Nivel", v.rank],
    ["Modo", v.mode],
    ["Región", v.region],
    ["Temporada", v.season],
    ["Tipo de partida", v.matchType],
    ...(v.result ? [["Resultado", v.result]] : []),
    ["Fecha", fmtDate(v.date)],
  ];

  return (
    <article className="container-x pb-4 pt-8">
      <Link to="/vod-reviews" className="mb-6 inline-flex items-center gap-2 text-sm text-muted hover:text-white">
        <ArrowLeft size={16} /> Todas las VOD reviews
      </Link>
      {v.sample && (
        <p role="note" className="mb-6 rounded-xl border border-gold/40 bg-gold/10 px-4 py-3 text-sm text-gold">
          Esto es un contenido de ejemplo. Bórralo (o quita «sample») cuando subas el tuyo.
        </p>
      )}
      <header className="mb-8 max-w-3xl">
        <p className="mb-3 font-display text-xs font-bold uppercase tracking-[.3em] text-gold">{v.problem}</p>
        <h1 className="text-3xl sm:text-5xl">{v.title}</h1>
        <p className="mt-4 text-lg text-muted">{v.summary}</p>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {v.tags.map((t) => <span key={t} className="chip">{t}</span>)}
        </div>
      </header>

      <div className="grid gap-8 lg:grid-cols-[1fr_340px]">
        <div className="space-y-6">
          <Player url={v.url} embed={v.embed} start={start} title={v.title} />
          <a href={v.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm text-blue-300 hover:text-white">
            Abrir en la plataforma original <ExternalLink size={14} />
          </a>

          <Block icon={<X size={20} />} title="Errores principales" tone="text-red-300" items={v.errors} />
          <Block icon={<Check size={20} />} title="Decisiones correctas" tone="text-emerald-300" items={v.goodDecisions} />
          <Block icon={<TrendingUp size={20} />} title="Puntos a mejorar" tone="text-blue-300" items={v.improvements} />
          <Block icon={<Lightbulb size={20} />} title="Consejos finales" tone="text-gold" items={v.finalTips} />
          <ShareBar title={v.title} path={`/vod-reviews/${v.slug}`} label="Comparte esta review" />
          {(newer || older) && (
            <nav aria-label="Otras reviews" className="grid gap-4 sm:grid-cols-2">
              {older ? (
                <Link to={`/vod-reviews/${older.slug}`} className="card card-hover p-5">
                  <p className="mb-1 flex items-center gap-1.5 text-xs uppercase tracking-wider text-muted"><ArrowLeft size={14} /> Review anterior</p>
                  <p className="font-display text-lg font-bold leading-snug text-white">{older.title}</p>
                </Link>
              ) : <span />}
              {newer && (
                <Link to={`/vod-reviews/${newer.slug}`} className="card card-hover p-5 sm:text-right">
                  <p className="mb-1 flex items-center gap-1.5 text-xs uppercase tracking-wider text-muted sm:justify-end">Review más reciente <ArrowRight size={14} /></p>
                  <p className="font-display text-lg font-bold leading-snug text-white">{newer.title}</p>
                </Link>
              )}
            </nav>
          )}
        </div>

        <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
          <section className="card p-6">
            <h2 className="mb-4 text-lg">Datos de la partida</h2>
            <dl className="space-y-2.5 text-sm">
              {info.map(([k, val]) => (
                <div key={k} className="flex justify-between gap-4 border-b border-line/60 pb-2 last:border-0 last:pb-0">
                  <dt className="text-muted">{k}</dt>
                  <dd className="text-right font-medium text-white">{val}</dd>
                </div>
              ))}
            </dl>
          </section>

          {v.moments.length > 0 && (
            <section className="card p-6">
              <h2 className="mb-4 flex items-center gap-2 text-lg"><Timer size={18} /> Momentos importantes</h2>
              <ol className="space-y-1">
                {v.moments.map((m) => (
                  <li key={m.time + m.label}>
                    <button
                      type="button"
                      onClick={() => {
                        setStart(toSeconds(m.time));
                        window.scrollTo({ top: 0, behavior: "smooth" });
                      }}
                      className="flex w-full items-start gap-3 rounded-lg px-2 py-2 text-left text-sm transition hover:bg-panel2"
                    >
                      <span className="shrink-0 rounded bg-volt/15 px-2 py-0.5 font-mono text-xs text-blue-200">{m.time}</span>
                      <span className="text-slate-300">{m.label}</span>
                    </button>
                  </li>
                ))}
              </ol>
              <p className="mt-3 text-xs text-slate-500">En YouTube y Twitch, al pulsar salta a ese minuto.</p>
            </section>
          )}
        </aside>
      </div>
    </article>
  );
}
