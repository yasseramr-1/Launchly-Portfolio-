import { useEffect, useState } from "react";
import darattar from "@/assets/darattar-logo-dark.png.asset.json";
import heomed from "@/assets/heomed-logo.png.asset.json";
import { BadgeCheck, Hexagon, Leaf, Mountain, Pause, Play, Sparkles, Sun, Triangle } from "lucide-react";
import { clientLogos } from "./data";

const realSrc: Record<string, { url: string; className: string }> = {
  "Dar Attar": { url: darattar.url, className: "h-7 w-auto" },
  HeoMed: { url: heomed.url, className: "h-14 w-14" },
};
const icons = [Hexagon, Sparkles, Mountain, Leaf, Triangle, Sun];

function LogoItem({ c, iconIndex }: { c: (typeof clientLogos)[number]; iconIndex: number }) {
  const real = realSrc[c.name];
  const Icon = icons[iconIndex % icons.length] ?? Hexagon;
  return (
    <li className="flex h-24 shrink-0 items-center justify-center px-4">
      <span className="flex h-full items-center rounded-2xl bg-nav-foreground px-8 shadow-xl transition hover:-translate-y-1">
        {real ? (
          <img src={real.url} alt={c.name} className={real.className} />
        ) : (
          <span className={`flex items-center gap-2 whitespace-nowrap text-2xl text-nav ${c.style ?? ""}`}>
            <Icon className="h-6 w-6 shrink-0 text-nav/70" strokeWidth={2.2} />
            {c.name}
          </span>
        )}
      </span>
    </li>
  );
}

export function ClientLogos() {
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    setPlaying(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  let n = 0;
  const items = clientLogos.map((c) => ({ c, i: c.real ? 0 : n++ }));

  return (
    <section aria-label="Our clients" className="reveal my-20 sm:my-28">
      <div className="overflow-hidden rounded-[2.5rem] bg-nav px-5 py-12 text-nav-foreground ring-1 ring-border sm:px-10 sm:py-16">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-tile-lime px-4 py-1.5 font-mono text-xs font-semibold uppercase tracking-widest text-nav">
              <BadgeCheck className="h-4 w-4" /> Our clients
            </span>
            <h2 className="mt-5 font-display text-4xl leading-[1.02] font-extrabold tracking-tight sm:text-6xl">
              Trusted by <span className="italic text-tile-lime">growing brands</span>
            </h2>
            <p className="mt-4 text-base text-nav-foreground/85 sm:text-lg">
              Real stores, real campaigns — from first launch to full funnel.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            className="rounded-full bg-nav-foreground p-3 text-nav shadow-lg transition hover:-translate-y-0.5"
            aria-label={playing ? "Pause logos" : "Play logos"}
          >
            {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
          </button>
        </div>

        <div className="logo-marquee mt-10 overflow-hidden py-2">
          <div className="logo-track flex w-max" style={{ animationPlayState: playing ? "running" : "paused" }}>
            {[0, 1].map((copy) => (
              <ul key={copy} className="flex" aria-hidden={copy === 1 || undefined}>
                {items.map(({ c, i }) => <LogoItem key={c.name} c={c} iconIndex={i} />)}
              </ul>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
