export function Logo({ className = "", header = false }: { className?: string; header?: boolean }) {
  if (header) {
    return (
      <span className={`inline-flex shrink-0 items-center gap-2 font-display text-2xl font-extrabold sm:text-3xl ${className}`}>
        <svg viewBox="0 0 80 80" className="h-10 w-10 shrink-0 sm:h-11 sm:w-11" aria-hidden="true">
          <path d="M14 56h19c7.4 0 12-4.3 12-11.2V31c0-8.1 5-13 13-13h8" fill="none" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" className="stroke-nav-foreground" />
          <path d="M56 8l12 10-12 10" fill="none" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" className="stroke-brand-teal" />
          <circle cx="14" cy="56" r="5" className="fill-brand-teal" />
        </svg>
        <span className="text-nav-foreground">launch<span className="text-brand-teal">ly</span></span>
      </span>
    );
  }
  return (
    <span className={`inline-flex items-center gap-2 font-display text-xl font-bold tracking-tight ${className}`}>
      <svg viewBox="0 0 32 32" className="h-7 w-7" aria-hidden="true">
        <rect width="32" height="32" rx="9" className="fill-accent" />
        <path d="M10 22 L22 10 M14 10 H22 V18" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" fill="none" className="stroke-accent-foreground" />
      </svg>
      launchly
    </span>
  );
}
