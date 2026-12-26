# Enterprise System Management
## Arsitektur, Tata Kelola Data, Keamanan, dan Implementasi

**Organisasi:** Padi Capital Group  
**Versi:** 1.0 · 26 Desember 2026  
**Status:** target architecture dan cetakan implementasi  
**Lapisan:** strategi, proses, aplikasi, data, integrasi, identitas, keamanan, dan operasi  
**Pelaksanaan:** [Enterprise Implementation Backlog](06-enterprise-implementation-backlog.md) · [Paket Aksi 90 Hari](04-paket-aksi-90-hari.md)

---

## 1. Tujuan dan Prinsip

Enterprise system dikelola sebagai **sistem operasi perusahaan**, bukan proyek TI terpisah. Tujuannya:

1. Menyediakan satu versi kinerja yang konsisten dan dapat ditelusuri.
2. Mempercepat proses keuangan, investasi, risiko, dan layanan bersama.
3. Menjaga otonomi unit usaha dalam batas kewenangan yang jelas.
4. Mengurangi ketergantungan pada spreadsheet dan integrasi tidak terkendali.
5. Menyiapkan kapabilitas untuk jumlah entitas, mata uang, dan yurisdiksi yang lebih banyak.
6. Menerapkan keamanan, privasi, audit, dan pemulihan sejak awal.

### Prinsip

| Prinsip | Implikasi |
|---|---|
| Proses sebelum aplikasi | Spesifikasi produk mengikuti target operating model, bukan kebiasaan vendor |
| Standar minimum, variasi terkendali | Proses kritis seragam; perbedaan sektor didokumentasikan |
| Data sebagai aset | Setiap data kritis mempunyai pemilik bisnis dan kualitas terukur |
| API-first dan event terkelola | Tidak ada sambungan point-to-point tersembunyi tanpa kontrak dan monitoring |
| Identity-centric | Identitas dan hak akses menjadi pusat kontrol lintas aplikasi |
| Security by design | Ancaman, privasi, dan pemulihan dinilai sejak desain |
| Cloud-agnostic bila bernilai | Keputusan hosting berbasis kebutuhan, bukan label teknologi |
| Modular dan reversible | Hindari ketergantungan yang tidak perlu; rencana ekspor dan migrasi tersedia |
| Adopsi adalah hasil | Pelatihan, perubahan proses, dan penggunaan diukur bersama sistem |
| Bukti sebelum AI | AI hanya digunakan bila data, izin, evaluasi, dan kontrol memadai |

---

## 2. Target Operating Model

### 2.1 Struktur tata kelola

- **Executive Steering Committee:** prioritas, anggaran, risiko, dan keputusan lintas fungsi.
- **Enterprise Architecture Board:** prinsip arsitektur, standar, pengecualian, dan konvergensi.
- **Data Governance Council:** definisi metrik, pemilik data, kualitas, akses, dan retensi.
- **Change Advisory Board:** rilis, risiko perubahan, jadwal, dan kesiapan produksi.
- **Security & Privacy Forum:** ancaman, insiden, pemrosesan data, vendor, dan kontrol.
- **Business Process Owners:** desain proses, SOP, kontrol, dan manfaat bisnis.
- **Product Teams:** backlog, delivery, penggunaan, dan peningkatan berkelanjutan.

### 2.2 Model pusat dan unit usaha

Induk menetapkan identitas, standar data, proses keuangan/konsolidasi, treasury, GRC, integrasi, keamanan, dan pelaporan Grup. Unit usaha menentukan konfigurasi operasional yang berkaitan dengan pelanggan, produk, regulasi sektoral, dan keunggulan kompetitif dalam bingkai Grup.

---

## 3. Arsitektur Target

