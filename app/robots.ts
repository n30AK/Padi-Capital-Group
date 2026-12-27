import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

// Static export: paksa prerender agar berkas dihasilkan saat build.
export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl,
  };
}
