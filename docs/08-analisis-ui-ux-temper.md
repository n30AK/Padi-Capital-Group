# Analisis UI/UX Temper Group
## Adaptasi untuk Padi Capital Group

**Tanggal analisis:** 26 Desember 2026  
**Sumber publik:** https://www.tempergroup.com.au/  
**Status:** catatan desain internal  
**Prinsip:** mengadaptasi pola interaksi umum, bukan menyalin kode, logo, teks, foto, atau identitas visual Temper Group

---

## 1. Ringkasan

Temper Group menggunakan pendekatan website grup usaha yang kuat secara editorial: halaman bergulir panjang, perkenalan merek yang langsung, kategori usaha yang dipisahkan secara jelas, montase foto, angka besar, dan akses cepat ke berita serta kontak.

Pola tersebut relevan untuk Padi Capital Group karena menyampaikan tiga hal dengan cepat:

1. Grup adalah payung bagi beberapa kekuatan usaha.
2. Setiap kategori memiliki karakter dan cerita sendiri.
3. Pengguna dapat berpindah dari pemahaman umum ke merek, berita, atau kontak tanpa hambatan.

Padi Capital Group tetap mempertahankan identitas hijau hutan, emas, tipografi, logo, dan bahasa Indonesia. Struktur multi-halaman dipertahankan karena kebutuhan tata kelola, enterprise system, dokumen, dan perencanaan modal lebih kompleks daripada situs grup usaha yang hanya menampilkan merek.

---

## 2. Observasi yang Diadaptasi

| Pola Temper Group | Manfaat UX | Implementasi Padi Capital Group |
|---|---|---|
| Hero dengan pernyataan besar | Positioning langsung terbaca | Hero “Membina perusahaan. Memajukan Indonesia.” |
| Alur Home–Brands–Contact | Navigasi sederhana | Navigasi berdasarkan maksud: profil, portofolio, modal, enterprise, implementasi |
| Kategori usaha visual | Membantu membedakan unit usaha | Showcase tiga hipotesis sektor dengan gambar dan selector |
| Montase editorial | Membangun suasana dan kredibilitas visual | Gambar pangan, infrastruktur, digital, tata kelola, dan keberlanjutan |
| Angka besar | Merangkum skala dan kemampuan | Metrik isi blueprint: 3 pilar, 8 modul, 4 gerbang, 90 hari |
| Bagian berita terbaru | Menunjukkan aktivitas terkini | Wawasan dan dokumen, tanpa mengarang berita perusahaan |
| Kontak dan karier dekat dengan alasan menghubungi | Mengurangi friksi | Formulir berdasarkan topik serta kanal yang direncanakan |
| Footer informatif | Akses berulang ke bagian utama | Footer Strategi, Perusahaan, dokumen, etika, dan kontak |

---

## 3. Keputusan Visual

### Dipertahankan dari desain Padi Capital Group

- Palet Forest, Forest Deep, Gold, Rice, dan Cream.
- Tipografi Manrope dan Inter.
- Logo padi dan bahasa visual organik.
- Bahasa Indonesia dengan istilah teknis Inggris bila perlu.
- Diagram enterprise dan komponen perencanaan yang tidak tersedia pada situs referensi.

### Ditambahkan

- Showcase sektor dengan gambar besar dan tombol kategori.
- Grid editorial dan angka besar berdasarkan jumlah isi dokumen.
- Tautan “Baca” dan “Unduh” yang jelas pada setiap dokumen.
- Navigasi berbasis tujuan, bukan sekadar hirarki organisasi.
- Daftar isi dan unduhan untuk dokumen panjang.

### Tidak diadopsi

- Warna, logo, tipografi, foto, atau teks Temper Group.
- Klaim jumlah merek, negara, pengikut, produk, atau tim.
- Angka operasional yang belum dimiliki Padi Capital Group.
- Layout yang hanya berfungsi pada satu ukuran layar.
- Animasi yang menghilangkan konten ketika JavaScript atau gerak berkurang.

---

## 4. UX dan Aksesibilitas

- Selector sektor menggunakan tombol dengan `aria-pressed`.
- Gambar memiliki teks alternatif deskriptif.
- Informasi sektor tidak hanya disampaikan melalui warna.
- Tautan dokumen mempunyai tujuan deskriptif, bukan “klik di sini”.
- Tombol unduhan mempunyai label yang dapat dibaca pembaca layar.
- Tabel proyeksi dan dokumen dapat digulir horizontal pada layar kecil.
- Header dan menu tetap dapat digunakan melalui papan ketik.
- Animasi transisi menghormati `prefers-reduced-motion`.
- Status konsep tetap terlihat agar showcase sektor tidak dibaca sebagai portofolio aktual.

