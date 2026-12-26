/**
 * Build profiles
 * --------------
 * 1. Server / preview (default): `npm run dev` atau `npm run build` — tanpa basePath.
 * 2. Static export untuk GitHub Pages: `npm run build:static`
 *    STATIC_EXPORT=1 NEXT_PUBLIC_BASE_PATH=/Padi-Capital-Group next build
 *
 * `NEXT_PUBLIC_BASE_PATH` di-inline saat build sehingga komponen klien juga
 * mengetahui prefix proyek (mis. /Padi-Capital-Group) ketika menyusun tautan
 * ke berkas statis di folder public/.
 */
const isStaticExport = process.env.STATIC_EXPORT === "1";
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  eslint: { ignoreDuringBuilds: true },
  allowedDevOrigins: ["*.e2b.app"],
  ...(isStaticExport ? { output: "export" } : {}),
  ...(basePath ? { basePath, assetPrefix: basePath } : {}),
  images: {
    formats: ["image/avif", "image/webp"],
    // Export statis tidak memiliki server optimizer Next.js.
    ...(isStaticExport ? { unoptimized: true } : {}),
  },
};

export default nextConfig;
