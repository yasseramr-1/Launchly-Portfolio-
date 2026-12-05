import type { ReactNode } from "react";

export function SectionHeading({ eyebrow, title, intro }: { eyebrow: string; title: ReactNode; intro?: string }) {
  return (
    <div className="reveal mx-auto max-w-3xl text-center">
      <span className="inline-block rounded-full border border-border px-3 py-1 font-mono text-xs uppercase tracking-widest text-muted-foreground">{eyebrow}</span>
      <h2 className="mt-5 font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl">{title}</h2>
      {intro && <p className="mt-5 text-muted-foreground">{intro}</p>}
    </div>
  );
}

