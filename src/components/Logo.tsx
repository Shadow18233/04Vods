import { Link } from "react-router-dom";
import { site } from "../config/site";

export default function Logo({ onClick }: { onClick?: () => void }) {
  return (
    <Link to="/" onClick={onClick} className="group flex items-center gap-2.5" aria-label={`${site.name}, ir al inicio`}>
      {site.logoImage ? (
        <img src={site.logoImage} alt={`Logo de ${site.name}`} className="h-9 w-9 rounded-lg object-cover" />
      ) : (
        <svg viewBox="0 0 64 64" className="h-9 w-9 transition group-hover:rotate-6" aria-hidden="true">
          <defs>
            <linearGradient id="lg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#4D7CFF" />
              <stop offset="1" stopColor="#8B5CF6" />
            </linearGradient>
          </defs>
          <path d="M32 6 56 19v26L32 58 8 45V19z" fill="none" stroke="url(#lg)" strokeWidth="5" strokeLinejoin="round" />
          <path d="M23 24h19M23 32h14M23 40h8" stroke="#FFD24A" strokeWidth="5" strokeLinecap="round" />
        </svg>
      )}
      <span className="font-display text-xl font-extrabold uppercase tracking-wider text-white">{site.name}</span>
    </Link>
  );
}
