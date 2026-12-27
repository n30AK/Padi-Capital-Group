/**
 * Membangun aset logo dari berkas sumber.
 * ------------------------------------------------------------------
 * Sumber: source-images/logo/padi-logo-original.webp
 *
 * Berkas asli berlatar cream (satu lapis, tanpa kanal alpha) dan tersusun
 * vertikal: emblem di atas, wordmark tiga baris di bawah. Skrip ini:
 *
 *   1. Menyusun ulang matte alpha dari jarak warna terhadap latar. Karena
 *      latar cream sangat seragam (deviasi tepi <= 12), matte yang dihitung
 *      dari jarak warna menghapus latar luar *dan* ruang tertutup di dalam
 *      huruf (counter A, D, O) tanpa merusak tepi huruf.
 *   2. Mengembalikan warna murni di piksel anti-alias (unmix), sehingga tepi
 *      logo tidak meninggalkan halo cream saat diletakkan di latar gelap.
 *   3. Memisahkan emblem dan wordmark, lalu menyusun lockup horizontal
 *      (emblem + wordmark) untuk header dan footer.
 *   4. Membuat varian "light" untuk diletakkan di atas latar gelap: tinta
 *      gelap dipetakan ke warna rice, sedangkan aksen coral dan gold dipertahankan.
 *   5. Mengekspor PNG (favicon) dan WebP (situs) pada beberapa lebar.
 *
 * Output: public/logo/ + public/icon*.png + lib/logo-manifest.json
 */

import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";

import sharp from "sharp";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SOURCE = path.join(ROOT, "source-images", "logo", "padi-logo-original.webp");
const PUBLIC_DIR = path.join(ROOT, "public");
const OUT_DIR = path.join(PUBLIC_DIR, "logo");

/** Batas bawah jarak warna yang masih dianggap latar. */
const MATTE_FLOOR = 16;
/** Jarak warna yang dianggap tinta penuh (alpha 255). */
const MATTE_CEILING = 210;
/** Ambang batas unmix: di bawah ini warna tidak dihitung ulang. */
const UNMIX_MIN_ALPHA = 24;
/** Warna rice untuk varian light. */
const RICE = [245, 241, 232];
/** Ambang saturasi/value untuk memutuskan sebuah piksel adalah "tinta". */
const INK_SATURATION_MAX = 0.18;
const INK_VALUE_MAX = 0.4;

/**
 * Warna latar diambil dari tepi kanvas (med ∘ an), bukan dari nilai default,
 * agar skrip tetap benar bila logo sumber diganti.
 */
function estimateBackground(data, width, height, channels) {
  const samples = [];
  const step = 4;
  for (let x = 0; x < width; x += step) {
    for (const y of [0, 1, 2, height - 1, height - 2, height - 3]) {
      const offset = (y * width + x) * channels;
      samples.push([data[offset], data[offset + 1], data[offset + 2]]);
    }
  }
  const median = (values) => {
    const sorted = [...values].sort((a, b) => a - b);
    return sorted[Math.floor(sorted.length / 2)];
  };
  return [0, 1, 2].map((channel) => median(samples.map((sample) => sample[channel])));
}

/**
 * Matte alpha dari jarak warna terhadap latar.
 * Mengembalikan { rgba, width, height } dengan kanal alpha terisi.
 */
