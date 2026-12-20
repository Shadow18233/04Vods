export type Platform = "youtube" | "twitch" | "tiktok" | "other";

export type Parsed = { platform: Platform; id: string; isVod?: boolean };

export function parseVideoUrl(raw: string): Parsed {
  try {
    const u = new URL(raw);
    const host = u.hostname.replace(/^www\./, "").replace(/^m\./, "");
    if (host === "youtu.be") return { platform: "youtube", id: u.pathname.slice(1) };
    if (host === "youtube.com") {
      const v = u.searchParams.get("v");
      if (v) return { platform: "youtube", id: v };
      const m = u.pathname.match(/\/(embed|shorts|live)\/([\w-]+)/);
      if (m) return { platform: "youtube", id: m[2] };
    }
    if (host.endsWith("twitch.tv")) {
      const m = u.pathname.match(/\/videos\/(\d+)/);
      if (m) return { platform: "twitch", id: m[1], isVod: true };
      return { platform: "twitch", id: u.pathname.replace("/", "") };
    }
    if (host.endsWith("tiktok.com")) return { platform: "tiktok", id: "" };
  } catch {
    /* url no válida */
  }
  return { platform: "other", id: "" };
}

/** Miniatura automática para YouTube. Para el resto se usa una imagen generada. */
export function autoThumb(url: string): string | undefined {
  const p = parseVideoUrl(url);
  if (p.platform === "youtube" && p.id && p.id !== "REEMPLAZA") {
    return `https://img.youtube.com/vi/${p.id}/hqdefault.jpg`;
  }
  return undefined;
}

export function toSeconds(t: string): number {
  const parts = t.split(":").map((n) => parseInt(n, 10));
  if (parts.some(Number.isNaN)) return 0;
  return parts.reduce((acc, n) => acc * 60 + n, 0);
}

/** Devuelve la URL para un <iframe>, o null si esa plataforma solo admite enlace. */
export function embedSrc(url: string, start = 0, explicit?: string): string | null {
  if (explicit) return explicit;
  const p = parseVideoUrl(url);
  if (p.platform === "youtube" && p.id && p.id !== "REEMPLAZA") {
    return `https://www.youtube-nocookie.com/embed/${p.id}?rel=0${start ? `&start=${start}` : ""}`;
  }
  if (p.platform === "twitch" && p.id) {
    const parent = typeof window !== "undefined" ? window.location.hostname : "localhost";
    const h = Math.floor(start / 3600);
    const m = Math.floor((start % 3600) / 60);
    const s = start % 60;
    const time = start ? `&time=${h}h${m}m${s}s` : "";
    return p.isVod
      ? `https://player.twitch.tv/?video=v${p.id}&parent=${parent}&autoplay=false${time}`
      : `https://player.twitch.tv/?channel=${p.id}&parent=${parent}&autoplay=false`;
  }
  return null;
}
