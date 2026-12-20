import { useEffect, useState } from "react";
import { site } from "../config/site";

type State<T> = { data: T | null; loading: boolean; error: boolean };

const cache = new Map<string, unknown>();

/** Carga un archivo JSON de /public/content con estados de carga y error. */
export function useContent<T>(file: string): State<T> & { retry: () => void } {
  const [state, setState] = useState<State<T>>({
    data: (cache.get(file) as T) ?? null,
    loading: !cache.has(file),
    error: false,
  });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (cache.has(file) && attempt === 0) return;
    let alive = true;
    setState((s) => ({ ...s, loading: true, error: false }));
    fetch(`${import.meta.env.BASE_URL}content/${file}`)
      .then((r) => {
        if (!r.ok) throw new Error(String(r.status));
        return r.json();
      })
      .then((raw) => {
        const json = Array.isArray(raw) && !site.showSamples ? raw.filter((x) => !x?.sample) : raw;
        cache.set(file, json);
        if (alive) setState({ data: json as T, loading: false, error: false });
      })
      .catch(() => {
        if (alive) setState({ data: null, loading: false, error: true });
      });
    return () => {
      alive = false;
    };
  }, [file, attempt]);

  return { ...state, retry: () => setAttempt((n) => n + 1) };
}

export const sortByDate = <T extends { date: string }>(list: T[], dir: "desc" | "asc" = "desc") =>
  [...list].sort((a, b) => (dir === "desc" ? b.date.localeCompare(a.date) : a.date.localeCompare(b.date)));

export const fmtDate = (iso: string) => {
  const d = new Date(iso + "T00:00:00");
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("es-ES", { day: "numeric", month: "short", year: "numeric" });
};
