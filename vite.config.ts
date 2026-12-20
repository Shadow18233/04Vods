import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// VITE_BASE solo hace falta en GitHub Pages (por ejemplo "/mi-repo/").
// En Netlify y Cloudflare Pages se deja como "/".
export default defineConfig({
  base: process.env.VITE_BASE || "/",
  plugins: [react()],
});
