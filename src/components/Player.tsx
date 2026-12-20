import { ExternalLink } from "lucide-react";
import { embedSrc } from "../lib/media";

/** Vídeo incrustado si la plataforma lo permite; si no, un botón al enlace externo. */
export default function Player({ url, embed, start = 0, title }: { url: string; embed?: string; start?: number; title: string }) {
  const src = embedSrc(url, start, embed);
  if (!src) {
    return (
      <div className="card flex aspect-video flex-col items-center justify-center gap-4 p-6 text-center">
        <p className="text-muted">Este vídeo se ve en la plataforma original.</p>
        <a href={url} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
          Ver vídeo <ExternalLink size={16} />
        </a>
      </div>
    );
  }
  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-black shadow-glow">
      <iframe
        key={src}
        src={src}
        title={title}
        className="aspect-video w-full"
        loading="lazy"
        allow="accelerated-2d-canvas; autoplay; encrypted-media; picture-in-picture; fullscreen"
        allowFullScreen
        referrerPolicy="strict-origin-when-cross-origin"
      />
    </div>
  );
}
