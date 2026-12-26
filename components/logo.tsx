import Link from "next/link";

export function PadiMark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <path d="M12 33C13 18 22 10 38 9c-1 16-10 25-26 24Z" fill="currentColor" opacity=".95" />
      <path d="M11 38c5-10 12-17 23-24M19 29l-1-8m7 1 7-1" stroke="var(--logo-stroke, currentColor)" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

export function Logo({ light = false, compact = false }: { light?: boolean; compact?: boolean }) {
  return (
    <Link
      href="/"
      aria-label="Padi Capital Group — kembali ke beranda"
      className={`group inline-flex items-center gap-3 ${light ? "text-rice [--logo-stroke:#12372b]" : "text-forest [--logo-stroke:#f5f1e8]"}`}
    >
      <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-full ${light ? "bg-gold text-forest" : "bg-forest text-gold"}`}>
        <PadiMark className="h-7 w-7" />
      </span>
      {!compact && (
        <span className="leading-none">
          <span className="block font-display text-[0.98rem] font-bold tracking-[0.14em]">PADI CAPITAL</span>
          <span className={`mt-1 block text-[0.58rem] font-semibold tracking-[0.42em] ${light ? "text-rice/65" : "text-ink/65"}`}>GROUP</span>
        </span>
      )}
    </Link>
  );
}
