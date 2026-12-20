import { Link } from "react-router-dom";
import { Briefcase, Compass, Film, Users } from "lucide-react";
import { site } from "../config/site";
import { usePageMeta } from "../lib/meta";
import { PageHeader } from "../components/PageHeader";
import { SocialLinks } from "../components/Footer";
import Reveal from "../components/Reveal";
import Goals from "../components/Goals";

function List({ icon, title, items }: { icon: React.ReactNode; title: string; items: string[] }) {
  return (
    <section className="card h-full p-6">
      <h2 className="mb-4 flex items-center gap-2.5 text-xl">
        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-volt/15 text-blue-200">{icon}</span>
        {title}
      </h2>
      <ul className="space-y-2.5 text-slate-300">
        {items.map((t) => (
          <li key={t} className="flex gap-3">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" aria-hidden="true" />
            <span>{t}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function About() {
  usePageMeta("Sobre mí", "Quién soy, qué contenido hago y cómo ayudo a mejorar en Fortnite competitivo.");
  const a = site.about;
  return (
    <>
      <PageHeader eyebrow="Quién soy" title={a.title} />
      <section className="container-x grid items-start gap-10 md:grid-cols-[280px_1fr]">
        <div className="mx-auto w-full max-w-[280px]">
          {site.avatarImage ? (
            <img src={site.avatarImage} alt={`Foto de ${site.name}`} className="aspect-square w-full rounded-3xl border border-line object-cover shadow-glow" />
          ) : (
            <div
              role="img"
              aria-label="Zona reservada para tu foto o avatar"
              className="flex aspect-square w-full items-center justify-center rounded-3xl border border-line bg-gradient-to-br from-volt/30 to-violet/30 font-display text-7xl font-extrabold text-white shadow-glow"
            >
              {site.name.slice(0, 2)}
            </div>
          )}
          <div className="mt-5 flex justify-center"><SocialLinks /></div>
        </div>
        <div>
          <p className="text-xl leading-relaxed text-slate-200">{a.intro}</p>
          <Link to="/contacto" className="btn btn-primary mt-6">Contactar</Link>
        </div>
      </section>
      <section className="container-x mt-14 grid gap-5 md:grid-cols-2">
        {a.experience.length > 0 && <Reveal><List icon={<Briefcase size={18} />} title="Experiencia" items={a.experience} /></Reveal>}
        <Reveal delay={80}><List icon={<Film size={18} />} title="Contenido que hacemos" items={a.content} /></Reveal>
        <Reveal><List icon={<Users size={18} />} title="A quién ayudamos" items={a.helps} /></Reveal>
        <Reveal delay={80}><List icon={<Compass size={18} />} title="Nuestra forma de trabajar" items={a.method} /></Reveal>
      </section>
      <section className="container-x mt-16">
        <h2 className="mb-6 text-3xl">{site.goalsTitle}</h2>
        <Goals />
      </section>
    </>
  );
}
