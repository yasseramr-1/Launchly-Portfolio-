import { useState } from "react";
import { ShoppingBag, Megaphone, ArrowUpRight } from "lucide-react";
import { services, type ServiceKey } from "./data";

const tabs: { key: ServiceKey; label: string; Icon: typeof ShoppingBag }[] = [
  { key: "shopify", label: "Shopify Development", Icon: ShoppingBag },
  { key: "ads", label: "Media Buying", Icon: Megaphone },
];

export function ServiceSwitcher() {
  const [active, setActive] = useState<ServiceKey>("shopify");
  const s = services[active];
  return (
    <div>
      <div role="tablist" aria-label="Services" className="mx-auto grid max-w-md grid-cols-2 rounded-full bg-nav p-1.5">
        {tabs.map(({ key, label, Icon }) => (
          <button
            key={key}
            role="tab"
            aria-selected={active === key}
            onClick={() => setActive(key)}
            className={`flex items-center justify-center gap-2 rounded-full px-3 py-2.5 text-sm font-medium transition-all duration-300 ${
              active === key ? "bg-accent text-accent-foreground" : "text-nav-foreground/70 hover:text-nav-foreground"
            }`}
          >
            <Icon className="h-4 w-4 shrink-0" /> <span className="truncate">{label}</span>
          </button>
        ))}
      </div>
      <div key={active} role="tabpanel" className="mt-10 grid animate-in fade-in slide-in-from-bottom-4 gap-6 duration-500 lg:grid-cols-[1fr_1.4fr]">
        <div className={`flex flex-col justify-between rounded-3xl p-8 sm:p-10 ${active === "shopify" ? "bg-tile-lime" : "bg-tile-violet"}`}>
          <div>
            <span className="font-mono text-xs uppercase tracking-widest">{s.tag}</span>
            <h3 className="mt-4 font-display text-4xl font-bold leading-tight">{s.title}</h3>
            <p className="mt-4 text-foreground/75">{s.blurb}</p>
          </div>
          <a href="#contact" className="mt-10 inline-flex w-fit items-center gap-2 rounded-full bg-foreground px-5 py-3 text-sm font-medium text-background transition hover:gap-3">
            Discuss your project <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {s.items.map((it, i) => (
            <div key={it.title} className="group rounded-3xl bg-card p-7 ring-1 ring-border transition hover:-translate-y-1 hover:shadow-lg">
              <span className="font-mono text-xs text-muted-foreground">0{i + 1}</span>
              <h4 className="mt-3 font-display text-xl font-semibold">{it.title}</h4>
              <p className="mt-2 text-sm text-muted-foreground">{it.text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
