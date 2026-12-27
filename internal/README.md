# Cockpit Internal — Padi Capital Group

Aplikasi manajemen internal: model kas, skenario dasar/tekanan, register asumsi, dan
tata kelola model.

**Aplikasi ini sengaja dipisahkan dari situs publik.**

| | Situs publik | Cockpit internal |
|---|---|---|
| Lokasi | `app/`, `components/`, `public/` | `internal/cockpit/` |
| Build | `npm run build:static` → `out/` | `npm run cockpit:build` → `internal/cockpit/out/` |
| Hosting | GitHub Pages, publik | privat / lokal |
| Audiens | pengunjung umum | manajemen & pengawas |
| Isi | pengetahuan umum, tanpa bahasa teknis | model, rumus, asumsi, tata kelola |

Pemisahan ini bukan soal kerapian folder. Aturan situs publik Anda melarang bahasa teknis,
dokumentasi internal, dan proses produksi — sementara cockpit justru berisi ketiganya.
Karena keduanya satu repo, batasnya ditegakkan lewat build: `next build` di root hanya
membaca `app/`, dan workflow Pages hanya mengunggah `out/`. Cockpit tidak pernah masuk ke
`out/`, dan tidak ada satu pun tautan ke cockpit dari situs publik.

## Menjalankan

```bash
npm run cockpit:dev      # development, http://localhost:3000
npm run cockpit:build    # static export ke internal/cockpit/out/
```

Keduanya memakai `node_modules` di root repo — tidak perlu `npm install` terpisah.

## Status data

**Seluruh angka adalah contoh ilustratif yang belum diverifikasi.** Nilai asumsi A01–A07
disalin dari `deliverables/templates/padi-capital-group-asumsi.csv`, yang setiap barisnya
berstatus `Belum diverifikasi` dan bercatat `Contoh ilustratif`.

Cockpit menampilkan status ini di tiga tempat: banner peringatan di setiap halaman,
label "Data contoh ilustratif" di topbar, dan progress "0 dari 7 asumsi terverifikasi" di
halaman Register asumsi. Jangan dihapus sebelum ada bukti.

Model ini bukan proyeksi kinerja aktual, rekomendasi besaran modal, penawaran investasi,
atau nasihat keuangan.

## Sumber kebenaran

| Lapisan | Berkas |
|---|---|
| Rumus & asumsi | `docs/07-model-perencanaan-modal-dan-keuangan.md` |
| Implementasi rumus | `internal/cockpit/lib/model.ts` |
| Nilai asumsi | `deliverables/templates/padi-capital-group-asumsi.csv` |
| Buku kerja Excel | `deliverables/templates/padi-capital-group-model-keuangan.xlsx` |

`lib/model.ts` adalah satu-satunya tempat rumus berada. Halaman, grafik, dan simulator
memakai fungsi yang sama, sehingga angka yang tampil selalu dapat ditelusuri ke rumus yang
sama. Bila `docs/07` berubah, ubah `model.ts` lalu perbarui halaman — jangan hitung ulang
di komponen.

## Halaman

- **Ringkasan** — perbandingan skenario, grafik saldo 12 bulan, temuan otomatis, simulator what-if
- **Proyeksi kas** — tabel 12 bulan dan 13 minggu untuk kedua skenario
- **Register asumsi** — A01–A07 dengan definisi, bukti yang dicari, status, dan rumus inti
- **Tata kelola** — pemilik model, kontrol, pemeriksaan mutu, panduan interpretasi, log perubahan

## Deploy privat

`internal/cockpit/out/` adalah static export biasa, jadi bisa di-host di mana saja. Yang
wajib dipenuhi bila di-host:

1. **Jangan** di GitHub Pages repo yang sama — itu publik.
2. Pasang autentikasi di lapisan hosting (password dasar, SSO, atau jaringan privat).
   Metadata halaman sudah menyetel `noindex`, tetapi itu bukan kontrol akses.
3. Jangan menaruh kunci rahasia di cockpit. Seluruh berkas di `out/` dapat dibaca siapa pun
   yang menjangkaunya.

## Batas

Cockpit ini belum terhubung ke sumber data apa pun. Semua angka berasal dari konstanta di
`lib/model.ts`. Untuk memakai data nyata, ganti nilai `ASSUMPTIONS` dengan pembacaan dari
sumber berizin (bank, ERP, atau spreadsheet terkendali) — dan pertahankan kolom
`evidenceStatus` supaya status bukti tetap terlihat.
