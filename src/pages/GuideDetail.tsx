import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Check, Clock, Link2, Send, Share2 } from "lucide-react";
import { site } from "../config/site";
import { usePageMeta } from "../lib/meta";
import { fmtDate, useContent } from "../lib/useContent";
import { RichText, readingTime } from "../lib/richtext";
import type { Guide } from "../lib/types";
import Player from "../components/Player";
import Thumb from "../components/Thumb";
import { ErrorBox } from "../components/States";
import NotFound from "./NotFound";

const anchor = (i: number) => `seccion-${i + 1}`;

export default function GuideDetail() {
  const { slug } = useParams();
  const { data, loading, error, retry } = useContent<Guide[]>("guias.json");
  const [copied, setCopied] = useState(false);
  const g = data?.find((x) => x.slug === slug);
  usePageMeta(g ? g.title : "Guía", g ? g.summary : "Guía de Fortnite competitivo.");

  if (loading) return <div className="container-x py-16"><div className="skeleton h-72" aria-busy="true" /></div>;
  if (error) return <div className="container-x py-16"><ErrorBox onRetry={retry} /></div>;
  if (!g) return <NotFound />;

  const mins = g.readMinutes ?? readingTime(g.sections.map((s) => s.body).join(" "));
  const pageUrl = (site.url ? `${site.url}${import.meta.env.BASE_URL.replace(/\/$/, "")}/guias/${g.slug}` : window.location.href);
  const text = encodeURIComponent(g.title);
  const u = encodeURIComponent(pageUrl);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(pageUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt("Copia este enlace:", pageUrl);
    }
  };

  const goTo = (i: number) => document.getElementById(anchor(i))?.scrollIntoView({ behavior: "smooth", block: "start" });

  return (
    <article className="container-x pb-4 pt-8">
      <Link to="/guias" className="mb-6 inline-flex items-center gap-2 text-sm text-muted hover:text-white">
        <ArrowLeft size={16} /> Todas las guías
      </Link>

      {g.sample && (
        <p role="note" className="mx-auto mb-6 max-w-3xl rounded-xl border border-gold/40 bg-gold/10 px-4 py-3 text-sm text-gold">
          Esto es un contenido de ejemplo. Bórralo (o quita «sample») cuando subas el tuyo.
        </p>
      )}
      <header className="mx-auto max-w-3xl">
        <p className="mb-3 font-display text-xs font-bold uppercase tracking-[.3em] text-gold">{g.category}</p>
        <h1 className="text-3xl sm:text-5xl">{g.title}</h1>
        <p className="mt-4 text-lg text-muted">{g.summary}</p>
        <div className="mt-5 flex flex-wrap items-center gap-3 text-sm text-muted">
          <time dateTime={g.date}>{fmtDate(g.date)}</time>
          <span className="inline-flex items-center gap-1"><Clock size={14} /> {mins} min de lectura</span>
          {g.tags.map((t) => <span key={t} className="chip">{t}</span>)}
        </div>
      </header>

      <div className="mx-auto mt-8 max-w-3xl overflow-hidden rounded-2xl border border-line">
        <Thumb src={g.image} title={g.title} label={g.category} />
      </div>

      <div className="mx-auto mt-10 grid max-w-5xl gap-10 lg:grid-cols-[220px_1fr]">
        <nav aria-label="Índice de la guía" className="lg:sticky lg:top-24 lg:self-start">
          <h2 className="mb-3 font-display text-sm uppercase tracking-wider text-white">Índice</h2>
          <ol className="space-y-1 border-l border-line">
            {g.sections.map((s, i) => (
              <li key={s.title}>
                <button
                  type="button"
                  onClick={() => goTo(i)}
                  className="-ml-px w-full border-l border-transparent py-1.5 pl-4 text-left text-sm text-muted transition hover:border-volt hover:text-white"
                >
                  {s.title}
                </button>
              </li>
            ))}
          </ol>
        </nav>

        <div className="min-w-0 space-y-12">
          {g.sections.map((s, i) => (
            <section key={s.title} id={anchor(i)} className="scroll-mt-24">
              <h2 className="mb-4 text-2xl sm:text-3xl">{s.title}</h2>
              <RichText text={s.body} />
              {s.image && (
                <img src={s.image} alt={`Imagen de la sección: ${s.title}`} loading="lazy" className="mt-5 w-full rounded-xl border border-line" />
              )}
              {s.video && <div className="mt-5"><Player url={s.video} title={`Vídeo: ${s.title}`} /></div>}
            </section>
          ))}

          <section className="card flex flex-wrap items-center justify-between gap-4 p-5" aria-label="Compartir">
            <p className="flex items-center gap-2 font-display text-sm uppercase tracking-wider text-white">
              <Share2 size={16} /> Comparte esta guía
            </p>
            <div className="flex flex-wrap gap-2">
              <button type="button" onClick={copy} className="btn btn-ghost !px-4 !py-2">
                {copied ? <><Check size={15} /> Copiado</> : <><Link2 size={15} /> Copiar enlace</>}
              </button>
              <a className="btn btn-ghost !px-4 !py-2" target="_blank" rel="noopener noreferrer" href={`https://twitter.com/intent/tweet?text=${text}&url=${u}`}>X</a>
              <a className="btn btn-ghost !px-4 !py-2" target="_blank" rel="noopener noreferrer" href={`https://wa.me/?text=${text}%20${u}`}>WhatsApp</a>
              <a className="btn btn-ghost !px-4 !py-2" target="_blank" rel="noopener noreferrer" href={`https://t.me/share/url?url=${u}&text=${text}`}><Send size={14} /> Telegram</a>
            </div>
          </section>
        </div>
      </div>
    </article>
  );
}
