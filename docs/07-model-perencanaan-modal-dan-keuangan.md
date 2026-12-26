# Model Perencanaan Modal dan Keuangan Induk
## Simulator, Buku Kerja, dan Tata Kelola Asumsi

**Versi:** 1.0 · 26 Desember 2026  
**Status:** alat perencanaan konseptual  
**Berkas utama:** [Model keuangan Excel](../public/templates/padi-capital-group-model-keuangan.xlsx) · [Template asumsi CSV](../public/templates/padi-capital-group-asumsi.csv)  
**Halaman interaktif:** `/perencanaan-modal`

> Model ini bukan proyeksi kinerja aktual, rekomendasi besaran modal, penawaran investasi, atau nasihat keuangan. Seluruh angka awal adalah contoh untuk menguji perhitungan.

---

## 1. Tujuan

Model membantu manajemen menjawab:

1. Berapa kas yang benar-benar tersedia setelah komitmen?
2. Berapa cadangan yang dibutuhkan untuk menutup biaya pada periode tekanan?
3. Kapan saldo proyeksi dapat menyentuh level kritis?
4. Bagaimana biaya, inflow, dan komitmen memengaruhi runway?
5. Keputusan apa yang dibutuhkan bila skenario dasar dan tekanan berbeda?

Model tidak menentukan apakah investasi layak secara otomatis. Kelayakan tetap memerlukan tesis, due diligence, valuasi, struktur transaksi, dan persetujuan.

---

## 2. Struktur Buku Kerja

| Sheet | Fungsi |
|---|---|
| Baca Saya | Petunjuk, legenda, batas penggunaan, dan alur kerja |
| Asumsi | Seluruh input dan perhitungan skenario dasar/tekanan |
| Proyeksi 12 Bulan | Inflow, biaya, komitmen, arus kas, dan saldo akhir bulanan |
| 13 Minggu Kas | Visibilitas likuiditas jangka pendek |
| Sumber & Penggunaan | Sumber kas yang benar-benar tersedia dibandingkan kebutuhan; totalnya bukan laba/rugi dan tidak langsung sama dengan posisi setelah cadangan |
| KPI | Metrik ringkas dan artinya |
| Checklist | Bukti dan status verifikasi asumsi |
| Log Perubahan | Versi, pembuat, perubahan, dan persetujuan |

### Legenda

- **Biru:** input yang dapat diubah.
- **Abu-abu:** formula; jangan ditimpa tanpa persetujuan pemilik model.
- **Merah:** saldo negatif atau pemeriksaan yang memerlukan perhatian.
- **Kuning:** asumsi yang belum memiliki bukti.

---

## 3. Alur Penggunaan

1. Salin buku kerja sebelum digunakan.
2. Tetapkan pemilik model, periode, mata uang, dan cakupan entitas.
3. Isi `Sumber & Penggunaan`; hanya sumber yang statusnya memadai yang dihitung sebagai kas tersedia.
4. Isi `Asumsi` berdasarkan bukti. Jangan mengubah faktor skenario untuk membuat hasil terlihat lebih baik.
5. Tinjau `13 Minggu Kas` untuk likuiditas jangka pendek.
6. Tinjau `Proyeksi 12 Bulan` dan `KPI` untuk arah jangka menengah.
7. Lengkapi `Checklist` dan `Log Perubahan`.
8. Simpan versi dengan tanggal, pemilik, dan status persetujuan.
9. Gunakan simulator website untuk eksplorasi cepat; gunakan buku kerja untuk dokumentasi dan perubahan terperinci.

---

## 4. Definisi Input

