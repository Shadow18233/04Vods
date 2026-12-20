// Se ejecuta automáticamente después de "npm run build".
//  1) GitHub Pages: copia index.html a 404.html para que funcionen las URLs limpias
//     al recargar (solo cuando GITHUB_PAGES=1; en Netlify/Cloudflare no hace falta).
//  2) Genera sitemap.xml si defines SITE_URL (por ejemplo https://mimarca.netlify.app).
import { copyFileSync, existsSync, readFileSync, writeFileSync } from "node:fs";

const dist = new URL("../dist/", import.meta.url);

if (process.env.GITHUB_PAGES === "1") {
  copyFileSync(new URL("index.html", dist), new URL("404.html", dist));
  console.log("✔ 404.html creado para GitHub Pages");
}

const siteUrl = (process.env.SITE_URL || "").replace(/\/$/, "");
if (!siteUrl) {
  console.log("ℹ Sin SITE_URL: no se genera sitemap.xml (opcional, ver README).");
} else {
  const base = (process.env.VITE_BASE || "/").replace(/\/$/, "");
  const read = (f) => {
    const p = new URL(`content/${f}`, dist);
    return existsSync(p) ? JSON.parse(readFileSync(p, "utf8")) : [];
  };
  const paths = ["", "/videos", "/vod-reviews", "/guias", "/sobre-mi", "/contacto"];
  for (const v of read("vod-reviews.json")) paths.push(`/vod-reviews/${v.slug}`);
  for (const g of read("guias.json")) paths.push(`/guias/${g.slug}`);
  const xml =
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    paths.map((p) => `  <url><loc>${siteUrl}${base}${p || "/"}</loc></url>`).join("\n") +
    `\n</urlset>\n`;
  writeFileSync(new URL("sitemap.xml", dist), xml);
  const robots = new URL("robots.txt", dist);
  writeFileSync(robots, readFileSync(robots, "utf8") + `\nSitemap: ${siteUrl}${base}/sitemap.xml\n`);
  console.log(`✔ sitemap.xml creado con ${paths.length} URLs`);
}
