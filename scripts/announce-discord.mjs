// Avisa en Discord cuando se añade contenido nuevo (VOD review, vídeo o guía).
// Lo ejecuta GitHub automáticamente (ver .github/workflows/anunciar-discord.yml).
// Compara los archivos JSON del último commit con los del anterior y manda un
// mensaje por cada elemento nuevo que NO sea de ejemplo.
//
// Variables:
//   DISCORD_WEBHOOK_URL  (secreto de GitHub) dirección del webhook de Discord
//   SITE_URL             (variable de GitHub) dirección de tu web, sin barra final
//   DRY_RUN=1            solo enseña el mensaje en pantalla, no lo envía
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";

const webhook = process.env.DISCORD_WEBHOOK_URL || "";
const siteUrl = (process.env.SITE_URL || "").replace(/\/$/, "");
const dry = process.env.DRY_RUN === "1";

if (!webhook && !dry) {
  console.log("ℹ No hay DISCORD_WEBHOOK_URL: no se envía ningún aviso (mira el README para activarlo).");
  process.exit(0);
}

const git = (...args) => {
  try {
    return execFileSync("git", args, { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] });
  } catch {
    return null;
  }
};

const readNow = (f) => (existsSync(f) ? JSON.parse(readFileSync(f, "utf8")) : []);
const readBefore = (f) => {
  const raw = git("show", `HEAD~1:${f}`);
  if (raw === null) return null; // el archivo no existía o es el primer commit
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
};

const types = [
  {
    file: "public/content/vod-reviews.json",
    label: "Nueva VOD review",
    color: 0x4d7cff,
    link: (x) => (siteUrl ? `${siteUrl}/vod-reviews/${x.slug}` : x.url),
    fields: (x) => [
      { name: "Jugador", value: x.player || "-", inline: true },
      { name: "Nivel", value: x.rank || "-", inline: true },
      { name: "Modo", value: x.mode || "-", inline: true },
      ...(x.errors?.length ? [{ name: "Principal problema", value: String(x.errors[0]).slice(0, 200) }] : []),
    ],
    text: (x) => x.summary,
  },
  {
    file: "public/content/videos.json",
    label: "Nuevo vídeo",
    color: 0x8b5cf6,
    link: (x) => x.url,
    fields: (x) => [
      { name: "Categoría", value: x.category || "-", inline: true },
      { name: "Plataforma", value: x.platform || "-", inline: true },
    ],
    text: (x) => x.description,
  },
  {
    file: "public/content/guias.json",
    label: "Nueva guía",
    color: 0xffd24a,
    link: (x) => (siteUrl ? `${siteUrl}/guias/${x.slug}` : ""),
    fields: (x) => [{ name: "Categoría", value: x.category || "-", inline: true }],
    text: (x) => x.summary,
  },
];

const messages = [];
for (const t of types) {
  const before = readBefore(t.file);
  if (before === null) continue; // sin referencia anterior: no anunciamos nada
  const known = new Set(before.map((x) => x.slug));
  for (const x of readNow(t.file)) {
    if (x.sample || known.has(x.slug)) continue;
    const url = t.link(x);
    messages.push({
      embeds: [
        {
          title: `${t.label}: ${x.title}`.slice(0, 256),
          description: String(t.text(x) || "").slice(0, 400),
          url: url || undefined,
          color: t.color,
          fields: t.fields(x),
          footer: { text: "04Vods" },
          timestamp: new Date().toISOString(),
        },
      ],
    });
  }
}

if (!messages.length) {
  console.log("ℹ No hay contenido nuevo que anunciar.");
  process.exit(0);
}

for (const m of messages) {
  if (dry) {
    console.log("--- MENSAJE (prueba, no se envía) ---");
    console.log(JSON.stringify(m, null, 2));
    continue;
  }
  const r = await fetch(webhook, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(m) });
  if (!r.ok) {
    console.error(`✖ Discord respondió ${r.status}. Revisa que el webhook sea correcto.`);
    process.exit(1);
  }
  console.log(`✔ Aviso enviado: ${m.embeds[0].title}`);
  await new Promise((res) => setTimeout(res, 1200)); // respeta el límite de Discord
}
