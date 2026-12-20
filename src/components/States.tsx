import type { ReactNode } from "react";
import { AlertTriangle, SearchX } from "lucide-react";

export function CardSkeletons({ count = 6 }: { count?: number }) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3" aria-busy="true" aria-label="Cargando contenido">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="card overflow-hidden">
          <div className="skeleton aspect-video !rounded-none" />
          <div className="space-y-3 p-5">
            <div className="skeleton h-4 w-3/4" />
            <div className="skeleton h-3 w-full" />
            <div className="skeleton h-3 w-2/3" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function ErrorBox({ onRetry }: { onRetry?: () => void }) {
  return (
    <div role="alert" className="card flex flex-col items-center gap-3 p-10 text-center">
      <AlertTriangle className="text-gold" size={32} />
      <h3 className="text-xl">No se pudo cargar el contenido</h3>
      <p className="max-w-md text-sm text-muted">
        Revisa tu conexión o que el archivo JSON de contenido no tenga errores (una coma de más lo rompe).
      </p>
      {onRetry && (
        <button type="button" className="btn btn-ghost" onClick={onRetry}>
          Reintentar
        </button>
      )}
    </div>
  );
}

export function Empty({ title = "Sin resultados", children }: { title?: string; children?: ReactNode }) {
  return (
    <div className="card flex flex-col items-center gap-3 p-10 text-center">
      <SearchX className="text-volt" size={32} />
      <h3 className="text-xl">{title}</h3>
      {children && <div className="max-w-md text-sm text-muted">{children}</div>}
    </div>
  );
}
