/**
 * Model keuangan induk — implementasi `docs/07-model-perencanaan-modal-dan-keuangan.md`.
 *
 * Berkas ini adalah SATU-SATUNYA tempat rumus dan asumsi berada. Halaman,
 * grafik, dan simulator memakai fungsi yang sama, sehingga angka yang tampil
 * selalu dapat ditelusuri ke rumus yang sama.
 *
 * PENTING: seluruh nilai asumsi di bawah adalah contoh ilustratif yang belum
 * diverifikasi (lihat kolom `evidenceStatus`). Model ini bukan proyeksi kinerja
 * aktual, rekomendasi besaran modal, penawaran investasi, atau nasihat keuangan.
 */

export type ScenarioId = "dasar" | "tekanan";

export const SCENARIOS: { id: ScenarioId; label: string; note: string }[] = [
  { id: "dasar", label: "Dasar", note: "Rencana yang didukung bukti" },
  { id: "tekanan", label: "Tekanan", note: "Biaya naik, inflow turun" },
];

export type AssumptionCode = "A01" | "A02" | "A03" | "A04" | "A05" | "A06" | "A07";

export type Assumption = {
  code: AssumptionCode;
  label: string;
  unit: string;
  /** Nilai per skenario. */
  values: Record<ScenarioId, number>;
  evidenceStatus: string;
  note: string;
  definition: string;
  evidenceNeeded: string;
};

export const ASSUMPTIONS: Assumption[] = [
  {
    code: "A01",
    label: "Saldo awal",
    unit: "IDR",
    values: { dasar: 10_000_000_000, tekanan: 10_000_000_000 },
    evidenceStatus: "Belum diverifikasi",
    note: "Contoh ilustratif",
    definition: "Kas dan setara kas yang tersedia pada awal periode.",
    evidenceNeeded: "Rekening koran dan rekonsiliasi bank.",
  },
  {
    code: "A02",
    label: "Komitmen modal 12 bulan",
    unit: "IDR",
    values: { dasar: 4_000_000_000, tekanan: 4_000_000_000 },
    evidenceStatus: "Belum diverifikasi",
    note: "Contoh ilustratif",
    definition: "Pengeluaran yang sudah atau akan dikomitmen dalam 12 bulan.",
    evidenceNeeded: "Kontrak, persetujuan, dan jadwal pembayaran.",
  },
  {
    code: "A03",
    label: "Biaya tetap per bulan",
    unit: "IDR/bulan",
    values: { dasar: 500_000_000, tekanan: 500_000_000 },
    evidenceStatus: "Belum diverifikasi",
    note: "Contoh ilustratif",
    definition: "Biaya yang tetap dikendalikan dalam periode analisis.",
    evidenceNeeded: "Anggaran, kontrak, dan glosarium biaya.",
  },
  {
    code: "A04",
    label: "Inflow operasional per bulan",
    unit: "IDR/bulan",
    values: { dasar: 0, tekanan: 0 },
    evidenceStatus: "Belum diverifikasi",
    note: "Jangan masukkan dividen belum pasti",
    definition: "Penerimaan kas operasional yang wajar.",
    evidenceNeeded: "Arus kas historis atau pendukung pendapatan.",
  },
  {
    code: "A05",
    label: "Cadangan minimum",
    unit: "bulan",
    values: { dasar: 6, tekanan: 6 },
    evidenceStatus: "Belum diverifikasi",
    note: "Contoh ilustratif",
    definition: "Jumlah bulan biaya yang ingin dilindungi.",
    evidenceNeeded: "Kebijakan likuiditas dan analisis risiko.",
  },
  {
    code: "A06",
    label: "Faktor biaya skenario",
    unit: "pengali",
    values: { dasar: 1.0, tekanan: 1.15 },
    evidenceStatus: "Belum diverifikasi",
    note: "Contoh tekanan",
    definition: "Pengali biaya untuk skenario tekanan.",
    evidenceNeeded: "Skenario, bukan angka optimis tanpa alasan.",
  },
  {
    code: "A07",
    label: "Faktor inflow skenario",
    unit: "pengali",
    values: { dasar: 1.0, tekanan: 0.8 },
    evidenceStatus: "Belum diverifikasi",
    note: "Contoh tekanan",
    definition: "Pengali inflow untuk skenario tekanan.",
    evidenceNeeded: "Uji penurunan penjualan, penundaan, atau gagal bayar.",
  },
];

