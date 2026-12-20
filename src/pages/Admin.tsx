import { useMemo, useState } from "react";
import { Check, Copy } from "lucide-react";
import { usePageMeta } from "../lib/meta";
import { PageHeader } from "../components/PageHeader";

type Kind = "video" | "vod" | "guide";
type Field = {
  key: string;
  label: string;
  type?: "text" | "date" | "area" | "select" | "check";
  options?: string[];
  hint?: string;
  required?: boolean;
};

const GUIDE_CATEGORIES = [
  "Mecánicas",
  "Piezas y construcciones",
  "Edición",
  "Aim",
  "Rotaciones",
  "Toma de decisiones",
  "Endgame",
  "Mentalidad competitiva",
  "Configuración",
  "Análisis de errores",
];

const FIELDS: Record<Kind, { file: string; fields: Field[] }> = {
  video: {
    file: "videos.json",
    fields: [
      { key: "title", label: "Título", required: true },
      { key: "description", label: "Descripción corta", type: "area", required: true },
      { key: "date", label: "Fecha", type: "date", required: true },
      { key: "category", label: "Categoría", hint: "Guía, Análisis, Mecánicas, Competitivo...", required: true },
      { key: "duration", label: "Duración (opcional)", hint: "12:30" },
      { key: "platform", label: "Plataforma", type: "select", options: ["YouTube", "Twitch", "TikTok", "Otra"] },
      { key: "url", label: "Enlace del vídeo", required: true },
      { key: "thumbnail", label: "Miniatura (opcional)", hint: "En YouTube se saca sola" },
      { key: "tags", label: "Etiquetas", hint: "Separadas por comas" },
      { key: "featured", label: "Mostrar en destacados de la portada", type: "check" },
    ],
  },
  vod: {
    file: "vod-reviews.json",
    fields: [
      { key: "title", label: "Título", required: true },
      { key: "player", label: "Nombre del jugador", required: true },
      { key: "date", label: "Fecha", type: "date", required: true },
      { key: "rank", label: "Rango o nivel", hint: "Campeón, Élite, Unreal...", required: true },
      { key: "mode", label: "Modo de juego", hint: "Ranked Dúos, Scrims, Torneo...", required: true },
      { key: "region", label: "Región", hint: "EU, NAC, BR...", required: true },
      { key: "season", label: "Temporada", hint: "Capítulo 6 · T1", required: true },
      { key: "matchType", label: "Tipo de partida", hint: "Ranked, Scrim, Torneo", required: true },
      { key: "result", label: "Resultado (opcional)", hint: "Top 3 · 6 eliminaciones" },
      { key: "problem", label: "Problema analizado (para filtrar)", hint: "Rotaciones, Endgame, Aim...", required: true },
      { key: "summary", label: "Resumen del análisis", type: "area", required: true },
      { key: "errors", label: "Errores principales", type: "area", hint: "Uno por línea" },
      { key: "goodDecisions", label: "Decisiones correctas", type: "area", hint: "Una por línea" },
      { key: "improvements", label: "Puntos a mejorar", type: "area", hint: "Uno por línea" },
      { key: "finalTips", label: "Consejos finales", type: "area", hint: "Uno por línea" },
      { key: "moments", label: "Momentos importantes", type: "area", hint: "Uno por línea: 03:25 | Rota tarde y pierde la zona" },
      { key: "tags", label: "Etiquetas", hint: "Separadas por comas" },
      { key: "url", label: "Enlace del vídeo", required: true },
      { key: "embed", label: "Código de inserción (opcional)", hint: "Solo la URL del src del iframe" },
      { key: "thumbnail", label: "Miniatura (opcional)" },
      { key: "featured", label: "Mostrar en destacados de la portada", type: "check" },
    ],
  },
  guide: {
    file: "guias.json",
    fields: [
      { key: "title", label: "Título", required: true },
      { key: "date", label: "Fecha", type: "date", required: true },
      { key: "category", label: "Categoría", type: "select", options: GUIDE_CATEGORIES },
      { key: "readMinutes", label: "Minutos de lectura (opcional)", hint: "Si lo dejas vacío se calcula solo" },
      { key: "summary", label: "Resumen", type: "area", required: true },
      { key: "image", label: "Imagen destacada (opcional)" },
      { key: "tags", label: "Etiquetas", hint: "Separadas por comas" },
      {
        key: "sections",
        label: "Contenido por secciones",
        type: "area",
        hint: "Cada sección empieza con una línea '## Título'. Listas con '- '. **negrita** funciona.",
        required: true,
      },
      { key: "featured", label: "Mostrar en destacados de la portada", type: "check" },
    ],
  },
};

const slugify = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const lines = (s: string) => s.split("\n").map((l) => l.trim()).filter(Boolean);
const csv = (s: string) => s.split(",").map((t) => t.trim()).filter(Boolean);
const today = () => new Date().toISOString().slice(0, 10);

