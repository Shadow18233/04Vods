import { useState } from "react";

function hash(s: string) {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0;
  return Math.abs(h);
}

/** Miniatura. Si no hay imagen (o falla), dibuja una portada original generada. */
export default function Thumb({
  src,
  title,
  label,
  className = "",
}: {
  src?: string;
  title: string;
  label?: string;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);
  if (src && !failed) {
    return (
      <img
        src={src}
        alt={`Miniatura: ${title}`}
        loading="lazy"
        onError={() => setFailed(true)}
        className={`aspect-video w-full object-cover ${className}`}
      />
    );
  }
  const h = hash(title);
  const a = 215 + (h % 40); // azul
  const b = 255 + ((h >> 3) % 50); // morado
  const x = 20 + (h % 60);
  return (
    <div
      role="img"
      aria-label={`Portada: ${title}`}
      className={`relative aspect-video w-full overflow-hidden ${className}`}
      style={{ background: `linear-gradient(135deg, hsl(${a} 80% 14%), hsl(${b % 360} 70% 22%))` }}
    >
      <svg className="absolute inset-0 h-full w-full opacity-40" viewBox="0 0 160 90" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <pattern id={`hx${h}`} width="14" height="24.2" patternUnits="userSpaceOnUse" patternTransform="scale(1.2)">
            <path d="M7 0 14 4v8L7 16 0 12V4z" fill="none" stroke="#6C8CFF" strokeOpacity=".35" strokeWidth=".6" />
          </pattern>
        </defs>
        <rect width="160" height="90" fill={`url(#hx${h})`} />
        <circle cx={x * 1.6} cy="30" r="34" fill="#4D7CFF" fillOpacity=".25" />
        <path d="M0 78 40 52l30 14 40-30 50 26v28H0z" fill="#060912" fillOpacity=".55" />
      </svg>
      {label && (
        <span className="absolute bottom-2.5 left-3 font-display text-xs font-bold uppercase tracking-[.2em] text-gold">
          {label}
        </span>
      )}
    </div>
  );
}