```mermaid
flowchart TB
    subgraph X[Experience Layer]
      X1[Executive cockpit]
      X2[Employee & manager portal]
      X3[Partner / supplier portal]
      X4[Workflow & notifications]
    end

    subgraph B[Business Applications]
      B1[ERP & consolidation]
      B2[EPM & portfolio performance]
      B3[Treasury & cash]
      B4[HRIS / HCM]
      B5[GRC & internal control]
      B6[CRM & procurement]
      B7[Legal, DMS & corporate]
    end

    subgraph I[Integration Layer]
      I1[API gateway]
      I2[Event / message broker]
      I3[Integration monitoring]
      I4[File / batch control]
    end

    subgraph D[Data & Decision Layer]
      D1[Operational data store bila perlu]
      D2[Enterprise data platform]
      D3[Master & reference data]
      D4[Catalog, lineage & quality]
      D5[BI, planning & scenario]
    end

    subgraph F[Foundation & Trust]
      F1[IAM, MFA, RBAC / ABAC]
      F2[PAM & segregation of duties]
      F3[Cloud / network / endpoint]
      F4[SIEM, vulnerability & audit]
      F5[Backup, DR & observability]
    end

    X --> B
    B <--> I
    I <--> D
    F -. kontrol pada semua lapisan .-> X
    F -. kontrol pada semua lapisan .-> B
    F -. kontrol pada semua lapisan .-> I
    F -. kontrol pada semua lapisan .-> D
```

Diagram bukan spesifikasi produk. Operasional data store hanya digunakan bila kebutuhan latency dan konsistensi menuntut.

---

## 4. Peta Aplikasi

| Domain | Kapabilitas minimum | Integrasi kritis | Pemilik bisnis |
|---|---|---|---|
| ERP | General ledger, AP/AR, aset, persediaan bila relevan, konsolidasi | Bank, pajak, procurement, EPM | CFO |
| EPM | Anggaran, ramalan, skenario, model portofolio, KPI | ERP, treasury, HRIS | FP&A |
| Treasury | Posisi kas, bank, pembayaran terkendali, utang, devisa | ERP, bank, EPM | Treasurer |
| GRC | Risiko, kontrol, kebijakan, temuan, insiden, tindakan | ERP, IAM, SIEM, audit | CRO/Compliance |
| HRIS | Organisasi, karyawan, absensi bila perlu, kinerja, talenta | IAM, ERP, LMS | CHRO |
| CRM | Pelanggan/mitra, pipeline, layanan, analitik | Data platform, ERP | Unit usaha/Commercial |
| Procurement | Vendor, pengadaan, kontrak, penerimaan, pembayaran terkait | ERP, treasury, GRC | Procurement/CFO |
| DMS/Legal | Kontrak, kewajiban, dokumen korporat, persetujuan, retensi | EPM, GRC, IAM | General Counsel |
| Data/BI | Katalog, kualitas, master data, semantic model, dashboard | Semua sumber kritis | CDO/CFO |
| Integration | API, event, monitoring, retry, reconciliasi | Semua aplikasi | Enterprise Architecture |
| IAM | SSO, MFA, provisioning, akses sementara, recertification | HRIS dan seluruh aplikasi | CIO/CISO |
| ITSM | Insiden, masalah, perubahan, aset, layanan | Monitoring dan vendor | IT Operations |

### Aturan pengadaan

- Pilih **SaaS standar** bila proses sesuai dan portabilitas data memadai.
- Gunakan konfigurasi sebelum kustomisasi berat.
- Kustomisasi hanya bila mencerminkan keunggulan bisnis atau kewajiban yang tidak dapat dipenuhi cara lain.
- Setiap kontrak memuat kepemilikan data, lokasi dan perpindahan data, kelas akses, retensi, audit, subprocessor, SLA, dukungan, eskalasi, harga berulang, ekspor, serta proses berakhirnya kontrak.
- Produk harus dapat diekspor dalam format yang dapat digunakan sebelum kontrak ditandatangani.

---

## 5. Arsitektur Proses Kritis

### 5.1 Keuangan dan konsolidasi

