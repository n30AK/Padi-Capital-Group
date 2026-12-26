# Enterprise Implementation Backlog
## MVP, Acceptance Criteria, dan Rilis Bertahap

**Versi:** 1.0 · 26 Desember 2026  
**Status:** backlog awal untuk diimpor ke alat pengelolaan produk  
**Tujuan:** menerjemahkan target architecture menjadi pekerjaan yang dapat diuji dan diterima  
**Dokumen terkait:** [Enterprise System Management](02-enterprise-system-management.md), [Paket Aksi 90 Hari](04-paket-aksi-90-hari.md)

---

## 1. Prinsip Backlog

- Setiap item mempunyai pemilik proses dan keputusan bisnis yang didukung.
- Acceptance criteria dibuat sebelum pengembangan.
- Kontrol keamanan, privasi, audit, dan pemulihan bukan item opsional.
- MVP membatasi cakupan, bukan mengurangi kontrol minimum.
- Produk tidak dinyatakan selesai hanya karena tersedia di produksi; adopsi dan manfaat ikut dinilai.
- Data contoh digunakan untuk pengembangan dan pengujian, bukan data produksi tanpa izin.

---

## 2. Rilis

### R0 · Fondasi (target 0–90 hari setelah proyek dimulai)

- E-01 Identitas dan akses minimum.
- E-02 Entity, organisasi, COA, dan metrik kritis.
- E-04 Dokumen, versi, dan persetujuan.
- E-05 Register risiko, kontrol, temuan, dan tindakan.
- E-08 Logging, monitoring, backup, dan uji pemulihan.
- Laporan manual terkendali bila integrasi belum siap.

### R1 · Laporan dan integrasi (fase berikutnya)

- E-03 Kalender penutupan, input entitas, konsolidasi, dan dasbor.
- Integrasi sumber kritis dan rekonsiliasi.
- Katalog data dan semantic metrics.
- Treasury dan EPM dasar bila nilai dan kesiapan data memadai.

### R2 · Optimasi

- Ramalan lanjutan dan skenario.
- Investment workflow dan manfaat portofolio.
- Otomasi kontrol.
- Analitik atau AI setelah asesmen data, izin, evaluasi, dan kontrol selesai.

**Catatan:** urutan dapat berubah berdasarkan hasil asesmen. Tidak ada tanggal produksi yang ditetapkan tanpa estimasi tim dan ketergantungan.

---

## 3. Epic dan Acceptance Level

| ID | Epic | Rilis | Pemilik awal | Acceptance level |
|---|---|---|---|---|
| E-01 | Identitas & akses | R0 | CIO/CISO + People | Akses sesuai peran, entitas, dan masa berlaku; perubahan dan akhir kerja memengaruhi akses tepat waktu |
| E-02 | Master data & metrik | R0 | Data Owner + CFO | Data kritis memiliki identitas, definisi, pemilik, kualitas, dan jejak perubahan |
| E-03 | Laporan & konsolidasi | R1 | CFO | Laporan dapat ditelusuri, cakupan jelas, dan penyesuaian terdokumentasi |
| E-04 | Dokumen & persetujuan | R0 | Legal / Corporate | Dokumen kritis memiliki versi, hak akses, otorisasi, dan riwayat |
| E-05 | GRC & tindakan | R0 | Risk / Compliance | Risiko dan temuan memiliki pemilik, kontrol, indikator, dan bukti penyelesaian |
| E-06 | Treasury & kas | R1 | Treasurer | Posisi dan ramalan dibedakan, direkonsiliasi, dan dapat ditelusuri |
| E-07 | EPM & portofolio | R1/R2 | FP&A / CIO | Skenario dan keputusan investasi konsisten dengan definisi dan sumber |
| E-08 | Integrasi & operasi | Lintas fase | Enterprise Architecture / IT Ops | Kegagalan terlihat, dapat dipulihkan, dan memiliki rekonsiliasi |

---

## 4. User Story dan Acceptance Criteria

Format menggunakan **Diberikan–Ketika–Maka** bila scenario-based testing lebih tepat.

### E-01.1 · Autentikasi terpusat

**Sebagai** pengguna internal, saya ingin masuk melalui identitas perusahaan agar pengalaman dan kontrol akses konsisten.

