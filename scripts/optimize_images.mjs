/**
 * Optimasi gambar untuk static export.
 * ------------------------------------------------------------------
 * GitHub Pages tidak memiliki image optimizer Next.js, sehingga varian
 * responsif harus dihasilkan saat build. Skrip ini:
 *
 *   1. Membaca setiap .jpg di source-images/ (berkas asli, tidak ikut ter-deploy)
 *   2. Menulis varian WebP + AVIF pada beberapa lebar ke public/images/optimized/
 *   3. Menulis lib/image-manifest.json yang dipakai komponen ResponsiveImage
 *
 * Idempoten: bila hasil sudah lebih baru dari sumber, berkas dilewati.
 */

import { mkdir, readdir, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";

import sharp from "sharp";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SOURCE_DIR = path.join(ROOT, "source-images");
const OUTPUT_DIR = path.join(ROOT, "public", "images", "optimized");
const MANIFEST_PATH = path.join(ROOT, "lib", "image-manifest.json");

/** Lebar varian yang dihasilkan (px). Lebar sumber yang lebih kecil di-cap. */
const WIDTHS = [480, 768, 1200, 1600, 2000];

const WEBP_QUALITY = 78;
const AVIF_QUALITY = 52;
const AVIF_EFFORT = 4;

async function fileExists(filePath) {
  try {
    await stat(filePath);
    return true;
  } catch {
    return false;
  }
}

async function main() {
  await mkdir(OUTPUT_DIR, { recursive: true });

  const entries = await readdir(SOURCE_DIR, { withFileTypes: true });
  const sources = entries
    .filter((entry) => entry.isFile() && entry.name.toLowerCase().endsWith(".jpg"))
    // Berkas turunan (varian, OG image) bukan sumber.
    .filter((entry) => !entry.name.startsWith("og-"))
    .map((entry) => entry.name)
    .sort();

  if (sources.length === 0) {
    console.log("Tidak ada gambar sumber di source-images/.");
    return;
  }

  const manifest = {};
  let written = 0;
  let skipped = 0;

  for (const file of sources) {
    const name = path.basename(file, path.extname(file));
    const sourcePath = path.join(SOURCE_DIR, file);
    const sourceStat = await stat(sourcePath);

    const image = sharp(sourcePath, { failOn: "none" });
    const meta = await image.metadata();
    const sourceWidth = meta.width ?? 0;

    if (!sourceWidth) {
      console.warn(`Dilewati (bukan raster valid): ${file}`);
      continue;
    }

    const variants = [];
    const widths = WIDTHS.filter((width) => width <= sourceWidth);
    if (!widths.includes(sourceWidth)) widths.push(sourceWidth);

    for (const width of widths.sort((a, b) => a - b)) {
      const height = Math.round((meta.height ?? sourceWidth) * (width / sourceWidth));

      for (const format of ["webp", "avif"]) {
        const target = path.join(OUTPUT_DIR, `${name}-${width}.${format}`);
        const needsWork =
          !(await fileExists(target)) || (await stat(target)).mtimeMs < sourceStat.mtimeMs;

        if (!needsWork) {
          skipped += 1;
        } else {
          const pipeline = sharp(sourcePath, { failOn: "none" }).resize({
            width,
            height,
            fit: "fill",
            withoutEnlargement: true,
          });

          if (format === "webp") {
            await pipeline.webp({ quality: WEBP_QUALITY, effort: 5 }).toFile(target);
          } else {
            await pipeline
              .avif({ quality: AVIF_QUALITY, effort: AVIF_EFFORT })
              .toFile(target);
          }
          written += 1;
        }

        variants.push({ width, height, format });
      }
    }

    manifest[name] = {
      source: `/images/${file}`,
      width: sourceWidth,
      height: meta.height ?? 0,
      widths,
      variants,
    };

    console.log(`  ${name}: ${sourceWidth}px -> ${widths.length} lebar (webp + avif)`);
  }

  await writeFile(MANIFEST_PATH, `${JSON.stringify(manifest, null, 2)}\n`, "utf8");

  const outputFiles = await readdir(OUTPUT_DIR);
  const sizes = await Promise.all(
    outputFiles.map(async (file) => (await stat(path.join(OUTPUT_DIR, file))).size),
  );
  const totalBytes = sizes.reduce((sum, size) => sum + size, 0);

  console.log(
    `\nSelesai: ${written} varian ditulis, ${skipped} dilewati (sudah baru). ` +
      `${outputFiles.length} berkas teroptimasi, total ${(totalBytes / 1024).toFixed(0)} KB.`,
  );
}

main().catch((error) => {
  console.error("Optimasi gambar gagal:", error);
  process.exit(1);
});
