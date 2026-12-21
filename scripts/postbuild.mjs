// Se ejecuta automáticamente después de "npm run build".
//  1) Si defines SITE_URL (por ejemplo https://04vods.netlify.app) crea sitemap.xml y feed.xml (RSS).
//  2) GitHub Pages: copia index.html a 404.html para que funcionen las URLs limpias al recargar
//     (solo cuando GITHUB_PAGES=1; en Netlify/Cloudflare no hace falta).
import { copyFileSync, existsSync, readFileSync, writeFileSync } from "node:fs";

const dist = new URL("../dist/", import.meta.url);
const siteUrl = (process.env.SITE_URL || "").replace(/\/$/, "");
const base = (process.env.VITE_BASE || "/").replace(/\/$/, "");
const esc = (s) => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const read = (f) => {
  const p = new URL(`content/${f}`, dist);
  return existsSync(p) ? JSON.parse(readFileSync(p, "utf8")) : [];
};

if (!siteUrl) {
  console.log("ℹ Sin SITE_URL: no se generan sitemap.xml ni feed.xml (opcional, ver README).");
} else {
  const vods = read("vod-reviews.json").filter((x) => !x.sample);
  const guides = read("guias.json").filter((x) => !x.sample);
  const videos = read("videos.json").filter((x) => !x.sample);

  // --- sitemap ---
  const paths = ["", "/videos", "/vod-reviews", "/guias", "/sobre-mi", "/contacto"];
  for (const v of vods) paths.push(`/vod-reviews/${v.slug}`);
  for (const g of guides) paths.push(`/guias/${g.slug}`);
  writeFileSync(
    new URL("sitemap.xml", dist),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
      paths.map((p) => `  <url><loc>${siteUrl}${base}${p || "/"}</loc></url>`).join("\n") +
      `\n</urlset>\n`,
  );
  const robots = new URL("robots.txt", dist);
  writeFileSync(robots, readFileSync(robots, "utf8") + `\nSitemap: ${siteUrl}${base}/sitemap.xml\n`);

  // --- RSS ---
  const siteSrc = readFileSync(new URL("../src/config/site.ts", import.meta.url), "utf8");
  const name = /name:\s*"([^"]+)"/.exec(siteSrc)?.[1] ?? "Mi web";
  const items = [
    ...vods.map((x) => ({ ...x, kind: "VOD review", link: `${siteUrl}${base}/vod-reviews/${x.slug}`, text: x.summary })),
    ...guides.map((x) => ({ ...x, kind: "Guía", link: `${siteUrl}${base}/guias/${x.slug}`, text: x.summary })),
    ...videos.map((x) => ({ ...x, kind: "Vídeo", link: x.url, text: x.description })),
  ]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 30);
  writeFileSync(
    new URL("feed.xml", dist),
    `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0">\n<channel>\n` +
      `  <title>${esc(name)}</title>\n  <link>${siteUrl}${base}/</link>\n  <description>${esc(name)}: VOD reviews, vídeos y guías de Fortnite</description>\n  <language>es</language>\n` +
      items
        .map(
          (x) =>
            `  <item>\n    <title>${esc(`${x.kind}: ${x.title}`)}</title>\n    <link>${esc(x.link)}</link>\n    <guid>${esc(x.link)}</guid>\n    <pubDate>${new Date(x.date + "T12:00:00Z").toUTCString()}</pubDate>\n    <description>${esc(x.text)}</description>\n  </item>`,
        )
        .join("\n") +
      `\n</channel>\n</rss>\n`,
  );

  // Avisa a los lectores RSS de que existe el feed
  const indexUrl = new URL("index.html", dist);
  const html = readFileSync(indexUrl, "utf8").replace(
    "</head>",
    `<link rel="alternate" type="application/rss+xml" title="${esc(name)}" href="${base}/feed.xml" /></head>`,
  );
  writeFileSync(indexUrl, html);
  console.log(`✔ sitemap.xml (${paths.length} URLs) y feed.xml (${items.length} elementos) creados`);
}

if (process.env.GITHUB_PAGES === "1") {
  copyFileSync(new URL("index.html", dist), new URL("404.html", dist));
  console.log("✔ 404.html creado para GitHub Pages");
}
