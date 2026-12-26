# Padi Capital Group

**Blueprint perusahaan, enterprise system management, dan website korporasi** untuk holding company nasional yang disiapkan menuju skala internasional.

> **Satu induk, banyak kekuatan. Membina perusahaan. Memajukan Indonesia.**

## Status Proyek

Proyek ini berada pada tahap **company concept blueprint**. Belum ada klaim bahwa Padi Capital Group telah berdiri sebagai badan hukum, memiliki anak usaha, kantor, kinerja, sertifikasi, atau kanal komunikasi aktif. Seluruh struktur, sektor, kebijakan, dan target merupakan rancangan awal hingga ditetapkan melalui proses korporasi dan validasi profesional.

## Deliverable

### 1. Website perusahaan

Website responsif berbahasa Indonesia dengan halaman:

- **Beranda:** positioning, tiga pilar, showcase sektor visual, grid editorial, tata kelola, enterprise system, dan nilai Grup.
- **Pustaka Dokumen:** delapan dokumen yang dapat dibaca langsung di website atau diunduh sebagai Markdown.
- **Profil:** identitas, visi, misi, model kepemilikan, dan peta jalan 2026–2030.
- **Portofolio:** tiga hipotesis sektor, enam gerbang investasi, arsitektur modal, dan penjaga risiko.
- **Perencanaan Modal:** simulator ketahanan kas 12 bulan, skenario tekanan, ekspor CSV, dan buku kerja Excel.
- **Tata Kelola:** struktur organ awal, tiga lapis pertahanan, cakupan kebijakan, dan prinsip whistleblowing.
- **Enterprise:** peta arsitektur interaktif, direktori delapan kemampuan aplikasi, keamanan, dan roadmap implementasi.
- **Keberlanjutan:** kerangka lingkungan, sosial, tata kelola, dan prinsip klaim.
- **Wawasan:** tiga artikel konsep serta pustaka dokumen.
- **Implementasi:** checklist 90 hari interaktif, empat gerbang kesiapan, dan delapan epic enterprise MVP.
- **Karier:** filosofi organisasi, fungsi inti yang direncanakan, dan standar seleksi.
- **Kontak:** kanal yang direncanakan dan formulir pratinjau frontend.

### 2. Dokumen perencanaan

| Dokumen | Cakupan |
|---|---|
| [Blueprint Induk](docs/01-blueprint-induk.md) | Strategi, model holding, portofolio, tata kelola, organisasi, keuangan, ekspansi internasional, KPI, risiko, dan rencana 90 hari |
| [Enterprise System Management](docs/02-enterprise-system-management.md) | Target architecture, aplikasi, proses, integrasi, data, AI, IAM, keamanan, privasi, ketahanan, RACI, vendor, dan implementasi |
| [Pedoman Brand dan Website](docs/03-brand-dan-website.md) | Identitas, palet, tipografi, nada bahasa, struktur situs, aksesibilitas, SEO, privasi, dan operasi konten |
| [Paket Aksi 90 Hari](docs/04-paket-aksi-90-hari.md) | Lima workstream, jadwal 12 minggu, kriteria penerimaan, gerbang kesiapan, rapat, dan pengendalian perubahan |
| [Template Tata Kelola dan Investasi](docs/05-template-tata-kelola-dan-investasi.md) | Matriks wewenang, piagam komite, investment memo, due diligence, konflik, risiko, dan rencana 100 hari |
| [Enterprise Implementation Backlog](docs/06-enterprise-implementation-backlog.md) | Rilis, user story, acceptance criteria, NFR, test matrix, migrasi, dan definition of done |
| [Model Perencanaan Modal dan Keuangan](docs/07-model-perencanaan-modal-dan-keuangan.md) | Simulator kas, sumber dan penggunaan dana, proyeksi 12 bulan, kas 13 minggu, KPI, skenario, dan tata kelola asumsi |
| [Analisis UI/UX Temper Group](docs/08-analisis-ui-ux-temper.md) | Pola editorial yang diadaptasi, batas penjiplakan, keputusan showcase, dan audit tautan |

## Menjalankan Proyek

Prasyarat: **Node.js 20.9 atau lebih baru**.

```bash
npm install
npm run dev
```

Buka `http://localhost:3000`.

Perintah lain:

```bash
npm run build    # production build dan validasi TypeScript
npm run start    # menjalankan hasil build
npm run lint     # pemeriksaan gaya kode
python scripts/check_site_links.py  # audit tautan setelah server berjalan
```

Tidak ada variabel rahasia atau basis data yang diperlukan untuk menjalankan website konsep ini. Buku kerja Excel dan CSV tersedia di `public/templates`. Untuk membuat ulang buku kerja:

```bash
python -m pip install -r requirements-tools.txt
python scripts/generate_financial_workbook.py
```

Sebelum deployment publik, salin `.env.example` menjadi `.env.local` dan tetapkan `NEXT_PUBLIC_SITE_URL` ke domain produksi resmi.

### Publikasi statis (GitHub Pages)

Website mendukung dua profil build:

| Profil | Perintah | Kegunaan |
|---|---|---|
| Server / preview | `npm run build` lalu `npm run start` | Development dan preview lokal |
| Static export | `npm run build:static` | Hosting statis seperti GitHub Pages |

`npm run build:static` menghasilkan folder `out/` dengan `basePath` `/Padi-Capital-Group`, sesuai alamat situs proyek GitHub Pages. Berkas unduhan Markdown disiapkan otomatis oleh `scripts/sync_public_downloads.py` (dijalankan pada `prebuild`) ke `public/downloads/`, sehingga unduhan tetap berfungsi tanpa route handler dinamis.

Untuk memeriksa hasil build statis sebelum publikasi:

```bash
npm run build:static
python3 scripts/serve_static.py                                   # menyajikan out/ di bawah /Padi-Capital-Group/
python3 scripts/check_site_links.py http://127.0.0.1:4321/Padi-Capital-Group
```

Workflow `.github/workflows/deploy-pages.yml` menjalankan lint, build statis, dan deployment. Aktifkan sekali melalui **Settings → Pages → Build and deployment → Source: GitHub Actions**. Setelah itu setiap push ke branch `arena/b838f5d8-padi-capital-group` mendeploy ulang situs di `https://n30ak.github.io/Padi-Capital-Group/`.

## Teknologi

- Next.js 15 dengan App Router dan React 19.
- TypeScript strict.
- Tailwind CSS.
- Lucide icons.
- Font lokal melalui Fontsource.
- Gambar korporat hasil generasi AI, tanpa klaim sebagai foto aset aktual.

## Struktur

```text
app/                    # route, metadata, dan halaman
  enterprise/           # arsitektur enterprise system
  implementasi/         # action plan dan checklist 90 hari
  kontak/               # kontak dan pratinjau formulir
  dokumen/              # pembaca dan pengunduh dokumen
  portofolio/           # strategi investasi
  perencanaan-modal/    # simulator dan buku kerja keuangan
  profil/               # profil perusahaan
  tata-kelola/          # GCG dan manajemen risiko
  keberlanjutan/        # kerangka E>S>G
  wawasan/              # artikel dan pustaka
components/             # header, footer, logo, form, checklist, simulator dan arsitektur interaktif
data/                   # konten situs dan data implementasi terstruktur
lib/                    # metadata dokumen dan resolusi tautan
docs/                   # blueprint dan pedoman implementasi
public/images/          # aset visual
public/templates/       # model Excel dan template CSV keuangan
public/padi-capital-group-blueprint.zip # paket dokumen siap unduh
scripts/                # pembuatan buku kerja dan audit tautan website
```

## Catatan Penting Produksi

1. **Formulir kontak masih demonstrasi.** Data tidak dikirim atau disimpan. Hubungkan ke backend/ticketing hanya setelah kebijakan privasi, retensi, keamanan, spam protection, dan kanal resmi tersedia.
2. **Metadata domain memakai placeholder.** Ganti dengan domain produksi sebelum mengaktifkan canonical, sitemap, dan Open Graph.
3. **Konten perlu validasi.** Nama badan, struktur organ, klaim merek, regulasi, transaksi, dan materi eksternal harus ditinjau oleh penasihat yang berwenang.
4. **Gambar bukan bukti kepemilikan.** Semua citra bersifat ilustratif.
5. **Belum ada integrasi pihak ketiga.** Analytics, CRM, CMS, email, dan sistem pembayaran tidak diaktifkan.

## Usulan Prioritas Berikutnya

1. Tetapkan keputusan pembentukan, sumber modal, bentuk hukum, dan pemegang saham.
2. Validasi target architecture bersama tim keuangan, risiko, hukum, operasi, dan TI.
3. Pilih satu sampai dua sektor prioritas dan bangun pipeline investasi.
4. Tentukan CMS atau alur Git-based editorial sesuai kapasitas tim.
5. Gunakan [Pusat Implementasi](app/implementasi/page.tsx) untuk menetapkan pemilik, jadwal, bukti penerimaan, dan keputusan setiap workstream.
6. Siapkan lingkungan staging, domain, kebijakan privasi, dan formulir produksi.
7. Uji aksesibilitas, keamanan, kinerja, dan seluruh klaim sebelum peluncuran publik.
