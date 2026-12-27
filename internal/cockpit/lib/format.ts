/**
 * Pemformatan angka dan mata uang gaya Indonesia (id-ID).
 *
 * Dipakai seragam oleh semua halaman agar satu angka selalu tampil dengan
 * bentuk yang sama di kartu, tabel, dan grafik.
 */

const RUPIAH = new Intl.NumberFormat("id-ID", {
  style: "currency",
  currency: "IDR",
  maximumFractionDigits: 0,
});

const ANGKA = new Intl.NumberFormat("id-ID", {
  maximumFractionDigits: 0,
});

const DESIMAL = new Intl.NumberFormat("id-ID", {
  minimumFractionDigits: 1,
  maximumFractionDigits: 1,
});

const PENGALI = new Intl.NumberFormat("id-ID", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

/** "Rp 10.000.000.000" */
export function formatIDR(value: number): string {
  if (!Number.isFinite(value)) return "—";
  return RUPIAH.format(Math.round(value));
}

/** "Rp 10,0 M" — untuk grafik dan kartu ringkas. */
export function formatIDRRingkas(value: number): string {
  if (!Number.isFinite(value)) return "—";
  const absolut = Math.abs(value);
  const tanda = value < 0 ? "−" : "";

  if (absolut >= 1e12) return `${tanda}Rp ${DESIMAL.format(absolut / 1e12)} T`;
  if (absolut >= 1e9) return `${tanda}Rp ${DESIMAL.format(absolut / 1e9)} M`;
  if (absolut >= 1e6) return `${tanda}Rp ${DESIMAL.format(absolut / 1e6)} jt`;
  if (absolut >= 1e3) return `${tanda}Rp ${DESIMAL.format(absolut / 1e3)} rb`;
  return `${tanda}Rp ${ANGKA.format(absolut)}`;
}

/** "10.000.000.000" tanpa simbol mata uang. */
export function formatAngka(value: number): string {
  if (!Number.isFinite(value)) return "—";
  return ANGKA.format(Math.round(value));
}

/** "20,0 bulan" atau "tidak terbatas" bila burn bukan faktor penghabis. */
export function formatRunway(value: number | null): string {
  if (value === null) return "tidak terbatas secara aritmetika";
  if (!Number.isFinite(value)) return "—";
  return `${DESIMAL.format(value)} bulan`;
}

/** "1,15×" */
export function formatPengali(value: number): string {
  if (!Number.isFinite(value)) return "—";
  return `${PENGALI.format(value)}×`;
}

/** "6 bulan" */
export function formatBulan(value: number): string {
  if (!Number.isFinite(value)) return "—";
  return `${ANGKA.format(value)} bulan`;
}

/** Tanda minus yang benar secara tipografis, dipakai grafik dan tabel. */
export function tanda(value: number): "pos" | "neg" | "nol" {
  if (value > 0) return "pos";
  if (value < 0) return "neg";
  return "nol";
}
