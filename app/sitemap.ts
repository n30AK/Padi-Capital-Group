import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

// Static export: paksa prerender agar berkas dihasilkan saat build.
export const dynamic = "force-static";

const routes = [
  { path: "/", priority: 1, changeFrequency: "monthly" as const },
  { path: "/profil", priority: 0.8, changeFrequency: "monthly" as const },
  { path: "/portofolio", priority: 0.9, changeFrequency: "monthly" as const },
  { path: "/tata-kelola", priority: 0.7, changeFrequency: "yearly" as const },
  { path: "/keberlanjutan", priority: 0.7, changeFrequency: "yearly" as const },
  { path: "/karir", priority: 0.5, changeFrequency: "monthly" as const },
  { path: "/kontak", priority: 0.6, changeFrequency: "yearly" as const },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return routes.map((route) => ({
    url: `${siteUrl}${route.path === "/" ? "" : route.path}`,
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