- Satu struktur entitas, mata uang, kalender, dan hirarki pelaporan.
- Chart of accounts Grup dengan ruang akun lokal yang terkendali.
- Entity ID, vendor ID, akun bank, dan mapping pajak menjadi master data.
- Penutupan mempunyai kalender, daftar tugas, pemilik, status, dan pengendalian bunga.
- Jurnal manual memerlukan alasan, pendukung, dan persetujuan sesuai risiko.
- Eliminasi dan penyesuaian konsolidasi terdokumentasi serta dapat ditelusuri ke entitas.
- Penyusuaian pasca-publikasi dicatat dan dikendalikan.

### 5.2 Treasury dan pembayaran

- Posisi bank dikumpulkan aman dan direkonsiliasi.
- Pembuatan dan persetujuan pembayaran merupakan tugas terpisah.
- Perubahan rekening rekanan memerlukan verifikasi independen.
- Pratinjau dan ramalan kas memakai data tertunda yang dinyatakan dengan jelas.
- Hak akses bank dan token tidak disimpan dalam spreadsheet atau pesan.
- Pembayaran di luar aliran normal mempunyai prosedur darurat dan review berikutnya.

### 5.3 Investasi dan kinerja portofolio

- Setiap kesempatan mempunyai ID, tahap, pemilik, dokumen, keputusan, dan status.
- Dokumen gerbang investasi terhubung dengan model keuangan dan komite.
- Rencana 100 hari dan value creation plan mempunyai inisiatif, target, dan bukti manfaat.
- KPI portofolio menggunakan definisi konsisten dan catatan cakupan.
- Keputusan lanjut, ubah, tunda, atau keluar dicatat dengan alasan.

### 5.4 Risiko, kepatuhan, dan kontrol

- Risiko terhubung dengan entitas, proses, pemilik, kontrol, insiden, dan tindakan.
- Insiden mempunyai tingkat keparahan, eskalasi, investigasi, dan tindakan korektif.
- Kontrol kunci diuji berdasarkan risiko; hasil dan pengecualian tercatat.
- Kebijakan mempunyai versi, penerbit, berlaku, sosialisasi, dan peninjauan.
- Laporan manajemen membedakan risiko inherent, kontrol, dan risiko residual.

### 5.5 SDM dan organisasi

- Organisasi dan posisi menjadi sumber untuk peran dan akses, bukan diulang di setiap aplikasi.
- Perubahan karyawan memicu provisioning/deprovisioning sesuai kategori.
- Data pribadi dibatasi pada yang diperlukan dan hak aksesnya.
- Penilaian kinerja tidak menggunakan metrik data tanpa memeriksa kualitas dan cakupannya.

---

## 6. Integrasi

### 6.1 Standar

- API mempunyai kontrak, versi, autentikasi, otorisasi, timeout, retry, idempotensi, dan dokumentasi.
- Event mempunyai nama, skema, makna bisnis, urutan bila diperlukan, dan kebijakan replay.
- Batch tetap diizinkan bila rasional; wajib mempunyai checksum/reconciliation dan notifikasi kegagalan.
- Setiap integrasi mempunyai pemilik, data yang mengalir, klasifikasi, frekuensi, RTO/RPO, dan biaya.
- Payload tidak memuat rahasia atau data berlebih.
- Error tidak boleh “hilang” dalam log tanpa tiket atau alert.

### 6.2 Pola

| Kebutuhan | Pola awal |
|---|---|
| Sinkronisasi data induk | API terjadwal/event-driven sesuai volume dan kebutuhan |
| Pembayaran dan bank | Kanal resmi bank, kontrol khusus, dan verifikasi |
| Data analitik | CDC/incremental extract bila memungkinkan, bukan laporan manual |
| Proses lintas aplikasi | Workflow/orchestration dengan status yang terlihat |
| File eksternal | Managed file transfer atau jalur aman setara dengan validasi |

### 6.3 Reconciliation

Setiap aliran kritis membandingkan jumlah record dan nilai kontrol antara sumber dan tujuan. Selisih dicatat, diberi pemilik, dan diselesaikan sesuai tingkat kritikalitas.

