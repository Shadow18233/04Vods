import { Search } from "lucide-react";

export function SearchBox({ value, onChange, placeholder }: { value: string; onChange: (v: string) => void; placeholder: string }) {
  return (
    <div className="relative">
      <label htmlFor="buscar" className="sr-only">Buscar</label>
      <Search size={18} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted" />
      <input
        id="buscar"
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="input !pl-10"
      />
    </div>
  );
}

export function SelectFilter({
  id,
  label,
  value,
  onChange,
  options,
  allLabel = "Todos",
}: {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: string[];
  allLabel?: string;
}) {
  return (
    <div>
      <label htmlFor={id} className="label">{label}</label>
      <select id={id} value={value} onChange={(e) => onChange(e.target.value)} className="input">
        <option value="">{allLabel}</option>
        {options.map((o) => (
          <option key={o} value={o}>{o}</option>
        ))}
      </select>
    </div>
  );
}

export function SortSelect({ value, onChange }: { value: "desc" | "asc"; onChange: (v: "desc" | "asc") => void }) {
  return (
    <div>
      <label htmlFor="orden" className="label">Ordenar por fecha</label>
      <select id="orden" value={value} onChange={(e) => onChange(e.target.value as "desc" | "asc")} className="input">
        <option value="desc">Recientes primero</option>
        <option value="asc">Antiguos primero</option>
      </select>
    </div>
  );
}

export function ChipFilter({ options, value, onChange, allLabel = "Todo" }: { options: string[]; value: string; onChange: (v: string) => void; allLabel?: string }) {
  const base = "rounded-full border px-3.5 py-1.5 text-sm font-medium transition";
  return (
    <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrar por categoría">
      {[["", allLabel], ...options.map((o) => [o, o])].map(([v, l]) => (
        <button
          key={v || "all"}
          type="button"
          aria-pressed={value === v}
          onClick={() => onChange(v)}
          className={`${base} ${value === v ? "border-volt bg-volt/20 text-white" : "border-line bg-panel text-muted hover:text-white"}`}
        >
          {l}
        </button>
      ))}
    </div>
  );
}
