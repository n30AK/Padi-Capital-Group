# Padi Capital Group

**Website korporasi dan dokumen perencanaan** untuk holding company nasional yang disiapkan menuju skala internasional.

> **Satu induk, banyak kekuatan. Membina perusahaan. Memajukan Indonesia.**

## Status Proyek

Proyek ini berada pada tahap **company concept blueprint**. Belum ada klaim bahwa Padi Capital Group telah berdiri sebagai badan hukum, memiliki anak usaha, kantor, kinerja, sertifikasi, atau kanal komunikasi aktif. Seluruh struktur, sektor, kebijakan, dan target merupakan rancangan awal hingga ditetapkan melalui proses korporasi dan validasi profesional.

## Deliverable

### 1. Website publik

Website bersih, umum, dan mudah dipahami. Hanya memuat pengetahuan umum tentang Grup—tanpa dokumen internal, arsitektur teknis, atau uraian proses produksi.

| Halaman | Isi |
|---|---|
| Beranda | Positioning, tiga pilar, arah sektor, tata kelola, dan nilai Grup |
| Profil | Identitas, visi, misi, model kepemilikan, dan arah pembentukan |
| Portofolio | Tiga hipotesis sektor, cara penilaian, dan prinsip pengelolaan risiko |
| Tata Kelola | Struktur organ awal, tiga lapisan pengawasan, dan cakupan kebijakan |
| Keberlanjutan | Kerangka lingkungan, sosial, dan tata kelola |
| Karier | Filosofi organisasi dan standar seleksi |
| Kontak | Kanal yang direncanakan dan formulir pratinjau |

### 2. Dokumen perencanaan (internal)

Dokumen berikut disimpan di repositori dan folder `deliverables/`, **tidak ditayangkan di website publik**.

| Dokumen | Cakupan |
|---|---|
| [Blueprint Induk](docs/01-blueprint-induk.md) | Strategi, model holding, portofolio, tata kelola, organisasi, keuangan, ekspansi internasional, dan risiko |
| [Enterprise System Management](docs/02-enterprise-system-management.md) | Arsitektur sistem, proses, integrasi, data, keamanan, privasi, dan implementasi |
| [Pedoman Brand dan Website](docs/03-brand-dan-website.md) | Identitas, palet, tipografi, nada bahasa, struktur situs, aksesibilitas, dan SEO |
| [Paket Aksi 90 Hari](docs/04-paket-aksi-90-hari.md) | Lima workstream, jadwal 12 minggu, kriteria penerimaan, dan pengendalian perubahan |
| [Template Tata Kelola dan Investasi](docs/05-template-tata-kelola-dan-investasi.md) | Matriks wewenang, piagam komite, investment memo, due diligence, konflik, dan risiko |
| [Enterprise Implementation Backlog](docs/06-enterprise-implementation-backlog.md) | Rilis, user story, acceptance criteria, NFR, test matrix, migrasi, dan definition of done |
| [Model Perencanaan Modal dan Keuangan](docs/07-model-perencanaan-modal-dan-keuangan.md) | Simulator kas, sumber dan penggunaan dana, proyeksi 12 bulan, kas 13 minggu, dan skenario |
| [Analisis UI/UX Temper Group](docs/08-analisis-ui-ux-temper.md) | Pola editorial yang diadaptasi, batas penjiplakan, keputusan desain, dan audit tautan |

Paket lengkap tersedia di `deliverables/padi-capital-group-blueprint.zip`, bersama model Excel dan template CSV di `deliverables/templates/`.

## Menjalankan Proyek

Prasyarat: **Node.js 20.9 atau lebih baru**.

```bash
npm install
npm run dev
```

Buka `http://localhost:3000`.

Perintah lain:

```bash
npm run build         # build final dan validasi TypeScript
npm run start         # menjalankan hasil build
npm run lint          # pemeriksaan gaya kode
npm run audit:a11y    # audit aksesibilitas statis pada folder out/
python scripts/check_site_links.py  # audit tautan + aset setelah server berjalan

npm run cockpit:dev   # cockpit manajemen internal (aplikasi terpisah)
npm run cockpit:build # static export cockpit ke internal/cockpit/out/
```