---

## 7. Tata Kelola Data

### 7.1 Peran

- **Data Owner:** manajer bisnis yang bertanggung jawab atas penggunaan dan kualitas data domain.
- **Data Steward:** menjaga definisi, aturan, isu, dan akses data sehari-hari.
- **Data Custodian:** tim yang menjalankan platforma dan kontrol teknis.
- **Data Consumer:** menggunakan data sesuai tujuan, klasifikasi, dan pedoman.
- **Metric Owner:** menyetujui arti, formula, cakupan, dan perubahan metrik.

### 7.2 Domain awal

- Legal entity dan hierarki konsolidasi.
- Organisasi, karyawan, dan peran.
- Akun COA, cost center, profit center, dan mata uang.
- Vendor, pelanggan, bank, rekanan, dan produk bila relevan.
- Proyek, investasi, risiko, kebijakan, kontrol, dan dokumen.
- Definisi KPI: laba, arus kas, utang, penjualan, biaya, dan metrik portofolio.

### 7.3 Siklus kualitas

1. Tetapkan aturan kualitas per data kritis.
2. Ukur kelengkapan, keunikan, kevalidan, konsistensi, ketepatan waktu, dan ketepatan.
3. Kirim isu ke steward dan catat akar masalah.
4. Perbaiki sumber, bukan hanya hasil dashboard.
5. Laporkan tren kualitas dan dampaknya.
6. Tinjau kembali aturan saat proses berubah.

### 7.4 Klasifikasi dan akses

Klasifikasi minimum: publik, internal, rahasia, dan sangat rahasia. Akses ditentukan oleh peran, entitas, tujuan, dan sensitivitas. Data pribadi dan rahasia dagang memerlukan pembatasan tambahan. Ekspor, akses massal, dan penggunaan untuk analitik diawasi.

### 7.5 Semantic layer dan metrik

Setiap metrik kritis memiliki kartu definisi:

- Nama dan tujuan keputusan.
- Formula, satuan, mata uang, periode, dan granularitas.
- Cakupan entitas dan pengecualian.
- Sistem sumber dan kesegaran.
- Pemilik, steward, dan pengguna.
- Riwayat perubahan dan versi.
- Kualitas data serta keterbatasan penggunaan.

### 7.6 AI dan analitik lanjutan

Sebelum penggunaan:

- Tetapkan tujuan dan tolok ukur manfaat.
- Pastikan hak penggunaan data dan tujuan pemrosesan.
- Pisahkan data antara pelanggan/vendor sesuai kontrak.
- Evaluasi akurasi, bias, kebocoran data, dan skenario kegagalan.
- Gunakan output sebagai rekomendasi, bukan otomatisasi keputusan berisiko tinggi tanpa kontrol.
- Catat model/versi, sumber, prompt bila relevan, pengguna, dan tindakan.
- Sediakan jalur manusia, pembatalan, serta penonaktifan.

---

## 8. Identitas, Keamanan, dan Akses

### 8.1 IAM

- Sumber identitas pekerja terhubung ke HRIS.
- SSO dan MFA untuk aplikasi yang mendukung, dengan MFA diperkuat untuk akses istimewa.
- RBAC sebagai dasar; ABAC untuk kebutuhan entitas, wilayah, atau sensitivitas.
- Akses berdasarkan least privilege dan need-to-know.
- Akses sementara mempunyai kedaluwarsa otomatis.
- Deprovisioning dipantau dari proses akhir kerja.
- Recertification berkala untuk peran dan data kritis.
- Akun layanan memiliki pemilik, rotasi kunci, dan audit.

### 8.2 Privileged Access Management

- Akun admin dipisahkan dari akun kerja harian.
- Akses istimewa diberikan sementara dan dicatat.
- Perubahan konfigurasi kritis memerlukan persetujuan.
- Kunci dan secret disimpan pada pengelola rahasia, bukan kode atau dokumen.
- Session recording diterapkan untuk sistem yang layak dan sesuai kebijakan.