const BY_CODE = new Map(ASSUMPTIONS.map((item) => [item.code, item]));

/** Pengganti nilai asumsi, dipakai simulator what-if. */
export type AssumptionOverrides = Partial<Record<AssumptionCode, number>>;

export function nilaiAsumsi(
  code: AssumptionCode,
  scenario: ScenarioId,
  overrides?: AssumptionOverrides,
): number {
  const override = overrides?.[code];
  if (typeof override === "number" && Number.isFinite(override)) return override;
  return BY_CODE.get(code)!.values[scenario];
}

/** Jumlah asumsi yang belum memiliki bukti. */
export const ASUMSI_BELUM_TERVERIFIKASI = ASSUMPTIONS.filter(
  (item) => item.evidenceStatus !== "Terverifikasi",
).length;

export type BulanProyeksi = {
  bulan: number;
  inflow: number;
  biaya: number;
  komitmen: number;
  arusKas: number;
  saldoAwal: number;
  saldoAkhir: number;
};

export type MingguProyeksi = {
  minggu: number;
  arusKas: number;
  saldoAwal: number;
  saldoAkhir: number;
};

export type Temuan = {
  tingkat: "kritis" | "perhatian" | "info";
  judul: string;
  detail: string;
  tindakan: string;
};

export type HasilSkenario = {
  id: ScenarioId;
  label: string;
  /** A03 × A06 */
  biayaBulanan: number;
  /** A04 × A07 */
  inflowBulanan: number;
  /** A02 ÷ 12 */
  komitmenBulanan: number;
  /** Biaya disesuaikan − inflow disesuaikan */
  netBurn: number;
  /** A01 − A02 */
  kasSetelahKomitmen: number;
  /** Biaya disesuaikan × A05 */
  cadanganMinimum: number;
  /** Kas setelah komitmen − cadangan minimum */
  posisiSetelahCadangan: number;
  /** A01 ÷ net burn; null bila burn bukan faktor penghabis */
  runwayOperasional: number | null;
  /** A01 ÷ (net burn + komitmen bulanan); null bila bukan faktor penghabis */
  runwayTermasukKomitmen: number | null;
  cadanganBulan: number;
  proyeksi: BulanProyeksi[];
  mingguan: MingguProyeksi[];
  saldoAkhir12: number;
  bulanNegatifPertama: number | null;
  temuan: Temuan[];
};

const BULAN = 12;
const MINGGU = 13;

function bagiRunway(pembilang: number, penyebut: number): number | null {
  if (!Number.isFinite(penyebut) || penyebut <= 0) return null;
  return pembilang / penyebut;
}

/**
 * Menghitung satu skenario penuh.
 *
 * `overrides` hanya dipakai simulator what-if; halaman ringkasan memakai
 * asumsi terdokumentasi apa adanya.
 */