Tidak ada variabel rahasia yang diperlukan untuk menjalankan website konsep ini. Formulir kontak memakai kunci *publishable* Supabase yang memang dirancang untuk sisi klien.

### Logo

Berkas logo asli ada di `source-images/logo/padi-logo-original.webp` dan **tidak ikut ter-deploy**. Berkas itu berlatar cream tanpa kanal alpha, sehingga `scripts/build_logo.mjs` memprosesnya menjadi aset siap pakai:

1. Menyusun matte alpha dari jarak warna terhadap latar. Karena latar cream sangat seragam (deviasi tepi ≤ 12), cara ini menghapus latar luar **dan** ruang tertutup di dalam huruf (counter A, D, O) tanpa memakan tepi huruf.
2. Mengembalikan warna murni pada piksel anti-alias (unmix) supaya tepi logo tidak meninggalkan halo cream di latar gelap.
3. Memisahkan emblem dan wordmark, lalu menyusun **lockup horizontal** (emblem + wordmark) untuk header dan footer.
4. Membuat varian **light** untuk latar gelap: tinta gelap dipetakan ke warna rice, aksen coral dan gold dipertahankan.
5. Mengekspor WebP beberapa lebar plus favicon PNG (16/32/48/180/192).

```bash
npm run build:logo        # juga berjalan otomatis sebelum dev/build
```

Hasilnya masuk ke `public/logo/` dan `public/icon-*.png` (keduanya di-gitignore karena dihasilkan ulang saat build). `components/logo.tsx` menyusun `srcSet` dari `lib/logo-manifest.json`, dengan prop `light` untuk memilih varian latar gelap dan `compact` untuk emblem saja.

### Gambar

Berkas asli disimpan di `source-images/` dan **tidak ikut ter-deploy**. Saat build, `scripts/optimize_images.mjs` menghasilkan varian responsif WebP + AVIF ke `public/images/optimized/`, lalu `components/responsive-image.tsx` menyusun `srcSet` agar peramban hanya mengunduh lebar yang dibutuhkan.

```bash
npm run optimize:images   # juga berjalan otomatis sebelum dev/build
```

Berkas Open Graph 1200x630 dibuat terpisah dan ikut menanamkan logo versi light:

```bash
node scripts/generate_og_image.mjs
```

Sebelum deployment publik, salin `.env.example` menjadi `.env.local` dan tetapkan `NEXT_PUBLIC_SITE_URL` ke domain publik resmi.

### Cockpit manajemen internal

Aplikasi terpisah di `internal/cockpit/` untuk manajemen: model kas, skenario dasar/tekanan,
register asumsi, dan tata kelola model. **Tidak ditautkan dari situs publik dan tidak pernah
masuk ke `out/`** — lihat [`internal/README.md`](internal/README.md).

Pemisahan ini ditegakkan di tiga lapis:

1. `next build` di root hanya membaca `app/`, sedangkan cockpit punya `app/` sendiri.
2. Workflow Pages hanya mengunggah `out/`, dan punya langkah pemeriksa yang gagal bila ada
   jejak `cockpit` di dalamnya.
3. `tsconfig.json` root mengecualikan `internal/cockpit` karena aplikasinya punya
   `tsconfig.json` sendiri.

Rumus dan asumsi hanya ada di `internal/cockpit/lib/model.ts`, mengikuti
`docs/07-model-perencanaan-modal-dan-keuangan.md`. Halaman, grafik, dan simulator memakai
fungsi yang sama, jadi angka yang tampil selalu dapat ditelusuri ke rumus yang sama.

**Status data: seluruh angka adalah contoh ilustratif yang belum diverifikasi** (7 dari 7
asumsi, nilai dari `deliverables/templates/padi-capital-group-asumsi.csv`). Cockpit
menampilkan status ini di banner, topbar, dan halaman register — jangan dihapus sebelum ada
bukti.

### Publikasi statis (GitHub Pages)

Website mendukung dua profil build:

| Profil | Perintah | Kegunaan |
|---|---|---|
| Server / preview | `npm run build` lalu `npm run start` | Development dan preview lokal |
| Static export | `npm run build:static` | Hosting statis seperti GitHub Pages |

`npm run build:static` menghasilkan folder `out/` dengan `basePath` `/Padi-Capital-Group`, sesuai alamat situs proyek GitHub Pages.

