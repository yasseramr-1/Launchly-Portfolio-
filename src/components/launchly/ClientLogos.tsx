import { useEffect, useState } from "react";
import darattar from "@/assets/darattar-logo-dark.png.asset.json";
import heomed from "@/assets/heomed-logo.png.asset.json";
import { Hexagon, Leaf, Mountain, Pause, Play, Sparkles, Sun, Triangle } from "lucide-react";
import { clientLogos } from "./data";

const realSrc: Record<string, { url: string; className: string }> = {
  "Dar Attar": { url: darattar.url, className: "h-6 w-auto" },
  HeoMed: { url: heomed.url, className: "h-14 w-14" },
};
const icons = [Hexagon, Sparkles, Mountain, Leaf, Triangle, Sun];

function LogoItem({ c, iconIndex }: { c: (typeof clientLogos)[number]; iconIndex: number }) {
  const real = realSrc[c.name];
  const Icon = icons[iconIndex % icons.length] ?? Hexagon;
  return (
    <li className="flex h-16 shrink-0 items-center justify-center px-10 opacity-60 grayscale transition hover:opacity-100 hover:grayscale-0">
      {real ? (
        <img src={real.url} alt={c.name} className={real.className} />
      ) : (
        <span className={`flex items-center gap-2 whitespace-nowrap text-2xl text-foreground ${c.style ?? ""}`}>
          <Icon className="h-6 w-6 shrink-0" strokeWidth={2.2} />
          {c.name}
        </span>
      )}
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
    <section aria-label="Our clients" className="py-14">
      <div className="flex items-center justify-center gap-3">
        <p className="text-center font-mono text-sm font-bold uppercase tracking-[0.25em] text-foreground/80 sm:text-base">
          Trusted by growing brands
        </p>
        <button
          type="button"
          onClick={() => setPlaying((p) => !p)}
          className="rounded-full p-1.5 text-muted-foreground transition hover:bg-secondary hover:text-foreground"
          aria-label={playing ? "Pause logos" : "Play logos"}
        >
          {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
        </button>
      </div>
      <div className="logo-marquee mt-8 overflow-hidden">
        <div className="logo-track flex w-max" style={{ animationPlayState: playing ? "running" : "paused" }}>
          {[0, 1].map((copy) => (
            <ul key={copy} className="flex" aria-hidden={copy === 1 || undefined}>
              {items.map(({ c, i }) => <LogoItem key={c.name} c={c} iconIndex={i} />)}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