### 8.3 Kontrol infrastruktur dan aplikasi

- Segmentasi jaringan dan kebijakan akses berdasarkan kebutuhan.
- Enkripsi data saat disimpan dan saat ditransmisikan dengan pengelolaan kunci.
- Vulnerability management, patch prioritas, dan secure configuration.
- Secure SDLC: threat modeling, code review, dependency scanning, secret scanning, dan uji sebelum rilis.
- Logging terpusat dengan waktu sinkron dan perlindungan log.
- Monitoring anomali, akses massal, dan perubahan konfigurasi.
- Endpoint, email, dan identitas dilindungi karena merupakan jalur serangan umum.

### 8.4 Vendor dan pihak ketiga

- Klasifikasikan vendor berdasarkan data dan kritikalitas.
- Lakukan asesmen keamanan, privasi, keberlanjutan, lokasi data, subprocessor, dan insiden.
- Batasi akses vendor dan pantau aktivitasnya.
- Uji kemampuan vendor memulihkan layanan sesuai komitmen.
- Miliki rencana perpindahan data dan berhenti layanan.

### 8.5 Respons insiden

1. Identifikasi dan tetapkan tingkat keparahan.
2. Isolasi tanpa memusnahkan bukti.
3. Bentuk tim teknis, hukum, komunikasi, dan bisnis sesuai kebutuhan.
4. Lindungi integritas bukti dan catat waktu/tindakan.
5. Pulihkan layanan dari sumber yang dipercaya.
6. Lakukan notifikasi berdasarkan kewajiban yang berlaku.
7. Lakukan evaluasi pasca-insiden dan tindakan korektif terukur.

Latihan insiden dan komunikasi krisis dilakukan secara berkala, bukan hanya prosedur diniyatkan tersedia.

---

## 9. Privasi dan Kepatuhan

Implementasi harus memetakan kewajiban yurisdiksi, termasuk ketentuan perlindungan data pribadi Indonesia yang berlaku, serta regulasi sektoral dan ketentuan pelaporan yang relevan. Penasihat hukum memvalidasi cakupan final.

Kontrol minimum:

- Daftar pemrosesan dan tujuan.
- Dasar pemrosesan dan pemberitahuan yang sesuai.
- Minimasi data dan pembatasan akses.
- Masa retensi dan penghapusan.
- Prosedur hak subjek data bila diwajibkan.
- Asesmen untuk pemrosesan berisiko tinggi.
- Kontrak pemrosis pihak ketiga.
- Pengelolaan transfer data lintas batas bila terjadi.
- Prosedur notifikasi insiden sesuai kewajiban.
- Kebijakan cookie dan dasbor persetujuan bila diperlukan oleh teknologi pelacakan.

---

## 10. Ketahanan dan Operasi

### 10.1 Klasifikasi layanan

| Kelas | Contoh | Pendekatan awal |
|---|---|---|
| Kritis | Identitas, treasury/pembayaran, keuangan inti, keamanan | RTO/RPO ketat, monitoring 24/7 bila diperlukan, DR teruji |
| Penting | HRIS, procurement, data platform | RTO/RPO ditetapkan berdasarkan dampak bisnis |
| Pendukung | Portal umum dan kolaborasi non-kritis | RTO/RPO lebih fleksibel |

Angka RTO/RPO tidak ditetapkan generik; ditentukan dari analisis dampak bisnis, biaya, dan kemampuan vendor.

### 10.2 Operasi

- Service catalog dan pemilik layanan.
- Monitoring ketersediaan, performa, kapasitas, integrasi, dan keamanan.
- Tiket insiden, masalah, perubahan, dan permintaan.
- Problem management untuk insiden berulang.
- Backup terpisah dan uji pemulihan.
- Observability mencakup log, metrik, trace bila relevan, dan business transaction.
- Laporan layanan mencakup pengalaman pengguna, bukan hanya server hidup/mati.

