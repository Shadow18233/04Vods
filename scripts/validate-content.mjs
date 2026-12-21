// Revisa los tres archivos de contenido ANTES de compilar la web.
// Si hay un error (una coma de más, un campo que falta...) lo explica en español
// y detiene la publicación. Así la web que ya está online no se rompe nunca:
// Netlify y Cloudflare mantienen la versión anterior hasta que arregles el archivo.
import { readFileSync, existsSync } from "node:fs";

const dir = new URL("../public/content/", import.meta.url);
const problems = [];

const isDate = (s) => typeof s === "string" && /^\d{4}-\d{2}-\d{2}$/.test(s) && !Number.isNaN(new Date(s + "T00:00:00").getTime());
const isUrl = (s) => typeof s === "string" && /^https?:\/\/\S+$/.test(s);
const isStr = (s) => typeof s === "string" && s.trim() !== "";
const isStrArr = (a) => Array.isArray(a) && a.every((x) => typeof x === "string");

const specs = {
  "videos.json": {
    label: "vídeo",
    check: (x, err) => {
      for (const k of ["slug", "title", "description", "category", "platform"]) if (!isStr(x[k])) err(`falta «${k}»`);
      if (!isDate(x.date)) err("«date» debe ser una fecha como 2026-12-20");
      if (!isUrl(x.url)) err("«url» debe empezar por https://");
      if (x.platform && !["YouTube", "Twitch", "TikTok", "Otra"].includes(x.platform)) err("«platform» debe ser YouTube, Twitch, TikTok u Otra");
      if (!isStrArr(x.tags)) err("«tags» debe ser una lista, por ejemplo [\"aim\", \"ranked\"]");
    },
  },
  "vod-reviews.json": {
    label: "VOD review",
    check: (x, err) => {
      for (const k of ["slug", "title", "player", "rank", "mode", "region", "season", "matchType", "problem", "summary"]) if (!isStr(x[k])) err(`falta «${k}»`);
      if (!isDate(x.date)) err("«date» debe ser una fecha como 2026-12-20");
      if (!isUrl(x.url)) err("«url» debe empezar por https://");
      for (const k of ["errors", "goodDecisions", "improvements", "finalTips", "tags"]) if (!isStrArr(x[k])) err(`«${k}» debe ser una lista de textos entre corchetes [ ]`);
      if (!Array.isArray(x.moments)) err("«moments» debe ser una lista (puede ir vacía: [])");
      else
        x.moments.forEach((m, i) => {
          if (!m || !/^\d{1,2}(:\d{2}){1,2}$/.test(m.time ?? "")) err(`momento ${i + 1}: «time» debe ser como 03:25 o 1:02:30`);
          if (!isStr(m?.label)) err(`momento ${i + 1}: falta «label»`);
        });
    },
  },
  "guias.json": {
    label: "guía",
    check: (x, err) => {
      for (const k of ["slug", "title", "category", "summary"]) if (!isStr(x[k])) err(`falta «${k}»`);
      if (!isDate(x.date)) err("«date» debe ser una fecha como 2026-12-20");
      if (!isStrArr(x.tags)) err("«tags» debe ser una lista de textos entre corchetes [ ]");
      if (!Array.isArray(x.sections) || x.sections.length === 0) err("«sections» debe tener al menos una sección");
      else
        x.sections.forEach((s, i) => {
          if (!isStr(s?.title) || !isStr(s?.body)) err(`sección ${i + 1}: necesita «title» y «body»`);
        });
    },
  },
};

for (const [file, spec] of Object.entries(specs)) {
  const url = new URL(file, dir);
  if (!existsSync(url)) {
    problems.push(`${file}: no existe el archivo.`);
    continue;
  }
  const raw = readFileSync(url, "utf8");
  let data;
  try {
    data = JSON.parse(raw);
  } catch (e) {
    const m = /position (\d+)/.exec(e.message);
    const line = m ? raw.slice(0, Number(m[1])).split("\n").length : null;
    problems.push(`${file}: el archivo tiene un error de formato${line ? ` cerca de la línea ${line}` : ""}. Suele ser una coma de más o de menos, o unas comillas sin cerrar. Pega el archivo en https://jsonlint.com para verlo.`);
    continue;
  }
  if (!Array.isArray(data)) {
    problems.push(`${file}: debe empezar con [ y acabar con ].`);
    continue;
  }
  const seen = new Set();
  data.forEach((x, i) => {
    const name = `${file}, ${spec.label} n.º ${i + 1}${x && x.title ? ` («${x.title}»)` : ""}`;
    const err = (msg) => problems.push(`${name}: ${msg}.`);
    if (!x || typeof x !== "object") return err("no es un bloque { ... }");
    spec.check(x, err);
    if (isStr(x.slug)) {
      if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(x.slug)) err("«slug» solo puede llevar minúsculas sin tildes, números y guiones (ejemplo: ranked-duos-rotacion)");
      if (seen.has(x.slug)) err(`el «slug» «${x.slug}» está repetido; cada elemento necesita uno distinto`);
      seen.add(x.slug);
    }
  });
}

if (problems.length) {
  console.error("\n✖ Hay errores en el contenido. Corrígelos y vuelve a subir el archivo:\n");
  problems.forEach((p) => console.error("  • " + p));
  console.error("");
  process.exit(1);
}
console.log("✔ Contenido revisado: todo correcto.");