- Diberikan pengguna aktif dengan peran valid, ketika masuk, maka identitas terverifikasi dan hanya aplikasi yang diizinkan tersedia.
- Diberikan pengguna dengan risiko/level akses yang ditetapkan, ketika masuk, maka MFA diterapkan.
- Diberikan percobaan gagal berulang, ketika ambang terlampaui, maka mekanisme perlindungan dan alert berjalan.
- Semua peristiwa penting dicatat tanpa menyimpan rahasia dalam log.

### E-01.2 · Provisioning dan perubahan peran

**Sebagai** administrator akses, saya ingin peran mengikuti data organisasi yang disetujui agar akses tidak tumbuh tanpa terkendali.

- Perubahan organisasi yang disetujui memicu permintaan akses sesuai role mapping.
- Pindah peran meninjau akses lama; akses yang tidak lagi diperlukan dicabut.
- Akses lintas entitas memerlukan otorisasi tambahan.
- Konflik segregation of duties menghasilkan peringatan atau penolakan sesuai aturan.

### E-01.3 · Akhir kerja dan akses sementara

- Diberikan tanggal akhir kerja, ketika tanggal efektif tercapai, maka akses dicabut sesuai kebijakan dan kasus istimewa tercatat.
- Diberikan akses sementara, ketika masa berlaku habis, maka akses dinonaktifkan otomatis.
- Proses menghasilkan laporan akun orphan dan akses kedaluwarsa.

### E-02.1 · Master legal entity

- Setiap entitas memiliki ID unik, nama legal, status, mata uang, hierarki, dan periode berlaku.
- Perubahan nama atau hierarki dicatat dengan tanggal efektif dan pengguna.
- Laporan historis tetap menggunakan cakupan yang sesuai periode.
- Validasi mencegah ID ganda dan hierarki melingkar.

### E-02.2 · Kartu definisi metrik

**Sebagai** pembaca laporan, saya ingin memahami metrik sebelum menggunakannya.

- Metrik utama menampilkan formula, satuan, cakupan, sumber, kesegaran, pemilik, dan keterbatasan.
- Perubahan definisi menghasilkan versi dan komunikasi dampak.
- Dashboard menautkan metrik ke kartu definisi.
- Angka yang tertunda atau tidak lengkap diberi status jelas.

### E-02.3 · Kualitas data

- Aturan kualitas dijalankan sesuai jadwal.
- Kegagalan membuat isu dengan severity, pemilik, dan dampak.
- Dashboard menunjukkan status kualitas untuk data kritis.
- Perbaikan tidak hanya mengubah hasil akhir tanpa koreksi sumber, kecuali melalui proses koreksi terkendali.

### E-03.1 · Kalender penutupan

- Setiap tugas memiliki entitas, proses, pemilik, tenggat, ketergantungan, dan status.
- Pengguna dapat melihat penyebab keterlambatan.
- Penutupan tidak dinyatakan selesai bila tugas kritis belum diterima.
- Riwayat menunjukkan waktu, pengguna, dan perubahan status.

### E-03.2 · Konsolidasi dan jejak

- Pengguna berwenang dapat menelusuri angka konsolidasi ke entitas dan penyesuaian.
- Eliminasi memiliki aturan, pendukung, dan pemilik.
- Mata uang dan perubahan hierarki memengaruhi laporan sesuai periode.
- Rekonsiliasi selisih tersedia dan tidak disembunyikan dalam penyesuaian umum.

### E-04.1 · Dokumen dan persetujuan

- Dokumen memiliki klasifikasi, pemilik, versi, status, dan hak akses.
- Persetujuan mengikuti matriks yang berlaku.
- Perubahan setelah persetujuan menghasilkan versi baru atau persetujuan ulang sesuai aturan.
- Riwayat menampilkan siapa, kapan, tindakan, dan komentar tanpa membuka data berlebih.

### E-04.2 · Kewajiban dan tenggat

- Pengguna dapat mencatat kewajiban kontrak, pemilik, bukti, dan tenggat.
- Peringatan dikirim sebelum tenggat berdasarkan konfigurasi.
- Bukti pemenuhan dan pengecualian dapat ditelaah.
- Dokumen kedaluwarsa tidak otomatis dihapus bila masih dalam retensi.

