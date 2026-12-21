import { useState } from "react";
import { Check, Link2, Send, Share2 } from "lucide-react";
import { site } from "../config/site";

export default function ShareBar({ title, path, label = "Comparte esto" }: { title: string; path: string; label?: string }) {
  const [copied, setCopied] = useState(false);
  const pageUrl = site.url ? `${site.url}${import.meta.env.BASE_URL.replace(/\/$/, "")}${path}` : window.location.href;
  const text = encodeURIComponent(title);
  const u = encodeURIComponent(pageUrl);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(pageUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt("Copia este enlace:", pageUrl);
    }
  };

  return (
    <section className="card flex flex-wrap items-center justify-between gap-4 p-5" aria-label="Compartir">
      <p className="flex items-center gap-2 font-display text-sm uppercase tracking-wider text-white">
        <Share2 size={16} /> {label}
      </p>
      <div className="flex flex-wrap gap-2">
        <button type="button" onClick={copy} className="btn btn-ghost !px-4 !py-2">
          {copied ? <><Check size={15} /> Copiado</> : <><Link2 size={15} /> Copiar enlace</>}
        </button>
        <a className="btn btn-ghost !px-4 !py-2" target="_blank" rel="noopener noreferrer" href={`https://twitter.com/intent/tweet?text=${text}&url=${u}`}>X</a>
        <a className="btn btn-ghost !px-4 !py-2" target="_blank" rel="noopener noreferrer" href={`https://wa.me/?text=${text}%20${u}`}>WhatsApp</a>
        <a className="btn btn-ghost !px-4 !py-2" target="_blank" rel="noopener noreferrer" href={`https://t.me/share/url?url=${u}&text=${text}`}><Send size={14} /> Telegram</a>
      </div>
    </section>
  );
}
