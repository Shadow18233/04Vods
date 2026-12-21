import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";
import Logo from "./Logo";
import { sortByDate, useContent } from "../lib/useContent";
import type { Vod } from "../lib/types";

const links = [
  { to: "/", label: "Inicio", end: true },
  { to: "/videos", label: "Vídeos" },
  { to: "/vod-reviews", label: "VOD Reviews" },
  { to: "/guias", label: "Guías" },
  { to: "/sobre-mi", label: "Sobre mí" },
  { to: "/contacto", label: "Contacto" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const vods = useContent<Vod[]>("vod-reviews.json");
  const latest = vods.data ? sortByDate(vods.data)[0] : undefined;
  const latestTo = latest ? `/vod-reviews/${latest.slug}` : "/vod-reviews";

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const item = ({ isActive }: { isActive: boolean }) =>
    `rounded-lg px-3 py-2 font-display text-sm font-semibold uppercase tracking-wider transition ${
      isActive ? "bg-volt/15 text-white" : "text-muted hover:bg-panel2 hover:text-white"
    }`;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition ${
        scrolled || open ? "border-line bg-ink/90 backdrop-blur-md" : "border-transparent bg-transparent"
      }`}
    >
      <div className="container-x flex h-16 items-center justify-between">
        <Logo onClick={() => setOpen(false)} />
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Principal">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.end} className={item}>
              {l.label}
            </NavLink>
          ))}
          <NavLink to={latestTo} className="btn btn-primary ml-3 !px-4 !py-2">
            Lo más reciente
          </NavLink>
        </nav>
        <button
          type="button"
          className="rounded-lg border border-line p-2 text-white lg:hidden"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={open}
          aria-controls="menu-movil"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
      {open && (
        <nav id="menu-movil" className="container-x flex flex-col gap-1 pb-4 lg:hidden" aria-label="Móvil">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.end} className={item} onClick={() => setOpen(false)}>
              {l.label}
            </NavLink>
          ))}
        </nav>
      )}
    </header>
  );
}