export function hitungSkenario(
  scenario: ScenarioId,
  overrides?: AssumptionOverrides,
): HasilSkenario {
  const saldoAwal = nilaiAsumsi("A01", scenario, overrides);
  const komitmenTotal = nilaiAsumsi("A02", scenario, overrides);
  const biayaDasar = nilaiAsumsi("A03", scenario, overrides);
  const inflowDasar = nilaiAsumsi("A04", scenario, overrides);
  const cadanganBulan = nilaiAsumsi("A05", scenario, overrides);
  const faktorBiaya = nilaiAsumsi("A06", scenario, overrides);
  const faktorInflow = nilaiAsumsi("A07", scenario, overrides);

  const biayaBulanan = biayaDasar * faktorBiaya;
  const inflowBulanan = inflowDasar * faktorInflow;
  const komitmenBulanan = komitmenTotal / BULAN;
  const netBurn = biayaBulanan - inflowBulanan;

  const kasSetelahKomitmen = saldoAwal - komitmenTotal;
  const cadanganMinimum = biayaBulanan * cadanganBulan;
  const posisiSetelahCadangan = kasSetelahKomitmen - cadanganMinimum;

  const runwayOperasional = bagiRunway(saldoAwal, netBurn);
  const runwayTermasukKomitmen = bagiRunway(saldoAwal, netBurn + komitmenBulanan);

  // Pengeluaran lain tidak punya input tersendiri pada A01–A07, sehingga
  // dihitung nol. Ditulis eksplisit agar tidak terlihat seperti angka tersembunyi.
  const pengeluaranLain = 0;
  const arusKasBulanan = inflowBulanan - biayaBulanan - komitmenBulanan - pengeluaranLain;

  const proyeksi: BulanProyeksi[] = [];
  let saldo = saldoAwal;
  for (let bulan = 1; bulan <= BULAN; bulan++) {
    const saldoAwalBulan = saldo;
    saldo = saldoAwalBulan + arusKasBulanan;
    proyeksi.push({
      bulan,
      inflow: inflowBulanan,
      biaya: biayaBulanan,
      komitmen: komitmenBulanan,
      arusKas: arusKasBulanan,
      saldoAwal: saldoAwalBulan,
      saldoAkhir: saldo,
    });
  }

  // Konversi mingguan: nilai bulanan × 12 ÷ 52 (pendekatan, bukan jadwal bayar).
  const arusKasMingguan = (arusKasBulanan * 12) / 52;
  const mingguan: MingguProyeksi[] = [];
  for (let minggu = 1; minggu <= MINGGU; minggu++) {
    const saldoAwalMinggu = saldoAwal + arusKasMingguan * (minggu - 1);
    mingguan.push({
      minggu,
      arusKas: arusKasMingguan,
      saldoAwal: saldoAwalMinggu,
      saldoAkhir: saldoAwalMinggu + arusKasMingguan,
    });
  }

  const bulanNegatifPertama = proyeksi.find((item) => item.saldoAkhir < 0)?.bulan ?? null;

  const temuan: Temuan[] = [];

  if (posisiSetelahCadangan < 0) {
    temuan.push({
      tingkat: "kritis",
      judul: "Posisi setelah cadangan negatif",
      detail: "Komitmen dan cadangan melebihi saldo awal.",
      tindakan: "Ukur ulang komitmen, tambah likuiditas, atau ubah jadwal.",
    });
  }

  if (bulanNegatifPertama !== null) {
    temuan.push({
      tingkat: "kritis",
      judul: `Saldo proyeksi menyentuh negatif pada bulan ${bulanNegatifPertama}`,
      detail: "Ada kebutuhan kas dalam periode proyeksi 12 bulan.",
      tindakan: "Identifikasi bulan, sumber, dan keputusan yang diperlukan.",
    });
  }

  if (runwayOperasional !== null && runwayOperasional < cadanganBulan) {
    temuan.push({
      tingkat: "perhatian",
      judul: "Runway di bawah kebijakan cadangan",
      detail: `Runway operasional ${runwayOperasional.toFixed(1)} bulan, sedangkan A05 menetapkan ${cadanganBulan} bulan.`,
      tindakan: "Uji biaya, inflow, dan komitmen serta siapkan respons.",
    });
  }

  if (runwayOperasional === null) {
    temuan.push({
      tingkat: "info",
      judul: "Runway tidak terbatas secara aritmetika",
      detail: "Burn bukan faktor penghabis dalam model ini.",
      tindakan: "Tetap uji komitmen, kontinjensi, dan keadaan khusus.",
    });
  }

  if (inflowBulanan === 0) {
    temuan.push({
      tingkat: "perhatian",
      judul: "Inflow operasional belum dimasukkan",
      detail: "A04 bernilai nol, sehingga seluruh cadangan ditopang saldo awal.",
      tindakan: "Isi A04 hanya dengan penerimaan yang wajar dan berbukti.",
    });
  }

  return {
    id: scenario,
    label: SCENARIOS.find((item) => item.id === scenario)!.label,
    biayaBulanan,
    inflowBulanan,
    komitmenBulanan,
    netBurn,
    kasSetelahKomitmen,
    cadanganMinimum,
    posisiSetelahCadangan,
    runwayOperasional,
    runwayTermasukKomitmen,
    cadanganBulan,
    proyeksi,
    mingguan,
    saldoAkhir12: saldo,
    bulanNegatifPertama,
    temuan,
  };
}

export const HASIL: Record<ScenarioId, HasilSkenario> = {
  dasar: hitungSkenario("dasar"),
  tekanan: hitungSkenario("tekanan"),
};

/**
 * Rumus yang ditampilkan ke pengguna, diambil dari docs/07 bagian 5.
 * Disimpan sebagai teks agar cockpit bisa menjelaskan asal setiap angka.
 */