Untuk memeriksa hasil build statis sebelum publikasi:

```bash
npm run build:static
python3 scripts/serve_static.py                                   # menyajikan out/ di bawah /Padi-Capital-Group/
python3 scripts/check_site_links.py http://127.0.0.1:4321/Padi-Capital-Group
```

Workflow `.github/workflows/deploy-pages.yml` menjalankan lint, build statis, dan deployment. Setiap push ke branch `arena/b838f5d8-padi-capital-group` mendeploy ulang situs di `https://n30ak.github.io/Padi-Capital-Group/`.

## Teknologi

- Next.js 15 dengan App Router dan React 19.
- TypeScript strict.
- Tailwind CSS.
- Lucide icons.
- Font lokal melalui Fontsource.
- Gambar korporat hasil generasi AI, tanpa klaim sebagai foto aset aktual.

## Struktur

```text
app/                    # route, metadata, dan halaman publik
  kontak/               # kontak dan pratinjau formulir
  portofolio/           # strategi investasi
  profil/               # profil perusahaan
  tata-kelola/          # GCG dan manajemen risiko
  keberlanjutan/        # kerangka keberlanjutan
  karir/                # filosofi organisasi dan seleksi
components/             # header, footer, logo, form, dan showcase sektor
data/                   # konten situs terstruktur
lib/                    # helper basePath dan gambar
docs/                   # dokumen perencanaan internal
deliverables/           # paket ZIP, model Excel, dan template CSV
source-images/          # foto asli + logo asli (tidak ikut ter-deploy)
public/images/          # varian teroptimasi + gambar Open Graph
public/logo/            # varian logo hasil build (tidak di-commit)
supabase/               # migrasi database dan edge function notifikasi
internal/               # cockpit manajemen internal (tidak ikut ter-deploy)
scripts/                # logo, optimasi gambar, OG image, audit tautan, audit aksesibilitas
```

## Catatan Penting Publikasi

1. **Formulir kontak tersambung ke Supabase.** Pesan tersimpan di tabel `public.contact_messages` (skema: `supabase/migrations/`). Tabel memakai Row Level Security: pengunjung hanya dapat `INSERT`, tidak dapat membaca. Buka Supabase Dashboard → Table Editor → `contact_messages` untuk membaca pesan masuk.
2. **Notifikasi email.** Trigger `trg_notify_contact` memanggil edge function `notify-contact` (kode: `supabase/functions/notify-contact/index.ts`) setiap ada pesan baru. Agar email terkirim, isi tiga secret di Supabase →Edge Functions: `RESEND_API_KEY`, `NOTIFY_EMAIL_TO`, `NOTIFY_EMAIL_FROM`. Selama belum diisi, fungsi tetap berjalan dan mencatat status `dilewati` di tabel `notification_log` — pesan tidak pernah hilang. Secret `WEBHOOK_SECRET` sudah diset dan disimpan di Vault.
3. **Metadata domain.** `NEXT_PUBLIC_SITE_URL` di-set oleh workflow ke URL GitHub Pages. Ganti nilainya bila pindah ke domain kustom; canonical, sitemap, robots, dan Open Graph mengikutinya otomatis.
4. **Konten perlu validasi.** Nama badan, struktur organ, klaim merek, regulasi, transaksi, dan materi eksternal harus ditinjau oleh penasihat yang berwenang.
5. **Gambar bukan bukti kepemilikan.** Semua citra bersifat ilustratif.
6. **Belum ada integrasi pihak ketiga lainnya.** Analytics, CRM, CMS, dan sistem pembayaran tidak diaktifkan.

## Usulan Prioritas Berikutnya

1. Tetapkan keputusan pembentukan, sumber modal, bentuk hukum, dan pemegang saham.
2. Validasi model kepemilikan bersama tim keuangan, risiko, hukum, dan operasi.
3. Pilih satu sampai dua sektor prioritas dan bangun pipeline investasi.
4. Tentukan CMS atau alur Git-based editorial sesuai kapasitas tim.
5. Siapkan lingkungan staging, domain, kebijakan privasi, dan formulir publik.
6. Uji aksesibilitas, keamanan, kinerja, dan seluruh klaim sebelum peluncuran publik.
