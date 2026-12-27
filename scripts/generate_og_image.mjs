/**
 * Membuat gambar Open Graph 1200x630 untuk berbagi tautan.
 * ------------------------------------------------------------------
 * `next/og` tidak menghasilkan berkas statis pada mode `output: "export"`,
 * sehingga gambar disusun di build time dengan sharp: foto sawah sebagai
 * latar, gradasi hijau tua, lalu tipografi merek.
 */

import { access, mkdir, stat } from "node:fs/promises";
import path from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";

import sharp from "sharp";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUTPUT = path.join(ROOT, "public", "images", "og-padi-capital-group.jpg");
const LOGO = path.join(ROOT, "public", "logo", "lockup-light-720.webp");
const LOGO_HEIGHT = 62;
const LOGO_LEFT = 80;
const LOGO_TOP = 62;

const WIDTH = 1200;
const HEIGHT = 630;

const FONT = "DejaVu Sans, sans-serif";
const FONT_BOLD = "DejaVu Sans, sans-serif";

const overlay = `
<svg width="${WIDTH}" height="${HEIGHT}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="scrim" x1="0" y1="0" x2="1" y2="0.35">
      <stop offset="0%" stop-color="#09251d" stop-opacity="0.96"/>
      <stop offset="55%" stop-color="#09251d" stop-opacity="0.86"/>
      <stop offset="100%" stop-color="#09251d" stop-opacity="0.55"/>
    </linearGradient>
  </defs>
  <rect width="${WIDTH}" height="${HEIGHT}" fill="url(#scrim)"/>

  <!-- aksen garis emas -->
  <rect x="80" y="196" width="64" height="4" fill="#c5a56a"/>

  <!-- eyebrow -->
  <text x="80" y="176" font-family="${FONT}" font-size="21" letter-spacing="6"
        fill="#c5a56a" font-weight="bold">PERUSAHAAN INDUK · INDONESIA</text>

  <!-- judul -->
  <text x="80" y="300" font-family="${FONT_BOLD}" font-size="76" fill="#f5f1e8"
        font-weight="bold" letter-spacing="-2">Padi Capital Group</text>

  <!-- tagline -->
  <text x="80" y="366" font-family="${FONT}" font-size="34" fill="#e2cea6">Satu induk, banyak kekuatan.</text>

  <!-- subline -->
  <text x="80" y="424" font-family="${FONT}" font-size="25" fill="#f5f1e8" fill-opacity="0.72">Modal jangka panjang · Tata kelola · Keberlanjutan</text>

  <!-- footer -->
  <text x="80" y="556" font-family="${FONT}" font-size="20" letter-spacing="4"
        fill="#f5f1e8" fill-opacity="0.55">PADICAPITALGROUP</text>
</svg>
`;

/** Logo hanya ditambahkan bila varian light sudah dihasilkan build:logo. */
async function logoLayer() {
  try {
    await access(LOGO);
  } catch {
    console.warn("Peringatan: public/logo belum dibuat, OG image tanpa logo.");
    return null;
  }

  return sharp(LOGO).resize({ height: LOGO_HEIGHT }).png().toBuffer();
}

async function main() {
  await mkdir(path.dirname(OUTPUT), { recursive: true });

  const source = path.join(ROOT, "source-images", "hero-terraces.jpg");

  const background = await sharp(source)
    .resize(WIDTH, HEIGHT, { fit: "cover", position: "attention" })
    .modulate({ saturation: 0.85, brightness: 0.92 })
    .toBuffer();

  const base = await sharp(background)
    .composite([{ input: Buffer.from(overlay), blend: "over" }])
    .png()
    .toBuffer();

  const logo = await logoLayer();
  const layers = logo ? [{ input: logo, left: LOGO_LEFT, top: LOGO_TOP }] : [];

  await sharp(base)
    .composite(layers)
    .jpeg({ quality: 88, mozjpeg: true, progressive: true })
    .toFile(OUTPUT);

  const meta = await sharp(OUTPUT).metadata();
  const { size } = await stat(OUTPUT);

  console.log(
    `OG image: ${path.relative(ROOT, OUTPUT)} — ${meta.width}x${meta.height}, ${(size / 1024).toFixed(0)} KB`,
  );
}

main().catch((error) => {
  console.error("Gagal membuat OG image:", error);
  process.exit(1);
});