function buildMatte(data, width, height, channels, background) {
  const rgba = Buffer.alloc(width * height * 4);
  const [bgR, bgG, bgB] = background;

  for (let index = 0; index < width * height; index++) {
    const source = index * channels;
    const target = index * 4;

    const r = data[source];
    const g = data[source + 1];
    const b = data[source + 2];

    const distance = Math.hypot(r - bgR, g - bgG, b - bgB);

    // Zona mati: piksel yang masih sangat dekat dengan latar dianggap latar.
    // Deviasi maksimum tepi kanvas pada logo sumber adalah 12, sehingga 16
    // cukup aman tanpa memakan tepi anti-alias.
    if (distance <= MATTE_FLOOR) {
      rgba[target] = 0;
      rgba[target + 1] = 0;
      rgba[target + 2] = 0;
      rgba[target + 3] = 0;
      continue;
    }

    let alpha = Math.min(
      255,
      Math.max(0, Math.round(((distance - MATTE_FLOOR) / (MATTE_CEILING - MATTE_FLOOR)) * 255)),
    );

    // Matte berbasis jarak bisa meremehkan alpha pada piksel yang warnanya
    // sudah gelap. Hitung batas bawah alpha agar hasil unmix tidak keluar dari
    // gamut (tinta negatif) dan berubah menjadi bercak hitam.
    const alphaFloor = Math.max(0, 1 - r / bgR, 1 - g / bgG, 1 - b / bgB);
    alpha = Math.min(255, Math.max(alpha, Math.ceil(alphaFloor * 255)));

    if (alpha === 0) {
      // Latar: kosongkan sepenuhnya supaya tidak ada sisa warna yang ikut
      // terkompresi dan muncul sebagai bercak saat di-scale.
      rgba[target] = 0;
      rgba[target + 1] = 0;
      rgba[target + 2] = 0;
      rgba[target + 3] = 0;
      continue;
    }

    let outR = r;
    let outG = g;
    let outB = b;

    if (alpha > UNMIX_MIN_ALPHA && alpha < 255) {
      // Unmix: piksel anti-alias adalah campuran tinta dan latar. Ambil kembali
      // warna tintanya agar tepi tidak meninggalkan halo cream.
      const ratio = alpha / 255;
      outR = (r - bgR * (1 - ratio)) / ratio;
      outG = (g - bgG * (1 - ratio)) / ratio;
      outB = (b - bgB * (1 - ratio)) / ratio;
    }

    rgba[target] = Math.min(255, Math.max(0, Math.round(outR)));
    rgba[target + 1] = Math.min(255, Math.max(0, Math.round(outG)));
    rgba[target + 2] = Math.min(255, Math.max(0, Math.round(outB)));
    rgba[target + 3] = alpha;
  }

  return { rgba, width, height };
}

/** Pangkas ke bounding box area dengan alpha > 0. */
function cropToContent({ rgba, width, height }) {
  let minX = width;
  let minY = height;
  let maxX = -1;
  let maxY = -1;

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      if (rgba[(y * width + x) * 4 + 3] > 0) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
  }

  const outWidth = maxX - minX + 1;
  const outHeight = maxY - minY + 1;
  const out = Buffer.alloc(outWidth * outHeight * 4);

  for (let y = 0; y < outHeight; y++) {
    for (let x = 0; x < outWidth; x++) {
      const source = ((y + minY) * width + (x + minX)) * 4;
      const target = (y * outWidth + x) * 4;
      out[target] = rgba[source];
      out[target + 1] = rgba[source + 1];
      out[target + 2] = rgba[source + 2];
      out[target + 3] = rgba[source + 3];
    }
  }

  return { rgba: out, width: outWidth, height: outHeight };
}

/** Potong bagian [y0, y1) dari gambar RGBA. */
function sliceRows({ rgba, width }, y0, y1) {
  const outHeight = y1 - y0;
  const out = Buffer.alloc(width * outHeight * 4);
  for (let y = 0; y < outHeight; y++) {
    const source = (y + y0) * width * 4;
    out.set(rgba.subarray(source, source + width * 4), y * width * 4);
  }
  return { rgba: out, width, height: outHeight };
}

/** Cari baris pemisah (baris tanpa tinta) untuk memecah emblem dan wordmark. */
function findSplitRow({ rgba, width, height }) {
  const rows = [];
  for (let y = 0; y < height; y++) {
    let hasInk = false;
    for (let x = 0; x < width; x += 2) {
      if (rgba[(y * width + x) * 4 + 3] > 0) {
        hasInk = true;
        break;
      }
    }
    rows.push(hasInk);
  }

  // Celah kosong terlebar di paruh atas gambar (pemisah emblem/wordmark).
  const limit = Math.floor(height * 0.75);
  let bestStart = -1;
  let bestLength = 0;
  let runStart = -1;

  for (let y = 0; y <= limit; y++) {
    const hasInk = y < limit ? rows[y] : true;
    if (!hasInk) {
      if (runStart === -1) runStart = y;
    } else if (runStart !== -1) {
      const length = y - runStart;
      if (length > bestLength) {
        bestLength = length;
        bestStart = runStart;
      }
      runStart = -1;
    }
  }

  return bestLength > height * 0.02 ? bestStart + Math.floor(bestLength / 2) : -1;
}

