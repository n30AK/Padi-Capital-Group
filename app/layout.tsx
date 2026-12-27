import type { Metadata } from "next";
import "@fontsource-variable/inter";
import "@fontsource-variable/manrope";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { withBasePath } from "@/lib/paths";
import {
  absoluteUrl,
  defaultDescription,
  defaultTitle,
  ogImagePath,
  siteName,
  siteUrl,
} from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: defaultTitle,
    template: `%s | ${siteName}`,
  },
  description: defaultDescription,
  applicationName: siteName,
  keywords: [
    "Padi Capital Group",
    "holding company",
    "investasi",
    "tata kelola",
    "portofolio",
    "Indonesia",
  ],
  authors: [{ name: siteName, url: siteUrl }],
  creator: siteName,
  publisher: siteName,
  alternates: { canonical: "/" },
  icons: {
    icon: [
      { url: withBasePath("/icon-16.png"), sizes: "16x16", type: "image/png" },
      { url: withBasePath("/icon-32.png"), sizes: "32x32", type: "image/png" },
      { url: withBasePath("/icon-48.png"), sizes: "48x48", type: "image/png" },
    ],
    shortcut: withBasePath("/icon-32.png"),
    apple: [{ url: withBasePath("/icon-180.png"), sizes: "180x180", type: "image/png" }],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName,
    locale: "id_ID",
    title: defaultTitle,
    description: defaultDescription,
    images: [
      {
        url: absoluteUrl(ogImagePath),
        width: 1200,
        height: 630,
        alt: "Padi Capital Group — satu induk, banyak kekuatan.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: defaultDescription,
    images: [absoluteUrl(ogImagePath)],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body>
        <a
          href="#main-content"
          className="fixed left-4 top-4 z-[100] -translate-y-24 rounded-full bg-rice px-5 py-3 text-sm font-bold text-forest transition-transform focus:translate-y-0"
        >
          Lewati ke konten utama
        </a>
        <SiteHeader />
        <main id="main-content">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
