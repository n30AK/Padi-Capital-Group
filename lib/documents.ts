export type DocumentRecord = {
  slug: string;
  file: string;
  title: string;
  description: string;
  category: string;
};

export const documentLibrary: DocumentRecord[] = [
  { slug: "01-blueprint-induk", file: "01-blueprint-induk.md", title: "Blueprint Induk 2026–2030", description: "Strategi grup, model kepemilikan, tata kelola, organisasi, keuangan, internasionalisasi, KPI, dan risiko.", category: "Strategi" },
  { slug: "02-enterprise-system-management", file: "02-enterprise-system-management.md", title: "Enterprise System Management", description: "Target architecture, proses, integrasi, data, AI, IAM, keamanan, privasi, dan ketahanan.", category: "Enterprise" },
  { slug: "03-brand-dan-website", file: "03-brand-dan-website.md", title: "Pedoman Brand dan Website", description: "Identitas, visual, nada bahasa, struktur situs, aksesibilitas, SEO, dan operasi konten.", category: "Brand" },
  { slug: "04-paket-aksi-90-hari", file: "04-paket-aksi-90-hari.md", title: "Paket Aksi 90 Hari", description: "Lima workstream, jadwal 12 minggu, kriteria penerimaan, gerbang, rapat, dan perubahan.", category: "Implementasi" },
  { slug: "05-template-tata-kelola-dan-investasi", file: "05-template-tata-kelola-dan-investasi.md", title: "Template Tata Kelola dan Investasi", description: "Matriks wewenang, investment memo, due diligence, konflik, risiko, dan rencana 100 hari.", category: "Tata Kelola" },
  { slug: "06-enterprise-implementation-backlog", file: "06-enterprise-implementation-backlog.md", title: "Enterprise Implementation Backlog", description: "Rilis, user story, acceptance criteria, NFR, test matrix, migrasi, dan definition of done.", category: "Enterprise" },
  { slug: "07-model-perencanaan-modal-dan-keuangan", file: "07-model-perencanaan-modal-dan-keuangan.md", title: "Model Perencanaan Modal dan Keuangan", description: "Simulator kas, sumber dan penggunaan dana, proyeksi 12 bulan, kas 13 minggu, dan skenario.", category: "Keuangan" },
  { slug: "08-analisis-ui-ux-temper", file: "08-analisis-ui-ux-temper.md", title: "Analisis UI/UX Temper Group", description: "Pola interaksi yang diadaptasi, batas penjiplakan, keputusan desain, dan pemeriksaan tautan.", category: "Desain" },
];

export function getDocument(slug: string) {
  return documentLibrary.find((document) => document.slug === slug);
}

export function documentSlugFromPath(path: string) {
  return path.replace(/^docs\//, "").replace(/\.md$/, "");
}

/**
 * URL berkas unduhan statis. Berkas disiapkan oleh
 * scripts/sync_public_downloads.py (dijalankan pada prebuild/predev) sehingga
 * unduhan tetap berfungsi pada static export / GitHub Pages tanpa route handler.
 */
export function documentDownloadHref(slug: string) {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  return `${basePath}/downloads/${slug}.md`;
}
