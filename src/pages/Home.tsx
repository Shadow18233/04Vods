import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Quote, Sparkles } from "lucide-react";
import { site } from "../config/site";
import { usePageMeta } from "../lib/meta";
import { sortByDate, useContent } from "../lib/useContent";
import type { Guide, Video, Vod } from "../lib/types";
import { GuideCard, VideoCard, VodCard } from "../components/Cards";
import { CardSkeletons, ErrorBox } from "../components/States";
import { SectionTitle } from "../components/PageHeader";
import Reveal from "../components/Reveal";
import Thumb from "../components/Thumb";
import Goals from "../components/Goals";
import { autoThumb } from "../lib/media";
import { fmtDate } from "../lib/useContent";

function Counter({ to, suffix }: { to: number; suffix: string }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setN(to);
      return;
    }
    let raf = 0;
    const t0 = performance.now();
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / 1200);
      setN(Math.round(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [to]);
  return (
    <>
      {n}
      {suffix}
    </>
  );
}

export default function Home() {
  usePageMeta("", site.hero.title);
  const videos = useContent<Video[]>("videos.json");
  const vods = useContent<Vod[]>("vod-reviews.json");
  const guides = useContent<Guide[]>("guias.json");

  const latestVod = vods.data ? sortByDate(vods.data)[0] : undefined;
  const real = (a?: { sample?: boolean }[] | null) => (a ?? []).filter((x) => !x.sample).length;
  const stats = [
    { value: real(videos.data), label: "Vídeos publicados" },
    { value: real(vods.data), label: "VOD reviews realizadas" },
  ].filter((s) => s.value > 0);
  type Feat = { kind: string; to: string; href?: string; title: string; text: string; date: string; thumb?: string };
  const featuredAll: Feat[] = [
    ...(vods.data ?? []).filter((x) => x.featured).map((x) => ({ kind: "VOD Review", to: `/vod-reviews/${x.slug}`, title: x.title, text: x.summary, date: x.date, thumb: x.thumbnail || autoThumb(x.url) })),
    ...(guides.data ?? []).filter((x) => x.featured).map((x) => ({ kind: "Guía", to: `/guias/${x.slug}`, title: x.title, text: x.summary, date: x.date, thumb: x.image })),
    ...(videos.data ?? []).filter((x) => x.featured).map((x) => ({ kind: "Vídeo", to: "", title: x.title, text: x.description, date: x.date, thumb: x.thumbnail || autoThumb(x.url), href: x.url })),
  ]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 3);

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div
            className="absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_at_30%_25%,black,transparent_70%)]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(77,124,255,.14) 1px,transparent 1px),linear-gradient(90deg,rgba(77,124,255,.14) 1px,transparent 1px)",
              backgroundSize: "48px 48px",
            }}
          />
          <svg className="absolute right-[-8%] top-[-10%] h-[120%] w-[70%] opacity-[.18]" viewBox="0 0 400 400">
            <defs>
              <linearGradient id="hg" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#4D7CFF" />
                <stop offset="1" stopColor="#8B5CF6" />
              </linearGradient>
            </defs>
            {[0, 1, 2, 3].map((i) => (
              <path key={i} d={`M200 ${20 + i * 30} 360 ${110 + i * 22}v${130 - i * 44}L200 ${380 - i * 30} 40 ${240 - i * 22}v${-130 + i * 44}z`} fill="none" stroke="url(#hg)" strokeWidth="2" />
            ))}
          </svg>
          <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-ink to-transparent" />
        </div>
        <div className="container-x relative grid items-center gap-10 py-16 sm:py-24 lg:grid-cols-[1.25fr_1fr]">
          <div className="animate-rise">
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-volt/40 bg-volt/10 px-3.5 py-1.5 font-display text-xs font-bold uppercase tracking-[.25em] text-blue-200">
              <Sparkles size={14} /> {site.hero.eyebrow}
            </p>
            <h1 className="text-4xl leading-[1.05] sm:text-6xl">
              {site.hero.title}
            </h1>
            <p className="mt-6 max-w-xl text-lg text-muted">{site.hero.subtitle}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to={site.hero.primaryCta.to} className="btn btn-primary">
                {site.hero.primaryCta.label} <ArrowRight size={16} />
              </Link>
              <Link to={site.hero.secondaryCta.to} className="btn btn-ghost">
                {site.hero.secondaryCta.label}
              </Link>
            </div>
          </div>

          {/* Tarjeta con lo último */}
          <div className="animate-rise [animation-delay:150ms]">
            {latestVod ? (
              <Link to={`/vod-reviews/${latestVod.slug}`} className="card card-hover block overflow-hidden shadow-glow">
                <Thumb src={latestVod.thumbnail || autoThumb(latestVod.url)} title={latestVod.title} label={site.hero.latestLabel} />
                <div className="space-y-2 p-5">
                  <p className="font-display text-xs font-bold uppercase tracking-[.25em] text-gold">Última VOD review</p>
                  <h2 className="text-xl">{latestVod.title}</h2>
                  <p className="text-sm text-muted">
                    {latestVod.player} · {latestVod.rank} · {fmtDate(latestVod.date)}
                  </p>
                </div>
              </Link>
            ) : vods.loading ? (
              <div className="card skeleton aspect-[4/3]" aria-hidden="true" />
            ) : (
              <div className="card flex aspect-[4/3] flex-col items-center justify-center gap-2 p-8 text-center shadow-glow">
                <p className="font-display text-xs font-bold uppercase tracking-[.25em] text-gold">Próximamente</p>
                <p className="font-display text-2xl font-bold text-white">La primera VOD review está en camino</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* STATS */}
      {site.showStats && stats.length > 0 && (
        <section aria-label="Estadísticas" className="container-x">
          <Reveal>
            <ul className={`grid gap-px overflow-hidden rounded-2xl border border-line bg-line ${stats.length > 1 ? "grid-cols-2" : "grid-cols-1"}`}>
              {stats.map((s) => (
                <li key={s.label} className="bg-panel p-6 text-center">
                  <p className="bg-gradient-to-r from-blue-300 to-violet-300 bg-clip-text font-display text-4xl font-extrabold text-transparent sm:text-5xl">
                    <Counter to={s.value} suffix="" />
                  </p>
                  <p className="mt-1 text-sm text-muted">{s.label}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        </section>
      )}

      {/* CÓMO HACEMOS UNA REVIEW */}
      {site.about.method.length > 0 && (
        <section className="container-x pt-20">
          <SectionTitle eyebrow="Método" title="Cómo hacemos una review" />
          <ol className="grid gap-5 md:grid-cols-3">
            {site.about.method.map((step, i) => (
              <Reveal key={step} delay={i * 80}>
                <li className="card h-full p-6">
                  <span className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-volt to-violet font-display text-lg font-extrabold text-white">
                    {i + 1}
                  </span>
                  <p className="text-slate-200">{step}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </section>
      )}

      {/* OBJETIVOS */}
      <section className="container-x pt-20">
        <SectionTitle eyebrow="Meta del año" title={site.goalsTitle} />
        <Reveal><Goals /></Reveal>
      </section>

      {/* DESTACADO */}
      {featuredAll.length > 0 && (
        <section className="container-x pt-20">
          <SectionTitle eyebrow="Para empezar" title="Contenido destacado" />
          <div className="grid gap-5 md:grid-cols-3">
            {featuredAll.map((f, i) => {
              const inner = (
                <>
                  <Thumb src={f.thumb} title={f.title} label={f.kind} />
                  <div className="space-y-2 p-5">
                    <p className="text-xs text-muted">{fmtDate(f.date)}</p>
                    <h3 className="text-lg leading-snug">{f.title}</h3>
                    <p className="line-clamp-3 text-sm text-muted">{f.text}</p>
                  </div>
                </>
              );
              return (
                <Reveal key={f.title} delay={i * 80}>
                  {f.href ? (
                    <a href={f.href} target="_blank" rel="noopener noreferrer" className="card card-hover block h-full overflow-hidden">
                      {inner}
                    </a>
                  ) : (
                    <Link to={f.to} className="card card-hover block h-full overflow-hidden">
                      {inner}
                    </Link>
                  )}
                </Reveal>
              );
            })}
          </div>
        </section>
      )}

      {/* ÚLTIMOS VÍDEOS */}
      {(videos.loading || videos.error || (videos.data ?? []).length > 0) && (
      <section className="container-x pt-20">
        <SectionTitle
          eyebrow="Vídeos"
          title="Últimos vídeos"
          action={<Link to="/videos" className="btn btn-ghost !py-2">Ver todos <ArrowRight size={15} /></Link>}
        />
        {videos.loading ? <CardSkeletons count={3} /> : videos.error ? <ErrorBox onRetry={videos.retry} /> : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {sortByDate(videos.data ?? []).slice(0, 3).map((v, i) => (
              <Reveal key={v.slug} delay={i * 80}><VideoCard v={v} /></Reveal>
            ))}
          </div>
        )}
      </section>

      )}

      {/* ÚLTIMAS VOD REVIEWS */}
      {(vods.loading || vods.error || (vods.data ?? []).length > 0) && (
      <section className="container-x pt-20">
        <SectionTitle
          eyebrow="Análisis"
          title="Últimas VOD reviews"
          action={<Link to="/vod-reviews" className="btn btn-ghost !py-2">Ver todas <ArrowRight size={15} /></Link>}
        />
        {vods.loading ? <CardSkeletons count={3} /> : vods.error ? <ErrorBox onRetry={vods.retry} /> : (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {sortByDate(vods.data ?? []).slice(0, 3).map((v, i) => (
              <Reveal key={v.slug} delay={i * 80}><VodCard v={v} /></Reveal>
            ))}
          </div>
        )}
      </section>

      )}

      {/* GUÍAS */}
      {(guides.loading || guides.error || (guides.data ?? []).length > 0) && (
      <section className="container-x pt-20">
        <SectionTitle
          eyebrow="Guías"
          title="Para consultar cuando quieras"
          action={<Link to="/guias" className="btn btn-ghost !py-2">Ver guías <ArrowRight size={15} /></Link>}
        />
        {guides.loading ? <CardSkeletons count={3} /> : guides.error ? <ErrorBox onRetry={guides.retry} /> : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {sortByDate(guides.data ?? []).slice(0, 3).map((g, i) => (
              <Reveal key={g.slug} delay={i * 80}><GuideCard g={g} /></Reveal>
            ))}
          </div>
        )}
      </section>

      )}

      {/* TESTIMONIOS */}
      {site.testimonials.length > 0 && (
        <section className="container-x pt-20">
          <SectionTitle eyebrow="Opiniones" title="Lo que dicen los jugadores" />
          <div className="grid gap-5 md:grid-cols-2">
            {site.testimonials.map((t, i) => (
              <Reveal key={t.name} delay={i * 80}>
                <figure className="card h-full p-6">
                  <Quote className="mb-3 text-violet" size={24} />
                  <blockquote className="text-slate-200">{t.text}</blockquote>
                  <figcaption className="mt-4 text-sm">
                    <span className="font-semibold text-white">{t.name}</span>
                    <span className="text-muted"> · {t.role}</span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </section>
      )}

      {/* CTA FINAL */}
      <section className="container-x pt-24">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-volt/40 bg-gradient-to-br from-volt/20 via-panel to-violet/20 p-8 text-center shadow-glow sm:p-14">
            <h2 className="mx-auto max-w-2xl text-3xl sm:text-4xl">{site.finalCta.title}</h2>
            <p className="mx-auto mt-4 max-w-xl text-muted">{site.finalCta.text}</p>
            <Link to={site.finalCta.button.to} className="btn btn-primary mt-8">
              {site.finalCta.button.label} <ArrowRight size={16} />
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