### 10.3 Manajemen perubahan

- Standar, normal, dan darurat dikelola berbeda.
- Rilis besar mempunyai rencana rollback, komunikasi, dan kesiapan pengguna.
- Perubahan skema data diperiksa terhadap laporan dan integrasi.
- Fitur baru tidak langsung dianggap berhasil hanya karena berproduksi.

---

## 11. Roadmap Implementasi

### Tahap 0 — Selaraskan (0–3 bulan)

**Kegiatan:** inventarisasi proses/sistem, maturity assessment, peta aplikasi, identifikasi risiko, target operating model, arsitektur referensi, kriteria produk, dan business case.

**Penerimaan:**

- Daftar proses kritis dan pemiliknya disetujui.
- Aplikasi dan data kritis teridentifikasi.
- Keputusan build/buy/retain/retire awal tersedia.
- Backlog mempunyai urutan nilai, risiko, ketergantungan, dan biaya.

### Tahap 1 — Fondasi minimum (4–9 bulan)

**Keluaran:** IAM/SSO/MFA, standar entity/COA/master data, konsolidasi keuangan, DMS dan workflow, GRC dasar, kalender penutupan, dashboard awal, dan kontrol backup.

**Penerimaan contoh:**

- Pengguna uji hanya dapat melihat entitas sesuai peran.
- Akses akhir kerja dicabut melalui skenario terukur.
- Laporan konsolidasi dapat ditelusuri ke sumber.
- Temuan GRC mempunyai pemilik dan tanggal.
- Pemulihan contoh data berhasil dan terdokumentasi.

### Tahap 2 — Integrasikan inti (10–18 bulan)

**Keluaran:** ERP/HCM bertahap, EPM, treasury, procurement, integrasi bank, katalog data, semantic metrics, dan observability.

**Penerimaan:**

- Proses uji lintas entitas berhasil termasuk pengecualian.
- Reconciliation berjalan dan selisih terkelola.
- Metrik utama memiliki definisi dan pemilik.
- Fitur kritis mempunyai prosedur operasi dan pemulihan.

### Tahap 3 — Optimalkan (18 bulan+)

**Keluaran:** ramalan kas lanjutan, analisis skenario portofolio, otomasi kontrol, analitik berizin, dan perluasan internasional.

**Penerimaan:** manfaat diukur terhadap baseline; inisiatif tanpa adopsi atau manfaat dihentikan.

---

## 12. RACI Tingkat Tinggi

R = Responsible, A = Accountable, C = Consulted, I = Informed.

| Aktivitas | Direksi | CIO/CTO | CISO | CDO/Data Owner | CFO/Business Owner | Audit |
|---|---|---|---|---|---|---|
| Strategi dan anggaran | A | R | C | C | C | I |
| Arsitektur aplikasi | I | A/R | C | C | C | I |
| Definisi metrik | I | C | C | A/R | C | I |
| Kualitas sumber data | I | C | I | C | A/R | I |
| Kebijakan keamanan | I | A/R | R | C | C | I |
| Akses produksi | I | A/R | C | C | C | I |
| Uji efektivitas kontrol | I | C | C | C | R | A/R |
| Insiden siber | I | A/R | R | C | C | I |
| Keputusan investasi TI | A | R | C | C | R | I |
| Audit independen | A/I | C | C | C | C | R |

RACI final disesuaikan dengan struktur organisasi. Fungsi audit tetap independen terhadap pekerjaan yang diaudit.

---

## 13. Model Penilaian Vendor