export const RUMUS: { label: string; ekspresi: string }[] = [
  { label: "Biaya bulanan disesuaikan", ekspresi: "Biaya bulanan × Faktor biaya" },
  { label: "Inflow bulanan disesuaikan", ekspresi: "Inflow bulanan × Faktor inflow" },
  { label: "Komitmen bulanan", ekspresi: "Komitmen 12 bulan ÷ 12" },
  { label: "Net burn operasional", ekspresi: "Biaya disesuaikan − Inflow disesuaikan" },
  { label: "Kas setelah komitmen", ekspresi: "Saldo awal − Komitmen 12 bulan" },
  { label: "Cadangan minimum", ekspresi: "Biaya bulanan disesuaikan × Jumlah bulan cadangan" },
  { label: "Posisi setelah cadangan", ekspresi: "Kas setelah komitmen − Cadangan minimum" },
  { label: "Runway operasional", ekspresi: "Saldo awal ÷ Net burn operasional" },
  {
    label: "Runway termasuk komitmen",
    ekspresi: "Saldo awal ÷ (Net burn operasional + Komitmen bulanan)",
  },
  { label: "Arus kas bulan", ekspresi: "Inflow − Biaya − Komitmen − Pengeluaran lain" },
  { label: "Saldo akhir", ekspresi: "Saldo awal bulan + Arus kas bulan" },
  { label: "Konversi mingguan", ekspresi: "Nilai bulanan × 12 ÷ 52" },
];

/** Pemilik model dan kontrol — docs/07 bagian 9. */
export const PEMILIK: { peran: string; tanggungJawab: string }[] = [
  { peran: "CFO", tanggungJawab: "Kebenaran keuangan, sumber dana, dan persetujuan." },
  { peran: "Treasurer", tanggungJawab: "Saldo, bank, dan prediksi kas." },
  { peran: "FP&A", tanggungJawab: "Skenario, asumsi, dan dokumentasi." },
  { peran: "CIO", tanggungJawab: "Komitmen dan kebutuhan kas portofolio." },
  { peran: "Risk", tanggungJawab: "Konsistensi tekanan dan eskalasi." },
  { peran: "Legal/Pajak", tanggungJawab: "Legalitas sumber, struktur, dan kewajiban." },
  { peran: "Steering/Direksi", tanggungJawab: "Keputusan berdasarkan hasil." },
];

export const KONTROL: string[] = [
  "Input dan formula dipisahkan.",
  "Setiap perubahan material dicatat pada log.",
  "Sumber eksternal diberi tanggal dan dokumen.",
  "Versi disetujui tidak diedit langsung; buat versi baru.",
  "Model disimpan pada repositori terkendali sesuai sensitivitas.",
  "Pemeriksaan ulang dilakukan oleh pihak yang tidak memasukkan seluruh asumsi.",
];

export const CHECKLIST_MUTU: string[] = [
  "Tidak ada rumus rusak atau referensi salah.",
  "Tidak ada angka positif/negatif yang tertukar.",
  "Cakupan entitas dan mata uang konsisten.",
  "Komitmen tidak dihitung dua kali.",
  "Pendanaan belum pasti tidak dihitung sebagai kas.",
  "Saldo proyeksi dapat ditelusuri.",
  "Skenario dan tanggal asumsi jelas.",
  "Keputusan dan pemilik tercatat.",
];

/** Interpretasi hasil — docs/07 bagian 7. */
export const INTERPRETASI: { kondisi: string; makna: string; tindakan: string }[] = [
  {
    kondisi: "Posisi setelah cadangan negatif",
    makna: "Komitmen dan cadangan melebihi saldo",
    tindakan: "Ukur ulang komitmen, tambah likuiditas, atau ubah jadwal",
  },
  {
    kondisi: "Saldo proyeksi negatif",
    makna: "Ada kebutuhan kas dalam periode",
    tindakan: "Identifikasi bulan, sumber, dan keputusan",
  },
  {
    kondisi: "Runway pendek",
    makna: "Ketahanan kas terbatas",
    tindakan: "Uji biaya, inflow, dan komitmen serta siapkan respons",
  },
  {
    kondisi: "Runway tidak terbatas secara aritmetika",
    makna: "Burn bukan faktor penghabis dalam model",
    tindakan: "Tetap uji komitmen, kontinjensi, dan keadaan khusus",
  },
  {
    kondisi: "Sumber dijanjikan belum cair",
    makna: "Tidak layak dihitung sebagai kas tersedia",
    tindakan: "Pisahkan status dan tanggal kepastian",
  },
];
