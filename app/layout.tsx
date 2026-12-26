import type { Metadata } from "next";
import "@fontsource-variable/inter";
import "@fontsource-variable/manrope";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { withBasePath } from "@/lib/paths";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://padicapital.example";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Padi Capital Group | Satu Induk, Banyak Kekuatan",
    template: "%s | Padi Capital Group",
  },
  description:
    "Blueprint perusahaan induk Padi Capital Group: strategi portofolio, tata kelola, keberlanjutan, dan enterprise system untuk langkah nasional menuju skala internasional.",
  keywords: ["Padi Capital Group", "holding company", "investment", "tata kelola", "enterprise system", "Indonesia"],
  icons: { icon: withBasePath("/icon.svg") },
  openGraph: {
    title: "Padi Capital Group",
    description: "Membangun nilai yang tumbuh bersama Indonesia dan berdaya di panggung dunia.",
    siteName: "Padi Capital Group",
    locale: "id_ID",
    type: "website",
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
