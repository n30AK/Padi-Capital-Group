import Link from "next/link";
import manifest from "@/lib/logo-manifest.json";
import { withBasePath } from "@/lib/paths";

type LogoEntry = {
  width: number;
  height: number;
  widths: number[];
};

const entries = manifest as Record<string, LogoEntry>;

/** Varian logo yang tersedia (lihat scripts/build_logo.mjs). */
export type LogoVariant = "lockup" | "emblem";

function srcSetFor(name: string, entry: LogoEntry, light: boolean) {
  const suffix = light ? "-light" : "";
  return entry.widths
    .map((width) => `${withBasePath(`/logo/${name}${suffix}-${width}.webp`)} ${width}w`)
    .join(", ");
}

function fallbackSrc(name: string, entry: LogoEntry, light: boolean) {
  const largest = entry.widths[entry.widths.length - 1];
  return withBasePath(`/logo/${name}${light ? "-light" : ""}-${largest}.webp`);
}

export type PadiLogoProps = {
  /** Logo untuk latar gelap (tinta dipetakan ke warna rice). */
  light?: boolean;
  variant?: LogoVariant;
  /** Deskriptor `sizes` untuk pemilihan lebar varian oleh peramban. */
  sizes?: string;
  /** Logo di atas lipatan: muat segera dan prioritaskan. */
  priority?: boolean;
  className?: string;
};

/**
 * Logo Padi Capital Group sebagai gambar.
 *
 * Berkas dihasilkan `scripts/build_logo.mjs` dari
 * `source-images/logo/padi-logo-original.webp`. Karena GitHub Pages tidak
 * memiliki image optimizer Next.js, pemilihan lebar dilakukan murni oleh
 * peramban lewat `srcSet`.
 */
export function PadiLogo({
  light = false,
  variant = "lockup",
  sizes = "160px",
  priority = false,
  className = "",
}: PadiLogoProps) {
  const entry = entries[variant] ?? entries.lockup;
  const name = entries[variant] ? variant : "lockup";

  if (!entry) return null;

  return (
    // eslint-disable-next-line @next/next/no-img-element -- aset statis hasil build, bukan next/image
    <img
      src={fallbackSrc(name, entry, light)}
      srcSet={srcSetFor(name, entry, light)}
      sizes={sizes}
      width={entry.width}
      height={entry.height}
      alt="Padi Capital Group"
      className={className}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      fetchPriority={priority ? "high" : "auto"}
    />
  );
}

/**
 * Logo yang bisa diklik, mengarah ke beranda.
 *
 * `light` dipakai di atas latar gelap (header transparan, footer),
 * `compact` menampilkan emblem saja tanpa wordmark.
 */
export function Logo({
  light = false,
  compact = false,
  priority = false,
}: {
  light?: boolean;
  compact?: boolean;
  priority?: boolean;
}) {
  const variant: LogoVariant = compact ? "emblem" : "lockup";
  const sizes = compact ? "44px" : "(max-width: 1024px) 152px, 168px";

  return (
    <Link
      href="/"
      aria-label="Padi Capital Group — kembali ke beranda"
      className="group inline-flex items-center"
    >
      <PadiLogo
        light={light}
        variant={variant}
        sizes={sizes}
        priority={priority}
        className={
          compact
            ? "h-10 w-10 shrink-0 transition-opacity group-hover:opacity-80"
            : "h-9 w-auto transition-opacity group-hover:opacity-80 lg:h-10"
        }
      />
    </Link>
  );
}