| Kode | Input | Definisi | Bukti yang dicari |
|---|---|---|---|
| A01 | Saldo awal | Kas dan setara kas yang tersedia pada awal periode | Rekening koran dan rekonsiliasi bank |
| A02 | Komitmen modal 12 bulan | Pengeluaran yang sudah atau akan dikomitmen | Kontrak, persetujuan, jadwal pembayaran |
| A03 | Biaya tetap per bulan | Biaya yang tetap dikendalikan dalam periode analisis | Anggaran, kontrak, glosarium biaya |
| A04 | Inflow operasional per bulan | Penerimaan kas operasional yang wajar | Arus kas historis atau pendukung pendapatan |
| A05 | Cadangan minimum | Jumlah bulan biaya yang ingin dilindungi | Kebijakan likuiditas dan analisis risiko |
| A06 | Faktor biaya skenario | Pengali biaya untuk skenario tekanan | Skenario, bukan angka optimis tanpa alasan |
| A07 | Faktor inflow skenario | Pengali inflow untuk skenario tekanan | Uji penurunan penjualan, penundaan, atau gagal bayar |

**Tidak termasuk secara default:** pendanaan yang belum pasti, dividen yang belum dinyatakan, pinjaman yang belum disetujui, atau manfaat sinergi yang belum terbukti.

---

## 5. Rumus Inti

### Disesuaikan berdasarkan skenario

```text
Biaya bulanan disesuaikan = Biaya bulanan × Faktor biaya
Inflow bulanan disesuaikan = Inflow bulanan × Faktor inflow
Komitmen bulanan = Komitmen 12 bulan ÷ 12
Net burn operasional = Biaya disesuaikan − Inflow disesuaikan
```

### Kas dan cadangan

```text
Kas setelah komitmen = Saldo awal − Komitmen 12 bulan
Cadangan minimum = Biaya bulanan disesuaikan × Jumlah bulan cadangan
Posisi setelah cadangan = Kas setelah komitmen − Cadangan minimum
```

### Runway

```text
Runway operasional = Saldo awal ÷ Net burn operasional
Runway termasuk komitmen = Saldo awal ÷ (Net burn operasional + Komitmen bulanan)
```

Jika penyebut nol atau negatif, runway tidak dihitung sebagai angka; model menampilkan bahwa kas tidak habis melalui burn tersebut. Runway adalah indikator aritmetika, bukan jaminan kelangsungan hidup.

### Proyeksi bulanan

```text
Arus kas bulan = Inflow disesuaikan − Biaya disesuaikan − Komitmen bulanan − Pengeluaran lain
Saldo akhir = Saldo awal bulan + Arus kas bulan
```

### Konversi mingguan

```text
Nilai mingguan = Nilai bulanan × 12 ÷ 52
```

Konversi ini hanya pendekatan. Pembayaran aktual harus dimasukkan pada minggu terjadinya bila tersedia.

---

## 6. Skenario

### Skenario dasar

- Menggunakan rencana yang didukung bukti.
- Tidak otomatis identik dengan target penjualan tertinggi.
- Mencantumkan komitmen yang sudah disetujui dan diperkirakan layak.

### Skenario tekanan

Contoh variabel yang dapat diuji:

- Biaya meningkat karena inflasi, keterlambatan, atau kebutuhan tambahan.
- Inflow turun karena penundaan pelanggan atau gagal bayar.
- Komitmen meningkat karena perubahan proyek.
- Pendanaan tertunda dan tidak dapat dianggap sebagai kas.

Faktor awal buku kerja—biaya 1,15 dan inflow 0,80—adalah contoh antarmuka, bukan standar industri. Setiap penggunaan harus menilai ulang berdasarkan risiko aktual.

### Skenario gabungan

Untuk analisis lanjutan, gunakan lebih dari satu perubahan secara bersamaan dan jelaskan korelasi antarvariabel. Jangan hanya mengubah satu faktor bila risiko sebenarnya muncul bersama.

---

## 7. Interpretasi Hasil

