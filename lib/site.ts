/**
 * Identitas situs yang dipakai lintas halaman, metadata, sitemap, dan robots.
 *
 * `NEXT_PUBLIC_SITE_URL` di-set oleh workflow deployment. Nilai default
 * memakai URL GitHub Pages proyek agar metadata tetap valid saat build lokal.
 */
const rawUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://n30ak.github.io/Padi-Capital-Group";

/** URL dasar tanpa garis miring di akhir. */
export const siteUrl = rawUrl.replace(/\/+$/, "");

export const siteName = "Padi Capital Group";

export const defaultTitle = "Padi Capital Group | Satu Induk, Banyak Kekuatan";

export const defaultDescription =
  "Profil perusahaan induk Padi Capital Group: strategi portofolio, tata kelola, dan keberlanjutan untuk langkah nasional menuju skala internasional.";

export const ogImagePath = "/images/og-padi-capital-group.jpg";

/** URL absolut untuk Open Graph / Twitter Card. */
export function absoluteUrl(path: string) {
  return `${siteUrl}${path.startsWith("/") ? path : `/${path}`}`;
}

/** Metadata halaman dengan canonical + Open Graph yang konsisten. */
export function pageMetadata({
  path,
  title,
  description,
}: {
  path: string;
  title: string;
  description: string;
}) {
  const url = absoluteUrl(path);

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website" as const,
      url,
      siteName,
      locale: "id_ID",
      title,
      description,
      images: [{ url: absoluteUrl(ogImagePath), width: 1200, height: 630, alt: `${title} — ${siteName}` }],
    },
    twitter: {
      card: "summary_large_image" as const,
      title,
      description,
      images: [absoluteUrl(ogImagePath)],
    },
  };
}
