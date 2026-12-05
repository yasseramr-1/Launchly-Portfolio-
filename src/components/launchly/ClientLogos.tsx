import darattar from "@/assets/darattar-logo-dark.png.asset.json";
import heomed from "@/assets/heomed-logo.png.asset.json";
import { Hexagon, Leaf, Mountain, Sparkles, Triangle, Sun } from "lucide-react";
import { clientLogos } from "./data";

const realSrc: Record<string, { url: string; className: string }> = {
  "Dar Attar": { url: darattar.url, className: "h-5 w-auto" },
  HeoMed: { url: heomed.url, className: "h-12 w-12" },
};
const icons = [Hexagon, Sparkles, Mountain, Leaf, Triangle, Sun];

export function ClientLogos() {
  let i = 0;
  return (
    <section aria-label="Our clients" className="py-14">
      <p className="text-center font-mono text-xs uppercase tracking-[0.25em] text-muted-foreground">
        Trusted by growing brands
      </p>
      <ul className="mt-8 grid grid-cols-2 items-center gap-x-6 gap-y-8 sm:grid-cols-4">
        {clientLogos.map((c) => {
          const real = realSrc[c.name];
          const Icon = real ? null : icons[i++ % icons.length];
          return (
            <li key={c.name} className="flex h-14 items-center justify-center opacity-60 grayscale transition hover:opacity-100 hover:grayscale-0">
              {real ? (
                <img src={real.url} alt={c.name} className={real.className} loading="lazy" />
              ) : (
                <span className={`flex items-center gap-2 text-xl text-foreground ${c.style ?? ""}`}>
                  {Icon && <Icon className="h-5 w-5 shrink-0" strokeWidth={2.2} />}
                  {c.name}
                </span>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