### E-05.1 · Register risiko

- Risiko terhubung dengan entitas, proses, pemilik, kontrol, dan indikator.
- Penilaian inherent dan residual mengikuti panduan.
- Perubahan residual memerlukan alasan dan bukti.
- Laporan menampilkan risiko di atas selera dan waktu eskalasi.

### E-05.2 · Insiden dan temuan

- Pengguna dapat membuat laporan dengan klasifikasi dan tingkat keparahan.
- Akses laporan sensitif dibatasi dan dicatat.
- Setiap tindakan memiliki pemilik, tenggat, bukti, dan verifikasi.
- Penutupan oleh auditor/pemilik sesuai kewenangan; tindakan dapat dibuka kembali bila tidak efektif.

### E-06.1 · Posisi dan ramalan kas

- Posisi bank aktual dan ramalan ditampilkan terpisah.
- Waktu data dan sumber terlihat.
- Rekonsiliasi menunjukkan selisih dan pemilik.
- Perubahan asumsi menghasilkan versi ramalan dan perbandingan.

### E-07.1 · Gerbang investasi

- Opportunity memiliki tahap, dokumen, kondisi, dan keputusan.
- Dokumen yang belum lengkap menghasilkan peringatan, bukan persetujuan otomatis.
- Konflik kepentingan dicatat dan memengaruhi peserta keputusan.
- Rencana 100 hari terhubung dengan pemilik dan manfaat.

### E-08.1 · Monitoring integrasi

- Setiap integrasi memiliki status, frekuensi, volume, error, dan pemilik.
- Kegagalan menghasilkan alert dan tiket.
- Retry tidak menyebabkan transaksi ganda.
- Rekonsiliasi jumlah record/nilai tersedia untuk aliran kritis.

---

## 5. Non-Functional Requirements

| Area | Requirement awal | Cara verifikasi |
|---|---|---|
| Keamanan | MFA untuk kategori akses yang ditetapkan, enkripsi, RBAC/ABAC, PAM | Uji peran, konfigurasi, dan asesmen keamanan |
| Privasi | Minimasi data, tujuan, retensi, akses, dan ekspor terkendali | Data mapping dan uji prosedur |
| Audit | Jejak peristiwa penting, waktu konsisten, akses log terbatas | Skenario dan pemeriksaan log |
| Ketersediaan | SLO per layanan dan rencana pemeliharaan | Monitoring dan laporan layanan |
| RTO/RPO | Ditentukan berdasarkan kritikalitas | Uji pemulihan terdokumentasi |
| Performa | Target halaman, proses, dan beban disepakati | Performance test pada data mewakili |
| Aksesibilitas | WCAG 2.2 AA untuk antarmaka pengguna | Uji papan ketik, pembaca layar, kontras |
| Portabilitas | Ekspor data dan metadata | Uji ekspor sebelum kontrak/rilis |
| Observability | Log, metrik, alert, dan business transaction | Simulasi kegagalan |
| Dukungan | Panduan, pelatihan, tiket, dan eskalasi | Uji oleh pengguna dan service desk |

Angka performa, RTO/RPO, dan SLO ditetapkan setelah analisis dampak dan kemampuan sistem; dokumen ini tidak mengarang target teknis.

---

## 6. Test Matrix Minimum

| Test | Skenario | Bukti lulus |
|---|---|---|
| Akses positif | Peran/entitas sesuai | Hanya data dan fungsi yang diizinkan tersedia |
| Akses negatif | Peran salah, entitas berbeda, akses kedaluwarsa | Akses ditolak dan dicatat |
| SoD | Pembuat sekaligus penyetuju pembayaran | Diblokir atau memerlukan pengecualian resmi |
| Validasi | Data wajib kosong, format salah, duplikat | Pesan jelas dan data tidak diproses |
| Integrasi | Timeout, retry, duplikat, file rusak | Tidak ada transaksi ganda; alert dan rekonsiliasi berjalan |
| Migrasi | Volume, karakter khusus, sejarah, null | Rekonsiliasi dan pemeriksaan pengguna lulus |
| Keamanan | Autentikasi, sesi, hak akses, konfigurasi | Tidak ada temuan material terbuka sesuai kriteria |
| Pemulihan | Backup corrupt sebagian dan pemulihan layanan | Data dan layanan pulih sesuai RTO/RPO |
| Aksesibilitas | Keyboard, fokus, label, pembaca layar | Alur kritis dapat diselesaikan |
| Operasi | Pengguna membuat tiket dan eskalasi | Panduan dan dukungan dapat digunakan |

