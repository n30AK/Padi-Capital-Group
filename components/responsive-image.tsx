import type { ImgHTMLAttributes } from "react";
import manifest from "@/lib/image-manifest.json";
import { withBasePath } from "@/lib/paths";

type ManifestEntry = {
  source: string;
  width: number;
  height: number;
  widths: number[];
};

const images = manifest as Record<string, ManifestEntry>;

export type ResponsiveImageProps = Omit<
  ImgHTMLAttributes<HTMLImageElement>,
  "src" | "srcSet" | "width" | "height"
> & {
  /** Nama berkas tanpa ekstensi, mis. "hero-terraces". */
  name: string;
  alt: string;
  /** Deskriptor `sizes` untuk pemilihan varian oleh peramban. */
  sizes?: string;
  /** Gambar di atas lipatan: muat segera dan prioritaskan. */
  priority?: boolean;
  /** Isi penuh kotak induk (pengganti `fill` pada next/image). */
  fill?: boolean;
  /** Kelas tambahan untuk elemen gambar, mis. "object-cover". */
  className?: string;
};

export function imageVariants(name: string): ManifestEntry | null {
  return images[name] ?? null;
}

function srcSetFor(name: string, entry: ManifestEntry, format: "webp" | "avif") {
  return entry.widths
    .map((width) => `${withBasePath(`/images/optimized/${name}-${width}.${format}`)} ${width}w`)
    .join(", ");
}

/**
 * Menyusun `srcSet` dari varian WebP/AVIF yang dihasilkan
 * `scripts/optimize_images.mjs`. GitHub Pages tidak memiliki image optimizer
 * Next.js, sehingga pemilihan lebar dilakukan murni oleh peramban.
 */
export function ResponsiveImage({
  name,
  alt,
  sizes = "100vw",
  priority = false,
  fill = false,
  className = "",
  style,
  ...rest
}: ResponsiveImageProps) {
  const entry = images[name];

  const sharedProps = {
    sizes,
    className: fill ? `absolute inset-0 h-full w-full ${className}`.trim() : className,
    style,
    loading: (priority ? "eager" : "lazy") as "eager" | "lazy",
    decoding: "async" as const,
    fetchPriority: (priority ? "high" : "auto") as "high" | "auto",
    ...rest,
  };

  // Fallback bila manifest belum dihasilkan: pakai varian WebP terbesar yang
  // dijanjikan skrip optimasi. Berkas asli tidak ikut ter-deploy.
  if (!entry) {
    return (
      <picture className={fill ? "absolute inset-0 block h-full w-full" : "contents"}>
        <source
          type="image/webp"
          srcSet={withBasePath(`/images/optimized/${name}-2000.webp`) + " 2000w"}
          sizes={sizes}
        />
        <img
          alt={alt}
          {...sharedProps}
          src={withBasePath(`/images/optimized/${name}-1200.webp`)}
          width={fill ? undefined : 1200}
          height={fill ? undefined : 675}
        />
      </picture>
    );
  }

  const largest = entry.widths[entry.widths.length - 1];

  return (
    <picture className={fill ? "absolute inset-0 block h-full w-full" : "contents"}>
      <source type="image/avif" srcSet={srcSetFor(name, entry, "avif")} sizes={sizes} />
      <source type="image/webp" srcSet={srcSetFor(name, entry, "webp")} sizes={sizes} />
      <img
        alt={alt}
        {...sharedProps}
        src={withBasePath(`/images/optimized/${name}-${largest}.webp`)}
        width={fill ? undefined : entry.width}
        height={fill ? undefined : entry.height}
      />
    </picture>
  );
}
