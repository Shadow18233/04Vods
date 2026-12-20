import { ExternalLink, Target } from "lucide-react";
import { site } from "../config/site";

export default function Goals() {
  if (!site.goals.length) return null;
  return (
    <div>
      <div className="grid gap-5 md:grid-cols-2">
        {site.goals.map((g) => {
          const pct = Math.max(0, Math.min(100, Math.round((g.current / g.target) * 100)));
          return (
            <article key={g.title} className="card p-6">
              <h3 className="flex items-center gap-2.5 text-xl">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-volt/15 text-blue-200">
                  <Target size={18} />
                </span>
                {g.title}
              </h3>
              <p className="mt-5 flex items-baseline justify-between font-display">
                <span className="text-4xl font-extrabold text-white">
                  {g.current.toLocaleString("es-ES")}
                  <span className="ml-1 text-base font-semibold text-muted">{g.unit}</span>
                </span>
                <span className="text-muted">meta: {g.target.toLocaleString("es-ES")}</span>
              </p>
              <div
                className="mt-3 h-2.5 overflow-hidden rounded-full bg-panel2"
                role="progressbar"
                aria-label={g.title}
                aria-valuemin={0}
                aria-valuemax={g.target}
                aria-valuenow={g.current}
              >
                <div className="h-full rounded-full bg-gradient-to-r from-volt to-violet transition-all duration-700" style={{ width: `${pct}%` }} />
              </div>
              <p className="mt-2 text-sm text-muted">{pct}% completado</p>
              {g.note && <p className="mt-3 text-sm text-slate-400">{g.note}</p>}
            </article>
          );
        })}
      </div>
      {site.trackerUrl && (
        <a href={site.trackerUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ghost mt-5">
          Ver mi perfil en Fortnite Tracker <ExternalLink size={15} />
        </a>
      )}
    </div>
  );
}