---

## 7. Migrasi dan Cutover

### Sebelum migrasi

- Profil sumber dan aturan pembersihan.
- Pemetaan field, entitas, mata uang, dan periode.
- Data contoh disamarkan bila perlu.
- Rehearsal dengan volume mewakili.
- Kriteria rollback dan pemilik keputusan.

### Selama cutover

- Status sistem dan komunikasi kepada pengguna.
- Checkpoint dan rekonsiliasi.
- Pencatatan error, keputusan, dan waktu.
- Pembekuan perubahan sumber bila diperlukan.

### Setelah cutover

- Rekonsiliasi jumlah record dan nilai.
- Pemeriksaan pengguna pada proses kritikal.
- Hypercare dan daftar isu prioritas.
- Keputusan lanjut/rollback berdasarkan kriteria.
- Arsip bukti dan pelajaran.

---

## 8. Definition of Ready

Item siap dikerjakan bila:

- [ ] Nilai dan pengguna jelas.
- [ ] Pemilik proses dan produk tersedia.
- [ ] Acceptance criteria dapat diuji.
- [ ] Data, klasifikasi, dan sumber diketahui.
- [ ] Ketergantungan dan risiko tercatat.
- [ ] Kebutuhan keamanan, privasi, audit, dan aksesibilitas diperiksa.
- [ ] Estimasi dan strategi uji tersedia.

## Definition of Done

Item selesai bila:

- [ ] Acceptance criteria lulus dengan bukti.
- [ ] Kode/konfigurasi ditinjau dan kontrol keamanan diterapkan.
- [ ] Migrasi dan rekonsiliasi selesai bila relevan.
- [ ] Dokumentasi operasi, dukungan, dan pemulihan tersedia.
- [ ] Pengguna dilatih dan feedback ditindaklanjuti.
- [ ] Monitoring dan alert aktif.
- [ ] Tidak ada isu material yang disembunyikan.
- [ ] Manfaat dan adopsi memiliki rencana pengukuran.

---

## 9. Template Item Backlog

| Field | Isian |
|---|---|
| ID dan judul | |
| Epic/release | |
| Pengguna dan kebutuhan | |
| Nilai/indikator | |
| Acceptance criteria | |
| Data dan klasifikasi | |
| Kontrol/risiko | |
| Ketergantungan | |
| Pemilik | |
| Estimasi | |
| Strategi uji | |
| Rollback | |
| Bukti penyelesaian | |

---

## 10. Metrik Produk dan Operasi

- Persentase item dengan acceptance criteria teruji.
- Waktu siklus dan penyebab antrean.
- Cacat produksi dan kembalinya insiden.
- Adopsi aktif pada proses target.
- Jumlah proses kritis yang masih manual.
- Kualitas dan kesegaran data.
- Akses tidak sah, akun orphan, dan waktu pencabutan.
- Rekonsiliasi yang selesai dan selisih terbuka.
- Keberhasilan uji pemulihan.
- Kepuasan pengguna dan waktu penyelesaian tiket.
- Manfaat terverifikasi terhadap total biaya.

Metrik digunakan untuk pembelajaran, bukan untuk mengejar jumlah tiket atau rilis tanpa nilai.

---

## 11. Backlog Dokumen Pendukung

- Requirements traceability matrix.
- Role and entitlement matrix.
- Data dictionary dan metric catalog.
- Interface control documents.
- Threat model dan privacy assessment.
- Migration runbook dan reconciliation report.
- Test evidence dan defect log.
- Training material dan service handbook.
- Vendor SLA, exit plan, dan kontrak keamanan.

Seluruh dokumen disimpan pada repositori terkendali sesuai klasifikasinya. Backlog yang memuat informasi target, kredensial, atau data pribadi tidak dipublikasikan.
