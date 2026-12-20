import type { ReactNode } from "react";

export function PageHeader({ eyebrow, title, text }: { eyebrow: string; title: string; text?: string }) {
  return (
    <header className="container-x pb-8 pt-10 sm:pt-14">
      <p className="mb-3 font-display text-xs font-bold uppercase tracking-[.3em] text-gold">{eyebrow}</p>
      <h1 className="text-4xl sm:text-5xl">{title}</h1>
      {text && <p className="mt-4 max-w-2xl text-lg text-muted">{text}</p>}
    </header>
  );
}

export function SectionTitle({ eyebrow, title, action }: { eyebrow?: string; title: string; action?: ReactNode }) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div>
        {eyebrow && <p className="mb-2 font-display text-xs font-bold uppercase tracking-[.3em] text-gold">{eyebrow}</p>}
        <h2 className="text-3xl sm:text-4xl">{title}</h2>
      </div>
      {action}
    </div>
  );
}
