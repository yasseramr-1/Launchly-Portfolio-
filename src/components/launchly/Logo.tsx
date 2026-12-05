export function Logo({ className = "" }: { className?: string }) {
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