function build(kind: Kind, v: Record<string, string | boolean>) {
  const s = (k: string) => String(v[k] ?? "").trim();
  const base = { slug: slugify(s("title")) || "nuevo" };
  if (kind === "video") {
    return {
      ...base,
      title: s("title"),
      description: s("description"),
      date: s("date") || today(),
      category: s("category"),
      ...(s("duration") && { duration: s("duration") }),
      platform: s("platform") || "YouTube",
      url: s("url"),
      ...(s("thumbnail") && { thumbnail: s("thumbnail") }),
      tags: csv(s("tags")),
      ...(v.featured && { featured: true }),
    };
  }
  if (kind === "vod") {
    return {
      ...base,
      title: s("title"),
      player: s("player"),
      date: s("date") || today(),
      rank: s("rank"),
      mode: s("mode"),
      region: s("region"),
      season: s("season"),
      matchType: s("matchType"),
      ...(s("result") && { result: s("result") }),
      problem: s("problem"),
      summary: s("summary"),
      errors: lines(s("errors")),
      goodDecisions: lines(s("goodDecisions")),
      improvements: lines(s("improvements")),
      finalTips: lines(s("finalTips")),
      moments: lines(s("moments")).map((l) => {
        const [time, ...rest] = l.split("|");
        return { time: time.trim(), label: rest.join("|").trim() };
      }),
      tags: csv(s("tags")),
      url: s("url"),
      ...(s("embed") && { embed: s("embed") }),
      ...(s("thumbnail") && { thumbnail: s("thumbnail") }),
      ...(v.featured && { featured: true }),
    };
  }
  const parts = s("sections").split(/^##\s+/m).map((p) => p.trim()).filter(Boolean);
  return {
    ...base,
    title: s("title"),
    date: s("date") || today(),
    category: s("category") || GUIDE_CATEGORIES[0],
    ...(s("readMinutes") && { readMinutes: Number(s("readMinutes")) }),
    summary: s("summary"),
    ...(s("image") && { image: s("image") }),
    tags: csv(s("tags")),
    sections: parts.map((p) => {
      const [title, ...body] = p.split("\n");
      return { title: title.trim(), body: body.join("\n").trim() };
    }),
    ...(v.featured && { featured: true }),
  };
}

export default function Admin() {
  usePageMeta("Generador de contenido", "Herramienta para preparar entradas de contenido.", true);
  const [kind, setKind] = useState<Kind>("vod");
  const [values, setValues] = useState<Record<Kind, Record<string, string | boolean>>>({ video: {}, vod: {}, guide: {} });
  const [copied, setCopied] = useState(false);

  const conf = FIELDS[kind];
  const v = values[kind];
  const json = useMemo(() => JSON.stringify(build(kind, v), null, 2), [kind, v]);
  const set = (k: string, val: string | boolean) => setValues((o) => ({ ...o, [kind]: { ...o[kind], [k]: val } }));

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(json + ",");
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* el usuario puede seleccionar el texto a mano */
    }
  };

  const tabs: [Kind, string][] = [["vod", "VOD review"], ["video", "Vídeo"], ["guide", "Guía"]];

  return (
    <>
      <PageHeader
        eyebrow="Herramienta"
        title="Generador de contenido"
        text="Rellena el formulario, copia el resultado y pégalo en el archivo JSON. Esta página no guarda nada ni cambia la web: solo prepara el texto."
      />
      <section className="container-x grid gap-8 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <div className="mb-6 flex flex-wrap gap-2" role="tablist" aria-label="Tipo de contenido">
            {tabs.map(([k, l]) => (
              <button
                key={k}
                role="tab"
                aria-selected={kind === k}
                type="button"
                onClick={() => setKind(k)}
                className={`rounded-full border px-4 py-2 font-display text-sm font-semibold uppercase tracking-wider transition ${
                  kind === k ? "border-volt bg-volt/20 text-white" : "border-line bg-panel text-muted hover:text-white"
                }`}
              >
                {l}
              </button>
            ))}
          </div>
          <form className="card space-y-4 p-6" onSubmit={(e) => e.preventDefault()}>
            {conf.fields.map((f) => {
              const id = `${kind}-${f.key}`;
              if (f.type === "check")
                return (
                  <label key={f.key} htmlFor={id} className="flex items-center gap-3 text-sm text-slate-300">
                    <input id={id} type="checkbox" checked={Boolean(v[f.key])} onChange={(e) => set(f.key, e.target.checked)} className="h-4 w-4 accent-[#4D7CFF]" />
                    {f.label}
                  </label>
                );
              return (
                <div key={f.key}>
                  <label htmlFor={id} className="label">{f.label}{f.required ? " *" : ""}</label>
                  {f.type === "area" ? (
                    <textarea id={id} rows={f.key === "sections" ? 10 : 3} value={String(v[f.key] ?? "")} onChange={(e) => set(f.key, e.target.value)} className="input resize-y" />
                  ) : f.type === "select" ? (
                    <select id={id} value={String(v[f.key] ?? f.options?.[0] ?? "")} onChange={(e) => set(f.key, e.target.value)} className="input">
                      {f.options?.map((o) => <option key={o}>{o}</option>)}
                    </select>
                  ) : (
                    <input id={id} type={f.type === "date" ? "date" : "text"} value={String(v[f.key] ?? (f.type === "date" ? today() : ""))} onChange={(e) => set(f.key, e.target.value)} className="input" />
                  )}
                  {f.hint && <p className="mt-1 text-xs text-slate-500">{f.hint}</p>}
                </div>
              );
            })}
          </form>
        </div>

        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="card p-6">
            <h2 className="mb-2 text-lg">Resultado</h2>
            <ol className="mb-4 list-decimal space-y-1 pl-5 text-sm text-muted">
              <li>Pulsa «Copiar».</li>
              <li>Abre <code className="text-gold">public/content/{conf.file}</code>.</li>
              <li>Pega justo después del primer <code className="text-gold">[</code>.</li>
              <li>Guarda y sube el cambio.</li>
            </ol>
            <pre className="max-h-[420px] overflow-auto rounded-xl border border-line bg-ink p-4 text-xs leading-relaxed text-slate-300">{json}</pre>
            <button type="button" onClick={copy} className="btn btn-primary mt-4 w-full">
              {copied ? <><Check size={16} /> Copiado</> : <><Copy size={16} /> Copiar</>}
            </button>
            <p className="mt-3 text-xs text-slate-500">La coma del final ya va incluida para que puedas pegarlo al principio de la lista.</p>
          </div>
        </aside>
      </section>
    </>
  );
}
