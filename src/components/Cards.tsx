import { Link } from "react-router-dom";
import { Clock, ExternalLink, PlayCircle, ArrowRight, Check, X } from "lucide-react";
import Thumb from "./Thumb";
import type { Guide, Video, Vod } from "../lib/types";
import { autoThumb } from "../lib/media";
import { fmtDate } from "../lib/useContent";
import { readingTime } from "../lib/richtext";

export function VideoCard({ v }: { v: Video }) {
  return (
    <article className="card card-hover group flex h-full flex-col overflow-hidden">
      <a href={v.url} target="_blank" rel="noopener noreferrer" aria-label={`Ver vídeo: ${v.title}`} className="relative block">
        <Thumb src={v.thumbnail || autoThumb(v.url)} title={v.title} label={v.category} />
        <span className="absolute inset-0 flex items-center justify-center bg-ink/30 opacity-0 transition group-hover:opacity-100">
          <PlayCircle size={52} className="text-white drop-shadow" />
        </span>
        {v.duration && (
          <span className="absolute bottom-2 right-2 rounded bg-ink/85 px-1.5 py-0.5 font-mono text-xs text-white">{v.duration}</span>
        )}
      </a>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex flex-wrap items-center gap-2 text-xs text-muted">
          <span className="chip chip-accent">{v.category}</span>
          {v.sample && <span className="chip border-gold/50 text-gold">Ejemplo</span>}
          <span>{v.platform}</span>
          <span aria-hidden="true">·</span>
          <time dateTime={v.date}>{fmtDate(v.date)}</time>
        </div>
        <h3 className="text-lg leading-snug">{v.title}</h3>
        <p className="line-clamp-3 text-sm text-muted">{v.description}</p>
        <div className="mt-auto flex flex-wrap gap-1.5">
          {v.tags.map((t) => (
            <span key={t} className="chip">{t}</span>
          ))}
        </div>
        <a href={v.url} target="_blank" rel="noopener noreferrer" className="btn btn-ghost mt-1 !py-2.5">
          Ver vídeo <ExternalLink size={15} />
        </a>
      </div>
    </article>
  );
}

export function VodCard({ v }: { v: Vod }) {
  return (
    <article className="card card-hover flex h-full flex-col overflow-hidden">
      <Link to={`/vod-reviews/${v.slug}`} aria-label={`Ver análisis: ${v.title}`}>
        <Thumb src={v.thumbnail || autoThumb(v.url)} title={v.title} label={`${v.mode} · ${v.rank}`} />
      </Link>
      <div className="flex flex-1 flex-col gap-4 p-5">
        <div>
          <div className="mb-2 flex flex-wrap items-center gap-2 text-xs text-muted">
            <span className="chip chip-accent">{v.problem}</span>
            {v.sample && <span className="chip border-gold/50 text-gold">Ejemplo</span>}
            <time dateTime={v.date}>{fmtDate(v.date)}</time>
          </div>
          <h3 className="text-lg leading-snug">{v.title}</h3>
          <p className="mt-1 text-sm text-muted">
            {v.player} · {v.region} · {v.season}
            {v.result ? ` · ${v.result}` : ""}
          </p>
        </div>
        <dl className="space-y-3 text-sm">
          <div>
            <dt className="mb-1 flex items-center gap-1.5 font-display text-xs font-bold uppercase tracking-wider text-red-300">
              <X size={14} /> Problemas principales
            </dt>
            <dd className="text-slate-300">{v.errors.slice(0, 2).join(" · ")}</dd>
          </div>
          <div>
            <dt className="mb-1 flex items-center gap-1.5 font-display text-xs font-bold uppercase tracking-wider text-emerald-300">
              <Check size={14} /> Puntos fuertes
            </dt>
            <dd className="text-slate-300">{v.goodDecisions.slice(0, 2).join(" · ")}</dd>
          </div>
          <div>
            <dt className="mb-1 font-display text-xs font-bold uppercase tracking-wider text-gold">Recomendación</dt>
            <dd className="text-slate-300">{v.improvements[0]}</dd>
          </div>
        </dl>
        <div className="mt-auto flex flex-wrap gap-1.5">
          {v.tags.map((t) => (
            <span key={t} className="chip">{t}</span>
          ))}
        </div>
        <div className="flex gap-2">
          <Link to={`/vod-reviews/${v.slug}`} className="btn btn-primary flex-1 !py-2.5">
            Ver análisis <ArrowRight size={15} />
          </Link>
          <a
            href={v.url}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-ghost !px-3.5 !py-2.5"
            aria-label="Abrir la review en la plataforma original"
            title="Abrir en la plataforma original"
          >
            <ExternalLink size={16} />
          </a>
        </div>
      </div>
    </article>
  );
}

export function GuideCard({ g }: { g: Guide }) {
  const mins = g.readMinutes ?? readingTime(g.sections.map((s) => s.body).join(" "));
  return (
    <article className="card card-hover flex h-full flex-col overflow-hidden">
      <Link to={`/guias/${g.slug}`} aria-label={`Leer guía: ${g.title}`}>
        <Thumb src={g.image} title={g.title} label={g.category} />
      </Link>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex flex-wrap items-center gap-2 text-xs text-muted">
          <span className="chip chip-accent">{g.category}</span>
          {g.sample && <span className="chip border-gold/50 text-gold">Ejemplo</span>}
          <time dateTime={g.date}>{fmtDate(g.date)}</time>
          <span className="inline-flex items-center gap-1">
            <Clock size={12} /> {mins} min
          </span>
        </div>
        <h3 className="text-lg leading-snug">
          <Link to={`/guias/${g.slug}`} className="hover:text-blue-300">{g.title}</Link>
        </h3>
        <p className="line-clamp-3 text-sm text-muted">{g.summary}</p>
        <div className="mt-auto flex flex-wrap gap-1.5">
          {g.tags.map((t) => (
            <span key={t} className="chip">{t}</span>
          ))}
        </div>
      </div>
    </article>
  );
}
