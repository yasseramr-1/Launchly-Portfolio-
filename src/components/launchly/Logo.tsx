import launchlyLogo from "@/assets/launchly-logo.png.asset.json";

export function Logo({ className = "", header = false }: { className?: string; header?: boolean }) {
  if (header) {
    return <img src={launchlyLogo.url} alt="Launchly" width={1369} height={293} className={`h-auto w-36 shrink-0 sm:w-40 ${className}`} />;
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
