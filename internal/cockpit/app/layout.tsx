import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Cockpit Internal — Padi Capital Group",
    template: "%s · Cockpit Internal",
  },
  description:
    "Cockpit manajemen internal Padi Capital Group: model kas, skenario, dan tata kelola asumsi.",
  // Aplikasi internal: jangan sampai terindeks mesin pencari bila suatu saat
  // di-host di alamat yang dapat dijangkau publik.
  robots: { index: false, follow: false, nocache: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
