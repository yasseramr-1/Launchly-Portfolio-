import { brandBanner } from "@/components/launchly/data";

export function BrandBanner() {
  return (
    <section className="reveal mt-2 sm:mt-6">
      <div className="mx-auto flex max-w-3xl flex-col items-center gap-4 rounded-[2rem] bg-card px-8 py-12 text-center shadow-sm ring-1 ring-border sm:px-14 sm:py-16">
        <div className="flex items-center gap-4">
          <svg viewBox="0 0 64 64" className="h-12 w-12 shrink-0 sm:h-16 sm:w-16" aria-hidden="true" fill="none">
            <circle cx="12" cy="48" r="5.5" className="fill-success" />
            <path
              d="M12 48 C22 48 26 42 29 36 S36 22 44 16"
              strokeWidth="7"
              strokeLinecap="round"
              className="stroke-foreground"
            />
            <path
              d="M34 16 H44 V26"
              strokeWidth="7"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="stroke-success"
            />
          </svg>
          <span className="font-display text-5xl font-extrabold tracking-tight sm:text-6xl">
            <span className="text-foreground">launch</span>
            <span className="text-success">ly</span>
          </span>
        </div>
        <p className="text-sm text-muted-foreground sm:text-base">{brandBanner.tagline}</p>
      </div>
    </section>
  );
}
