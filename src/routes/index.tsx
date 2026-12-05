import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, ShoppingBag, Megaphone, Plus, Mail } from "lucide-react";
import { Logo } from "@/components/launchly/Logo";
import { ServiceSwitcher } from "@/components/launchly/ServiceSwitcher";
import { ClientLogos } from "@/components/launchly/ClientLogos";
import { BrandBanner } from "@/components/launchly/BrandBanner";
import { SectionHeading } from "@/components/launchly/Section";
import {
  CONTACT_EMAIL, navLinks, capabilities, caseStudies, workSection, steps, faqs,
} from "@/components/launchly/data";

const TITLE = "Launchly — Shopify Development & Media Buying Agency";
const DESC = "Launchly builds high-converting Shopify stores and runs the paid campaigns that fill them. One team for your store and your growth.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen overflow-x-clip bg-background font-body text-foreground">
      <header className="sticky top-3 z-50 px-3 pt-3 sm:px-8">
        <nav className="mx-auto flex max-w-7xl items-center justify-between rounded-full bg-nav/95 py-2.5 pr-2.5 pl-5 text-nav-foreground backdrop-blur sm:pl-7">
          <a href="#top" aria-label="Launchly home"><Logo header /></a>
          <div className="flex items-center gap-1 text-sm sm:gap-2">
            {navLinks.map((l) => (
              <a key={l.href} href={l.href} className="hidden rounded-full px-4 py-2 transition hover:bg-nav-foreground/10 md:inline">{l.label}</a>
            ))}
            <a href="#contact" className="inline-flex items-center gap-1.5 rounded-full bg-accent px-5 py-2.5 font-semibold text-accent-foreground transition hover:gap-2.5">
              Let's talk <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </nav>
      </header>

      <main id="top" className="mx-auto max-w-7xl px-4 sm:px-8">
        {/* Hero */}
        <section className="relative pt-16 pb-12 sm:pt-24">
          <div aria-hidden className="pointer-events-none absolute -top-10 left-1/2 -z-0 h-80 w-[36rem] -translate-x-1/2 rounded-full bg-accent/40 blur-3xl" />
          <div className="relative text-center">
            <span className="inline-flex items-center gap-2 rounded-full bg-card px-4 py-1.5 text-xs font-medium ring-1 ring-border">
              <span className="h-2 w-2 animate-pulse rounded-full bg-success" /> Shopify development × Performance marketing
            </span>
            <h1 className="mx-auto mt-8 max-w-5xl font-display text-5xl font-bold leading-[0.95] tracking-tighter sm:text-7xl lg:text-[6.5rem]">
              We build stores <span className="italic text-primary">&amp;</span> fill them with{" "}
              <span className="relative inline-block">
                customers
                <svg viewBox="0 0 300 20" className="absolute -bottom-2 left-0 w-full" aria-hidden><path d="M2 14 Q 150 -4 298 12" strokeWidth="6" strokeLinecap="round" fill="none" className="stroke-accent" /></svg>
              </span>.
            </h1>
          </div>
          <div className="relative mt-12 grid gap-6 text-sm text-muted-foreground sm:grid-cols-2">
            <p className="max-w-sm">Launchly is a growth and development partner for e-commerce brands. We pair technical Shopify expertise with paid media that performs.</p>
            <p className="max-w-sm sm:justify-self-end sm:text-right">Most agencies build the store or run the ads. We do both, so every click lands on a page designed to convert it.</p>
          </div>
        </section>

        <BrandBanner />

        {/* Bento */}
        <section className="grid gap-5 md:grid-cols-6">
          <a href="#services" className="reveal group relative min-h-[30rem] overflow-hidden rounded-3xl bg-tile-lime p-8 md:col-span-3 md:row-span-2">
            <div className="relative z-10">
              <ShoppingBag className="h-10 w-10" />
              <h2 className="mt-6 font-display text-3xl font-bold sm:text-4xl">Shopify<br />Development</h2>
              <p className="mt-3 max-w-[16rem] text-foreground/70">Custom themes, apps and integrations built for speed and conversion.</p>
            </div>
            <StoreMock />
            <ArrowUpRight className="absolute top-8 right-8 z-10 h-7 w-7 transition group-hover:rotate-45" />
          </a>
          <a href="#services" className="reveal group relative overflow-hidden rounded-3xl bg-tile-violet p-8 md:col-span-3">
            <Megaphone className="h-10 w-10" />
            <h2 className="mt-6 font-display text-3xl font-bold">Media Buying</h2>
            <p className="mt-2 max-w-xs text-foreground/70">Meta, TikTok and Google campaigns that scale profitably.</p>
            <AdBars />
            <ArrowUpRight className="absolute top-8 right-8 h-7 w-7 transition group-hover:rotate-45" />
          </a>
          <div className="reveal flex flex-col justify-between rounded-3xl bg-nav p-8 text-nav-foreground md:col-span-2">
            <span className="font-mono text-xs uppercase tracking-widest opacity-60">The Launchly loop</span>
            <p className="mt-6 font-display text-xl leading-snug">Build → Drive traffic → Measure → Improve the store → Scale.</p>
          </div>
          <div className="reveal flex items-center justify-center rounded-3xl bg-tile-peach p-8 text-center md:col-span-1">
            <p className="font-display text-lg font-semibold leading-tight">One team.<br />One goal.</p>
          </div>
        </section>

        {/* Capabilities marquee */}
        <section aria-label="Capabilities" className="mt-16 -mx-4 overflow-hidden border-y border-border py-6 sm:-mx-8">
          <div className="flex w-max animate-marquee gap-10 motion-reduce:animate-none">
            {[...capabilities, ...capabilities].map((c, i) => (
              <span key={i} aria-hidden={i >= capabilities.length} className="flex shrink-0 items-center gap-10 font-display text-2xl font-semibold text-foreground/80">
                {c} <span className="text-primary">✦</span>
              </span>
            ))}
          </div>
        </section>

        <ClientLogos />

        {/* Services */}
        <section id="services" className="scroll-mt-28 py-24">
          <SectionHeading eyebrow="Services" title={<>Two disciplines. <span className="text-primary">One growth engine.</span></>} intro="Choose a service to see what's included, or bring us in for both." />
          <div className="mt-12"><ServiceSwitcher /></div>
        </section>

        {/* Work */}
        <section id="work" className="scroll-mt-28 py-12">
          <div className="[&_h2]:mt-3 [&_h2]:text-3xl">
            <SectionHeading eyebrow="Work" title="Selected projects" />
          </div>
          <div className="mx-auto mt-6 grid max-w-5xl gap-6 md:grid-cols-2">
            {caseStudies.map((c) => (
              <article key={c.name} className="reveal flex flex-col border-t border-border pt-3">
                <a href={c.url} target="_blank" rel="noreferrer" aria-label={`Visit the ${c.name} website (opens in a new tab)`} className="group relative block aspect-[2/1] overflow-hidden rounded-lg bg-secondary focus-visible:outline-2 focus-visible:outline-ring">
                  <img
                    src={c.image}
                    alt={`${c.name} website homepage`}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover object-top transition duration-700 motion-safe:group-hover:scale-[1.02]"
                  />
                </a>
                <div className="flex flex-1 flex-col pt-3">
                  <h3 className="font-display text-xl font-semibold">{c.name}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{c.summary}</p>
                  <div className="mt-3 border-t border-border pt-3">
                    <p className="text-xs font-semibold uppercase text-muted-foreground">{c.focusLabel}</p>
                    {c.conversionResult ? (
                      <dl className="mt-2 grid grid-cols-[1fr_auto_1fr] items-center gap-4">
                        <div>
                          <dt className="text-xs text-muted-foreground">{workSection.beforeLabel}</dt>
                          <dd className="mt-1 font-display text-3xl font-semibold text-muted-foreground">{c.conversionResult.before}%</dd>
                        </div>
                        <span aria-hidden className="text-xl text-muted-foreground">→</span>
                        <div>
                          <dt className="text-xs text-muted-foreground">{workSection.afterLabel}</dt>
                          <dd className="mt-1 font-display text-3xl font-bold">{c.conversionResult.after}%</dd>
                        </div>
                      </dl>
                    ) : c.salesResult ? (
                      <dl className="mt-2">
                        <dt className="text-xs text-muted-foreground">{c.salesResult.label}</dt>
                        <dd className="mt-1 font-display text-3xl font-bold">{c.salesResult.multiplier}×</dd>
                      </dl>
                    ) : null}
                  </div>
                  <a href={c.url} target="_blank" rel="noreferrer" aria-label={`Visit the ${c.name} website (opens in a new tab)`} className="mt-3 inline-flex items-center gap-2 self-start text-sm font-semibold underline decoration-border underline-offset-4 transition hover:decoration-foreground">
                    {workSection.linkLabel} <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Process */}
        <section id="process" className="scroll-mt-28 rounded-[2rem] bg-secondary px-6 py-20 sm:px-12">
          <SectionHeading eyebrow="Process" title="How we work" />
          <ol className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((s) => (
              <li key={s.n} className="reveal relative rounded-3xl bg-card p-7 ring-1 ring-border">
                <span className="font-display text-5xl font-bold text-primary/25">{s.n}</span>
                <h3 className="mt-4 font-display text-xl font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{s.text}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* FAQ */}
        <section id="faq" className="mt-24 scroll-mt-28 grid gap-10 pb-24 lg:grid-cols-[1fr_1.5fr]">
          <div className="reveal">
            <span className="inline-block rounded-full border border-border px-3 py-1 font-mono text-xs uppercase tracking-widest text-muted-foreground">FAQ</span>
            <h2 className="mt-5 font-display text-4xl font-bold leading-tight sm:text-5xl">Questions, answered.</h2>
          </div>
          <div className="divide-y divide-border border-y border-border">
            {faqs.map((f) => (
              <details key={f.q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-lg font-semibold">
                  {f.q}<Plus className="h-5 w-5 shrink-0 transition group-open:rotate-45" />
                </summary>
                <p className="mt-3 text-muted-foreground">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section id="contact" className="relative scroll-mt-28 mb-10 overflow-hidden rounded-[2rem] bg-nav px-6 py-20 text-center text-nav-foreground sm:px-12">
          <div aria-hidden className="pointer-events-none absolute -bottom-32 left-1/2 h-72 w-[40rem] -translate-x-1/2 rounded-full bg-accent/30 blur-3xl" />
          <h2 className="relative mx-auto max-w-3xl font-display text-4xl font-bold leading-[1.05] sm:text-6xl">Ready to launch your next stage of growth?</h2>
          <p className="relative mx-auto mt-5 max-w-xl opacity-75">Tell us about your store and goals. We'll reply with a clear plan for your Shopify build, your ads, or both.</p>
          <div className="relative mt-9 flex flex-wrap justify-center gap-3">
            <a href={`mailto:${CONTACT_EMAIL}?subject=Project%20enquiry`} className="inline-flex items-center gap-2 rounded-full bg-accent px-7 py-4 font-semibold text-accent-foreground transition hover:gap-3">
              Book a strategy call <ArrowUpRight className="h-5 w-5" />
            </a>
            <a href={`mailto:${CONTACT_EMAIL}`} className="inline-flex items-center gap-2 rounded-full px-7 py-4 ring-1 ring-nav-foreground/25 transition hover:bg-nav-foreground/10">
              <Mail className="h-5 w-5" /> {CONTACT_EMAIL}
            </a>
          </div>
        </section>
      </main>

      <footer className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-8 text-sm text-muted-foreground sm:px-8">
        <Logo className="text-foreground" />
        <p>© {new Date().getFullYear()} Launchly. Shopify development &amp; media buying.</p>
      </footer>
    </div>
  );
}

function StoreMock() {
  return (
    <div aria-hidden className="absolute -right-6 -bottom-10 w-[70%] max-w-sm rotate-[-4deg] sm:w-[55%] rounded-2xl bg-card p-3 shadow-2xl ring-1 ring-foreground/5 transition duration-500 group-hover:rotate-0 group-hover:-translate-y-2">
      <div className="flex gap-1.5"><i className="h-2 w-2 rounded-full bg-destructive/60" /><i className="h-2 w-2 rounded-full bg-accent" /><i className="h-2 w-2 rounded-full bg-success" /></div>
      <div className="mt-3 aspect-[16/9] rounded-lg bg-tile-violet/70" />
      <div className="mt-3 grid grid-cols-3 gap-2">{[0, 1, 2].map((i) => <div key={i}><div className="aspect-square rounded-md bg-secondary" /><div className="mt-1.5 h-1.5 w-3/4 rounded bg-foreground/15" /></div>)}</div>
      <div className="mt-3 rounded-md bg-foreground py-1.5 text-center text-[10px] font-semibold text-background">Add to cart</div>
    </div>
  );
}

function AdBars() {
  const h = [30, 45, 38, 60, 55, 78, 92];
  return (
    <div aria-hidden className="absolute right-8 bottom-6 hidden h-24 items-end gap-2 sm:flex">
      {h.map((v, i) => (
        <span key={i} className="w-4 origin-bottom rounded-t-md bg-foreground/80 transition-transform duration-500 group-hover:scale-y-110" style={{ height: `${v}%` }} />
      ))}
    </div>
  );
}