| Kondisi | Makna awal | Tindakan |
|---|---|---|
| Posisi setelah cadangan negatif | Komitmen dan cadangan melebihi saldo | Ukur ulang komitmen, tambah likuiditas, atau ubah jadwal |
| Saldo proyeksi negatif | Ada kebutuhan kas dalam periode | Identifikasi bulan, sumber, dan keputusan |
| Runway pendek | Ketahanan kas terbatas | Uji biaya, inflow, dan komitmen serta siapkan respons |
| Runway tidak terbatas secara aritmetika | Burn bukan faktor penghabis dalam model | Tetap uji komitmen, kontinjen, dan keadaan khusus |
| Sumber dijanjikan belum cair | Tidak layak dihitung sebagai kas tersedia | Pisahkan status dan tanggal kepastian |

Status “secara aritmetika memadai” hanya berarti model tidak menunjukkan kekurangan pada input tertentu. Itu bukan penilaian kelayakan atau kesehatan perusahaan secara keseluruhan.

---

## 8. Hubungan dengan Investasi

Sebelum komitmen investasi:

1. Masukkan kebutuhan kas dan komitmen lanjutan.
2. Uji keterlambatan penutupan dan penundaan dividen.
3. Periksa dampak pada cadangan induk.
4. Bandingkan dengan alternatif penggunaan modal.
5. Tetapkan kondisi dan otorisasi.
6. Perbarui model setelah keputusan dan setelah penutupan.

**Larangan:** menggunakan dividen anak usaha yang belum pasti untuk menutup kekurangan induk tanpa bukti dan persetujuan.

---

## 9. Tata Kelola Model

### Pemilik

- CFO: kebenaran keuangan, sumber dana, dan persetujuan.
- Treasurer: saldo, bank, dan prediksi kas.
- FP&A: skenario, asumsi, dan dokumentasi.
- CIO: komitmen dan kebutuhan kas portofolio.
- Risk: konsistensi tekanan dan eskalasi.
- Legal/Pajak: legalitas sumber, struktur, dan kewajiban.
- Steering/Direksi: keputusan berdasarkan hasil.

### Kontrol

- Input dan formula dipisahkan.
- Setiap perubahan material dicatat pada log.
- Sumber eksternal diberi tanggal dan dokumen.
- Versi disetujui tidak diedit langsung; buat versi baru.
- Model disimpan pada repositori terkendali sesuai sensitivitas.
- Pemeriksaan ulang dilakukan oleh pihak yang tidak memasukkan seluruh asumsi.

### Pemeriksaan kualitas

- [ ] Tidak ada rumus rusak atau referensi salah.
- [ ] Tidak ada angka positif/negatif yang tertukar.
- [ ] Cakupan entitas dan mata uang konsisten.
- [ ] Komitmen tidak dihitung dua kali.
- [ ] Pendanaan belum pasti tidak dihitung sebagai kas.
- [ ] Saldo proyeksi dapat ditelusuri.
- [ ] Skenario dan tanggal asumsi jelas.
- [ ] Keputusan dan pemilik tercatat.

---

## 10. Output untuk Rapat

1. Ringkasan satu halaman: saldo, komitmen, cadangan, dan posisi setelah cadangan.
2. Grafik saldo 12 bulan untuk dasar dan tekanan.
3. Tabel 13 minggu untuk kebutuhan kas jangka pendek.
4. Daftar asumsi paling sensitif dan buktinya.
5. Keputusan yang diminta serta alternatif.
6. Tindakan, pemilik, dan tanggal.
7. Perubahan terhadap versi sebelumnya.

---

## 11. Keterbatasan dan Pengembangan

Model awal belum mencakup secara otomatis:

- Konsolidasi dan eliminasi antar-entitas.
- Valuasi investasi dan pengembalian portofolio.
- Pajak, devisa, dan bunga yang kompleks.
- Musiman dan pembayaran proyek berbasis termin.
- Hutang, covenant, jaminan, dan kontinjen.
- Data aktual dan validasi auditor.

Pengembangan dilakukan setelah kebutuhan dan data tersedia. Kompleksitas tambahan harus meningkatkan kualitas keputusan, bukan hanya jumlah spreadsheet.