---

## 5. Perbaikan Tautan

Sebelum perbaikan, sebagian dokumen hanya menampilkan path seperti `docs/01-blueprint-induk.md`. Path tersebut bukan rute web dan tidak dapat diklik pengguna.

Sekarang tersedia:

- `/dokumen` untuk indeks pustaka.
- `/dokumen/[slug]` untuk membaca dokumen di website.
- `/downloads/[slug].md` untuk mengunduh Markdown sebagai berkas statis.
- `/templates/padi-capital-group-model-keuangan.xlsx` untuk Excel.
- `/templates/padi-capital-group-asumsi.csv` untuk CSV.
- `/padi-capital-group-blueprint.zip` untuk paket lengkap berisi README, seluruh dokumen, Excel, dan CSV.

Tautan internal Markdown diubah secara aman:

- `../public/templates/...` menjadi `/templates/...`.
- `01-blueprint-induk.md` menjadi `/dokumen/01-blueprint-induk`.
- Slug dokumen menggunakan daftar izin untuk mencegah path traversal.

---

## 6. Pemeriksaan yang Dilakukan

1. Setiap rute utama diminta melalui server pengembangan.
2. Setiap tautan internal pada halaman diuji berdasarkan path tujuan.
3. Setiap dokumen pada daftar izin dibuka dan diunduh.
4. File Excel diperiksa sebagai arsip ZIP dan dibaca kembali oleh openpyxl.
5. Linter dan production build dijalankan.
6. Halaman tidak ditemukan tetap menampilkan navigasi kembali.

### 6.1 Publikasi statis dan basePath

Situs proyek GitHub Pages disajikan di bawah `/Padi-Capital-Group/`, sehingga seluruh tautan absolut harus memakai prefix tersebut. Keputusan yang diambil:

- `next.config.mjs` mendukung dua profil: server (`npm run build`) dan static export (`npm run build:static`) dengan `basePath` serta `images.unoptimized`.
- `lib/paths.ts` menyediakan `withBasePath` dan `imageSrc` untuk `<a>`, atribut `download`, favicon, dan `next/image` yang tidak menambahkan `basePath` saat `unoptimized` aktif.
- Unduhan Markdown dipindahkan dari route handler dinamis ke berkas statis `public/downloads/`, disiapkan oleh `scripts/sync_public_downloads.py` pada `prebuild`.
- Halaman kontak tidak lagi membaca `searchParams` di server; parameter `?topik=` dibaca di klien melalui `useSearchParams` dalam batas `Suspense`, sehingga halaman tetap dapat di-prerender.
- `scripts/serve_static.py` menyajikan `out/` di bawah prefix proyek dan meniru resolusi `.html` GitHub Pages untuk audit tautan.

Hasil audit terakhir pada build statis: 36 destinasi internal, seluruhnya HTTP 200, termasuk delapan unduhan Markdown, ZIP, Excel, dan CSV.

Kriteria rilis tautan: tidak ada tautan internal yang menghasilkan 404, dokumen tidak diizinkan menghasilkan 404, dan unduhan menghasilkan tipe serta isi yang benar.

---

## 7. Batas Analisis

Analisis dilakukan terhadap konten dan struktur halaman publik yang tersedia pada tanggal pemeriksaan. Visual dapat berubah setelah analisis. Tidak dilakukan penyalinan kode sumber, aset, atau ekspresi milik pihak ketiga. Sebelum publikasi komersial, pemeriksaan hak atas nama, logo, domain, foto, dan tipografi Padi Capital Group tetap diperlukan.

---

## 7. Adaptasi TemplateMonster #55108

### 7.1 Identitas dan lisensi

| Aspek | Temuan |
|---|---|
| Item | Free Business Responsive Website Template, ID 55108, oleh RockThemes |
| Harga | $0 (gratis) |
| Teknologi | HTML5, CSS3, Bootstrap 4, jQuery, form kontak PHP |
| Catatan lisensi | Halaman produk menyatakan produk gratis disediakan **hanya untuk tujuan edukasi** dan tanpa dukungan teknis vendor |

Karena catatan tersebut, berkas template **tidak disalin** ke project ini. Yang diadaptasi adalah pola tata letak dan hierarki visual, bukan kode, foto, atau aset. Pendekatan ini tidak memerlukan lisensi template dan menghindari aset pihak ketiga.

### 7.2 Pola yang diadaptasi