/** HSV sederhana untuk memisahkan tinta dari aksen berwarna. */
function isInk(r, g, b) {
  const max = Math.max(r, g, b) / 255;
  const min = Math.min(r, g, b) / 255;
  const delta = max - min;
  const saturation = max === 0 ? 0 : delta / max;
  return saturation < INK_SATURATION_MAX || max < INK_VALUE_MAX;
}

/**
 * Varian light: tinta gelap dipetakan ke rice, aksen coral/gold dipertahankan.
 * Piksel anti-alias ikut dipetakan berdasarkan klasifikasi warnanya, sehingga
 * tepi logo tetap menyatu dengan latar gelap.
 */
function toLightVariant({ rgba, width, height }) {
  const out = Buffer.from(rgba);
  for (let index = 0; index < width * height; index++) {
    const offset = index * 4;
    if (out[offset + 3] === 0) continue;
    if (!isInk(out[offset], out[offset + 1], out[offset + 2])) continue;
    out[offset] = RICE[0];
    out[offset + 1] = RICE[1];
    out[offset + 2] = RICE[2];
  }
  return { rgba: out, width, height };
}

/**
 * Alpha bleeding: isi warna piksel transparan dengan rata-rata warna tetangga
 * yang opak. Tanpa ini, kompresi WebP lossy mencampur warna hitam (nilai awal
 * piksel transparan) ke tepi anti-alias dan meninggalkan halo gelap.
 */
function bleedAlpha({ rgba, width, height }, iterations = 4) {
  for (let iteration = 0; iteration < iterations; iteration++) {
    const snapshot = Buffer.from(rgba);

    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        const index = (y * width + x) * 4;
        if (snapshot[index + 3] !== 0) continue;

        let r = 0;
        let g = 0;
        let b = 0;
        let count = 0;

        for (let dy = -1; dy <= 1; dy++) {
          for (let dx = -1; dx <= 1; dx++) {
            const nx = x + dx;
            const ny = y + dy;
            if (nx < 0 || ny < 0 || nx >= width || ny >= height) continue;

            const neighbour = (ny * width + nx) * 4;
            if (snapshot[neighbour + 3] === 0) continue;

            r += snapshot[neighbour];
            g += snapshot[neighbour + 1];
            b += snapshot[neighbour + 2];
            count++;
          }
        }

        if (count > 0) {
          rgba[index] = Math.round(r / count);
          rgba[index + 1] = Math.round(g / count);
          rgba[index + 2] = Math.round(b / count);
          rgba[index + 3] = 0;
        }
      }
    }
  }
}

function rawInput({ width, height }) {
  return { raw: { width, height, channels: 4 } };
}

async function exportVariant(name, source, widths, quality) {
  const meta = await sharp(source.rgba, rawInput(source)).metadata();
  const manifest = { width: meta.width, height: meta.height, widths: [] };
  const variants = [
    ["", source],
    ["-light", toLightVariant(source)],
  ];

  for (const width of widths) {
    const height = Math.round((meta.height / meta.width) * width);

    for (const [suffix, image] of variants) {
      const { data: raw, info } = await sharp(image.rgba, rawInput(image))
        .resize(width, height, { fit: "fill" })
        .ensureAlpha()
        .raw()
        .toBuffer({ resolveWithObject: true });

      bleedAlpha({ rgba: raw, width: info.width, height: info.height });

      await sharp(raw, { raw: { width: info.width, height: info.height, channels: 4 } })
        .webp({ quality, effort: 6 })
        .toFile(path.join(OUT_DIR, `${name}${suffix}-${width}.webp`));
    }

    manifest.widths.push(width);
  }

  console.log(`  ${name}: ${meta.width}x${meta.height} -> ${manifest.widths.join(", ")}`);
  return manifest;
}

