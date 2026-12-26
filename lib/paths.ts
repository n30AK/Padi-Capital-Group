/**
 * Prefix berkas statis (folder public/) dengan basePath proyek.
 *
 * `next/link` dan `next/image` sudah menambahkan basePath secara otomatis,
 * tetapi `<a href>`, `<img src>`, dan atribut `download` tidak. Helper ini
 * dipakai untuk berkas unduhan dan aset yang ditulis sebagai URL mentah.
 *
 * Tanpa NEXT_PUBLIC_BASE_PATH (mode server/preview) fungsi mengembalikan
 * nilai apa adanya, sehingga perilaku lama tetap identik.
 */
export function withBasePath(path: string) {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  if (!basePath || !path.startsWith("/")) return path;
  return `${basePath}${path}`;
}

/**
 * Sumber gambar untuk `next/image`. Komponen Image tidak menambahkan basePath
 * ketika `images.unoptimized` aktif (mode static export), sehingga prefix
 * ditambahkan secara eksplisit di sini.
 */
export function imageSrc(path: string) {
  return withBasePath(path);
}
