import { useState } from "react";

function hash(s: string) {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0;
  return Math.abs(h);
}

/** Miniatura. Si no hay imagen (o falla), dibuja una portada original con una línea de tiempo de VOD. */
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
  const a = 215 + (h % 40);
  const b = 255 + ((h >> 3) % 50);
  // Marcas de la línea de tiempo: rojo = error, verde = acierto, azul = momento neutro
  const marks = Array.from({ length: 11 }, (_, i) => {
    const r = hash(title + i);
    return { x: 14 + i * 13 + (r % 5), kind: r % 7 === 0 ? "g" : r % 3 === 0 ? "e" : "n" };
  });
  const playhead = 40 + (h % 70);
  const color = { e: "#FF6B6B", g: "#3DDC97", n: "#6C8CFF" } as const;
  return (
    <div
      role="img"
      aria-label={`Portada: ${title}`}
      className={`relative aspect-video w-full overflow-hidden ${className}`}
      style={{ background: `linear-gradient(135deg, hsl(${a} 80% 13%), hsl(${b % 360} 70% 21%))` }}
    >
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 160 90" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <pattern id={`hx${h}`} width="14" height="24.2" patternUnits="userSpaceOnUse" patternTransform="scale(1.2)">
            <path d="M7 0 14 4v8L7 16 0 12V4z" fill="none" stroke="#6C8CFF" strokeOpacity=".22" strokeWidth=".6" />
          </pattern>
        </defs>
        <rect width="160" height="90" fill={`url(#hx${h})`} />
        <circle cx="116" cy="30" r="36" fill="#4D7CFF" fillOpacity=".18" />
        {/* botón de reproducir */}
        <circle cx="80" cy="36" r="13" fill="#060912" fillOpacity=".55" stroke="#FFD24A" strokeOpacity=".9" strokeWidth="1.2" />
        <path d="M76 29.5v13l11-6.5z" fill="#FFD24A" />
        {/* línea de tiempo */}
        <rect x="10" y="66" width="140" height="3" rx="1.5" fill="#fff" fillOpacity=".18" />
        <rect x="10" y="66" width={playhead} height="3" rx="1.5" fill="#4D7CFF" />
        {marks.map((m, i) => (
          <rect key={i} x={m.x} y="61" width="2" height="13" rx="1" fill={color[m.kind as "e" | "g" | "n"]} fillOpacity=".95" />
        ))}
        <circle cx={10 + playhead} cy="67.5" r="3.4" fill="#fff" />
      </svg>
      {label && (
        <span className="absolute bottom-2 left-3 font-display text-[11px] font-bold uppercase tracking-[.2em] text-gold">
          {label}
        </span>
      )}
    </div>
  );
}