1. **Strip empat prinsip berikon** — menggantikan kebutuhan akan deretan fitur bernomor; diterapkan di beranda setelah tiga pilar, dengan ikon, nomor, judul, dan satu kalimat penjelas.
2. **Kartu kapabilitas berikon** — diterapkan di halaman Enterprise sebagai "Group Capabilities", berisi enam layanan bersama dengan ikon, judul, dan deskripsi.
3. **Kartu dengan angka dan hover** — mempertahankan pola kartu bernomor yang sudah ada, dengan penekanan halus pada hover.

### 7.3 Pola yang ditolak

- Testimoni dengan nama orang (Richard Curtis, Anna Ramirez, Eva Adams, Walter Evans) — mengarang orang dan klaim.
- Statistik "99% Satisfied Customers" — angka karangan.
- Alamat Glasgow, telepon 800-2345-6789, dan email `info@demolink.org` — data palsu.
- Logo, banner promosi, dan atribusi TemplateMonster — bukan bagian dari identitas Padi Capital Group.
- Slider headline — ditolak karena melemahkan hierarki editorial hero yang sudah kuat.

### 7.4 Hasil

Dua seksi baru dibangun ulang dengan design system project (palet forest/gold/cream/rice, tipografi Manrope/Inter, komponen Tailwind). Tidak ada berkas, foto, atau CSS dari template yang masuk ke repositori.

---

## 8. Adaptasi TemplateMonster #51691

### 8.1 Identitas dan lisensi

| Aspek | Temuan |
|---|---|
| Item | Free HTML5 Theme for Consulting Firm Website Template, ID 51691 |
| Harga | $0 (gratis) |
| Catatan lisensi | Produk gratis disediakan **hanya untuk tujuan edukasi**, tanpa dukungan vendor |

Sama seperti item 55108, berkas template tidak disalin. Yang diambil adalah pola tata letak dan ritme visual.

### 8.2 Pola yang diadaptasi

1. **Pita metrik** — mengikuti pola "Our Achievements", tetapi seluruh angka adalah hitungan isi blueprint (8 dokumen, 3 hipotesis sektor, 90 hari aksi, 12 halaman), bukan kinerja perusahaan.
2. **Kartu "What We Offer"** — tiga kartu bernomor yang mengarah ke simulator modal, arsitektur enterprise, dan kerangka tata kelola.
3. **Strip prinsip kemitraan** — menggantikan deretan logo klien dengan empat prinsip kerja, karena logo klien palsu tidak dapat digunakan.
4. **Hero dengan empat penanda** — strip bawah hero diperluas menjadi empat item ringkas.

### 8.3 Pola yang ditolak

- Statistik "12 International Awards", "99% Satisfied Clients", "15 Years of Experience", "54 Qualified Employees" — angka karangan.
- Logo klien (John Brad, The Old Brand, Havana Cabana, Brownie, Hillplan) — merek fiktif.
- Progress bar "Consulting 90 / Analysis 65 / Research 100 / Strategy 75" — menunjukkan persentase yang tidak dapat diverifikasi.
- Testimoni dan foto orang — identitas karangan.
- Slider dan efek JavaScript berat dari template — tidak sesuai stack dan tidak diperlukan.

### 8.4 Penyesuaian tipografi

Bobot display dinaikkan (560), section title (540), dan card title (600) agar hierarki lebih tegas dan terasa seperti situs korporat, bukan dokumen editorial.

---

## 9. Perbaikan Kompilasi Tailwind

### 9.1 Temuan

Audit CSS hasil build menunjukkan berkas gaya hanya berisi 10 KB aturan tulis tangan, dan tidak memuat satu pun utilitas Tailwind (mis. `.grid`, `.bg-forest-deep`). Penyebabnya: `app/globals.css` tidak memuat direktif `@tailwind base;`, `@tailwind components;`, dan `@tailwind utilities;`.

Akibatnya seluruh kelas utilitas pada markup tidak diterjemahkan menjadi CSS. Halaman tampil tanpa grid, warna latar, jarak, dan tipografi yang dirancang—walaupun struktur HTML dan tautan sudah benar.

### 9.2 Perbaikan

Direktif Tailwind ditambahkan di awal `app/globals.css`, sebelum aturan kustom. Ukuran CSS hasil build naik dari 10 KB menjadi 45 KB dan memuat utilitas yang diperlukan.

### 9.3 Pencegahan

Sebelum rilis, periksa bahwa berkas CSS hasil build memuat utilitas utama:

```bash
grep -c 'bg-forest-deep' .next/static/css/*.css
```

Nilai nol menandakan Tailwind tidak terkompilasi.
