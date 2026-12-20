import { Link } from "react-router-dom";
import { Youtube, Twitch, Twitter, MessageCircle, Music2 } from "lucide-react";
import Logo from "./Logo";
import { site } from "../config/site";

export const socialList = [
  { key: "youtube", label: "YouTube", Icon: Youtube },
  { key: "twitch", label: "Twitch", Icon: Twitch },
  { key: "tiktok", label: "TikTok", Icon: Music2 },
  { key: "x", label: "X (Twitter)", Icon: Twitter },
  { key: "discord", label: "Discord", Icon: MessageCircle },
  { key: "discord2", label: "Discord (segundo servidor)", Icon: MessageCircle },
] as const;

export function SocialLinks({ size = 20 }: { size?: number }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {socialList
        .filter((s) => site.socials[s.key])
        .map(({ key, label, Icon }) => (
          <li key={key}>
            <a
              href={site.socials[key]}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              title={label}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-panel text-muted transition hover:border-volt/60 hover:text-white"
            >
              <Icon size={size} />
            </a>
          </li>
        ))}
    </ul>
  );
}

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-line bg-panel/40">
      <div className="container-x grid gap-10 py-12 md:grid-cols-[1.4fr_1fr_1fr]">
        <div className="space-y-4">
          <Logo />
          <p className="max-w-sm text-sm text-muted">
            {site.tagline}.
          </p>
          <SocialLinks />
        </div>
        <nav aria-label="Contenido" className="space-y-3">
          <h2 className="font-display text-sm uppercase tracking-wider text-white">Contenido</h2>
          <ul className="space-y-2 text-sm text-muted">
            <li><Link className="hover:text-white" to="/videos">Vídeos</Link></li>
            <li><Link className="hover:text-white" to="/vod-reviews">VOD Reviews</Link></li>
            <li><Link className="hover:text-white" to="/guias">Guías</Link></li>
          </ul>
        </nav>
        <nav aria-label="Más" className="space-y-3">
          <h2 className="font-display text-sm uppercase tracking-wider text-white">La web</h2>
          <ul className="space-y-2 text-sm text-muted">
            <li><Link className="hover:text-white" to="/sobre-mi">Sobre mí</Link></li>
            <li><Link className="hover:text-white" to="/contacto">Contacto</Link></li>
          </ul>
        </nav>
      </div>
      <div className="border-t border-line py-5 text-center text-xs text-slate-500">
        <p className="container-x">
          © {new Date().getFullYear()} {site.name}. Web no oficial: no está afiliada ni respaldada por Epic Games. Fortnite
          es una marca de Epic Games.
        </p>
      </div>
    </footer>
  );
}