| Kriteria | Bobot awal | Bukti yang diminta |
|---|---:|---|
| Kesesuaian proses dan regulasi | 25% | Scripted demo, traceability matrix |
| Keamanan, privasi, dan audit | 20% | Laporan asesmen, arsitektur kontrol, kontrak |
| Integrasi dan portabilitas data | 15% | Dokumentasi API, ekspor penuh, skema |
| Ketahanan dan operasi | 10% | SLA, DR test, status history, RCA |
| Total biaya kepemilikan | 10% | Lisensi, implementasi, integrasi, migrasi, keluar |
| Adopsi dan pelayanan | 10% | Referensi, UX, dukungan, pelatihan |
| Kesehatan vendor dan roadmap | 5% | Keuangan, tim, roadmap, komitmen |
| Fleksibilitas keluar | 5% | Kontrak, ekspor, data deletion, assistance |

Bobot adalah contoh awal. Produk dengan temuan keamanan material tidak boleh lolos hanya karena skor fitur tinggi.

---

## 14. Backlog Pengguna Awal

1. Sebagai anggota direksi, saya ingin melihat arus kas, risiko material, dan proyek modal dalam satu halaman dengan cakupan dan waktu data yang jelas.
2. Sebagai CFO, saya ingin menelusuri laba konsolidasi sampai jurnal entitas tanpa menggabungkan file manual.
3. Sebagai treasurer, saya ingin melihat posisi dan ramalan kas serta peringatan kewajiban.
4. Sebagai investment director, saya ingin melihat status gerbang investasi dan kondisi persetujuan.
5. Sebagai risk owner, saya ingin memperbarui risiko, kontrol, dan tindakan dengan bukti.
6. Sebagai HR, saya ingin memastikan perubahan organisasi memengaruhi akses secara terkendali.
7. Sebagai auditor, saya ingin mengakses jejak persetujuan sesuai wewenang tanpa mengubah data.
8. Sebagai pengguna, saya ingin mengetahui definisi, sumber, dan kesegaran setiap metrik sebelum menggunakannya.

---

## 15. Indikator Keberhasilan

- Waktu tutup dan konsolidasi terhadap baseline.
- Persentase jurnal manual dan penyesuaian pasca-laporan.
- Rekonsiliasi bank dan integrasi yang selesai tepat waktu.
- Jumlah metrik kritis dengan definisi, pemilik, dan kualitas terpantau.
- Penggunaan aktif dan penyelesaian proses dalam sistem.
- Akses tidak sah, akun orphan, dan waktu pencabutan akses.
- Insiden, ulasan vendor, dan waktu respons.
- Keberhasilan uji pemulihan.
- Manfaat terverifikasi setiap inisiatif terhadap total biaya.
- Kepuasan pengguna dan jumlah proses yang masih bergantung pada spreadsheet kritis.

---

## 16. Risiko Implementasi

| Risiko | Respons |
|---|---|
| Ruang lingkup terlalu luas | Rilis berbasis proses bernilai, prioritas fondasi, keputusan berhenti |
| Kustomisasi berlebihan | Proses mengikuti standar; pengecualian melalui arsitektur |
| Data buruk | Perbaiki sumber dan tetapkan pemilik sebelum dashboard |
| Perlawanan pengguna | Libatkan proses owner, desain peran, latihan, dan dukungan |
| Vendor lock-in | Ekspor, API, dokumentasi, rencana keluar, kontrak |
| Migrasi gagal | Profiling, rehearsal, reconciliation, rollback |
| Keamanan ditambahkan belakangan | Threat model dan security acceptance sebelum produksi |
| Biaya tersembunyi | TCO dan biaya keluar dievaluasi sejak awal |

---

## 17. Dokumen Implementasi yang Masih Dibuat

- Business capability map dan application inventory.
- Data dictionary, master data standards, dan metric catalog.
- Integration catalogue dan interface control documents.
- IAM role matrix serta segregation-of-duties ruleset.
- Threat model, risk register, incident response plan, dan DR plan.
- Migration strategy, test strategy, cutover plan, dan rollback plan.
- Training/adoption plan dan service operating handbook.
- Vendor RFP, security addendum, SLA, dan exit plan.

Seluruh dokumen wajib ditinjau berdasarkan kondisi aktual, vendor terpilih, dan regulasi yurisdiksi sebelum digunakan.