async function main() {
  await mkdir(OUT_DIR, { recursive: true });

  const { data, info } = await sharp(SOURCE)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const { width, height, channels } = info;
  const background = estimateBackground(data, width, height, channels);
  console.log(`Sumber: ${width}x${height} | latar: rgb(${background.join(",")})`);

  const matte = cropToContent(buildMatte(data, width, height, channels, background));
  console.log(`Setelah pangkas: ${matte.width}x${matte.height}`);

  const splitRow = findSplitRow(matte);
  let emblem;
  let wordmark;

  if (splitRow > 0) {
    emblem = cropToContent(sliceRows(matte, 0, splitRow));
    wordmark = cropToContent(sliceRows(matte, splitRow, matte.height));
    console.log(`Emblem: ${emblem.width}x${emblem.height} | Wordmark: ${wordmark.width}x${wordmark.height}`);
  } else {
    console.warn("Pemisah emblem/wordmark tidak ditemukan; memakai tata letak vertikal.");
    emblem = matte;
    wordmark = null;
  }

  // --- Lockup horizontal (emblem + wordmark) ---------------------------------
  let lockup = null;
  if (wordmark) {
    const emblemHeight = Math.round(wordmark.height * 1.22);
    const emblemWidth = Math.round((emblem.width / emblem.height) * emblemHeight);
    const gap = Math.round(wordmark.height * 0.3);
    const totalWidth = emblemWidth + gap + wordmark.width;
    const totalHeight = Math.max(emblemHeight, wordmark.height);

    const emblemPng = await sharp(emblem.rgba, rawInput(emblem))
      .resize(emblemWidth, emblemHeight, { fit: "fill" })
      .png()
      .toBuffer();

    const wordmarkPng = await sharp(wordmark.rgba, rawInput(wordmark)).png().toBuffer();

    const buffer = await sharp({
      create: {
        width: totalWidth,
        height: totalHeight,
        channels: 4,
        background: { r: 0, g: 0, b: 0, alpha: 0 },
      },
    })
      .composite([
        { input: emblemPng, left: 0, top: Math.round((totalHeight - emblemHeight) / 2) },
        {
          input: wordmarkPng,
          left: emblemWidth + gap,
          top: Math.round((totalHeight - wordmark.height) / 2),
        },
      ])
      .png()
      .toBuffer();

    const { data: lockupData, info: lockupInfo } = await sharp(buffer)
      .ensureAlpha()
      .raw()
      .toBuffer({ resolveWithObject: true });

    lockup = {
      rgba: lockupData,
      width: lockupInfo.width,
      height: lockupInfo.height,
    };
  }

  // --- Emblem persegi untuk favicon ------------------------------------------
  const emblemPng = await sharp(emblem.rgba, rawInput(emblem))
    .resize(512, 512, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png()
    .toBuffer();

  await writeFile(path.join(OUT_DIR, "emblem-512.png"), emblemPng);

  const emblemSquare = await sharp(emblemPng)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true })
    .then(({ data: squareData, info }) => ({
      rgba: squareData,
      width: info.width,
      height: info.height,
    }));

  // --- Ekspor -----------------------------------------------------------------
  const manifest = {};

  if (lockup) {
    manifest.lockup = await exportVariant("lockup", lockup, [240, 360, 480, 720], 90);
  }

  manifest.emblem = await exportVariant("emblem", emblemSquare, [120, 180, 240, 320], 90);

  // --- Favicon ----------------------------------------------------------------
  for (const size of [16, 32, 48, 180, 192]) {
    const pipeline = sharp(emblemPng).resize(size, size, {
      fit: "contain",
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    });
    // Ukuran kecil: pertajam tepi setelah diperkecil agar tetap terbaca.
    await (size <= 32 ? pipeline.sharpen({ sigma: 0.6 }) : pipeline)
      .png()
      .toFile(path.join(PUBLIC_DIR, `icon-${size}.png`));
  }

  await sharp(emblemPng)
    .resize(48, 48, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png()
    .toFile(path.join(PUBLIC_DIR, "icon.png"));

  console.log("Favicon: icon-16/32/48/180/192.png + icon.png");

  await writeFile(
    path.join(ROOT, "lib", "logo-manifest.json"),
    `${JSON.stringify(manifest, null, 2)}\n`,
    "utf8",
  );
  console.log("Manifest: lib/logo-manifest.json");
}

main().catch((error) => {
  console.error("Gagal membangun logo:", error);
  process.exit(1);
});
