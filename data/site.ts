export const strategicPillars = [
  {
    number: "01",
    title: "Modal & Portofolio",
    english: "Capital & Portfolio",
    description:
      "Mengalokasikan modal secara disiplin, membangun portofolio yang saling memperkuat, dan menjaga keberlanjutan neraca Grup.",
    capabilities: ["Alokasi modal", "Merger & akuisisi", "Manajemen investasi", "Perencanaan jangka panjang"],
  },
  {
    number: "02",
    title: "Nilai Anak Usaha",
    english: "Business Value Creation",
    description:
      "Menjadi pemilik yang aktif: menetapkan arah, memperkuat eksekusi, dan membantu setiap perusahaan mencapai potensi terbaiknya.",
    capabilities: ["Transformasi operasional", "Pertumbuhan strategis", "Sinergi antarunit", "Professionalitas manajemen"],
  },
  {
    number: "03",
    title: "Kapabilitas Bersama",
    english: "Group Capabilities",
    description:
      "Menyediakan standar, data, teknologi, SDM, dan pengawasan terpadu agar pertumbuhan Grup tetap terkendali dan efisien.",
    capabilities: ["Keuangan & akuntansi", "Risiko & kepatuhan", "Teknologi & data", "Sumber daya manusia"],
  },
];

export const portfolioSectors = [
  {
    id: "pangan",
    image: "/images/sector-food.jpg",
    alt: "Fasilitas pengolahan padi modern dengan tekstur padi dan sawah bernuansa hijau emas",
    title: "Pangan & Agribisnis",
    subtitle: "Dari hulu hingga hilir",
    description:
      "Kawasan investasi yang dapat dipelajari: produktivitas pangan, pengolahan bernilai tambah, rantai dingin, distribusi, dan teknologi pertanian.",
    themes: ["Ketahanan pangan", "Nilai tambah hilir", "Adopsi teknologi"],
    thesis: "Memperkuat rantai nilai domestik tanpa mengorbankan keberlanjutan sumber daya dan kesejahteraan petani.",
  },
  {
    id: "infrastruktur",
    image: "/images/sector-infrastructure.jpg",
    alt: "Hub logistik dan pelabuhan Indonesia saat fajar dengan geometri kontainer",
    title: "Infrastruktur & Energi",
    subtitle: "Fondasi pertumbuhan ekonomi",
    description:
      "Kawasan investasi yang dapat dipelajari: logistik, infrastruktur digital, efisiensi energi, serta transisi energi yang layak secara komersial.",
    themes: ["Konektivitas", "Efisiensi", "Transisi terukur"],
    thesis: "Memilih aset dengan karakteristik permintaan yang jelas, struktur pengembalian wajar, dan mitigasi risiko yang kuat.",
  },
  {
    id: "digital",
    image: "/images/sector-digital.jpg",
    alt: "Jalur data dan kota Indonesia saat senja sebagai representasi layanan digital",
    title: "Digital & Layanan",
    subtitle: "Kapasitas untuk skala baru",
    description:
      "Kawasan investasi yang dapat dipelajari: layanan digital, kesehatan, pendidikan vokasi, jasa profesional, dan platform efisiensi usaha.",
    themes: ["Kecerdapan buatan", "Layanan berulang", "Pengembangan kapasitas"],
    thesis: "Membangun bisnis yang berbasis pengetahuan, tata kelola data, serta pelanggan yang beragam dan tahan jangka panjang.",
  },
];

export const values = [
  {
    title: "Integritas tanpa kompromi",
    description: "Kami menetapkan standar sebelum mengejar kesepakatan. Kepercayaan adalah aset yang tidak dapat digantikan.",
  },
  {
    title: "Berpikir turunan, bertindak jangka panjang",
    description: "Setiap keputusan dinilai dari nilai ekonomi, ketahanan, dan dampaknya lintas siklus—bukan hanya satu periode.",
  },
  {
    title: "Kepemilikan yang aktif",
    description: "Kami hadir untuk memperkuat arah, kapasitas, dan disiplin, sambil memberi ruang kewenangan yang jelas kepada pengelola.",
  },
  {
    title: "Disiplin dalam setiap angka",
    description: "Hipotesis diuji, asumsi terdokumentasi, risiko dipikirkan sejak awal, dan keberhasilan diukur secara konsisten.",
  },
  {
    title: "Kemajuan yang berbagi",
    description: "Nilai jangka panjang bertumbuh ketika pelanggan, pekerja, mitra, pemegang saham, dan masyarakat maju bersama.",
  },
];

export const enterpriseLayers = [
  {
    id: "experience",
    number: "01",
    title: "Pengalaman",
    subtitle: "Board, manajemen, karyawan, mitra",
    description: "Antarmaka tunggal untuk keputusan, aliran kerja, kolaborasi, dan layanan eksternal.",
    modules: ["Executive cockpit", "Employee portal", "Partner portal", "Notifikasi terpadu"],
  },
  {
    id: "business",
    number: "02",
    title: "Aplikasi Inti",
    subtitle: "Satu bahasa proses Grup",
    description: "Sistem pencatatan dan proses bisnis terstandarkan dengan kontrol yang sesuai karakter setiap usaha.",
    modules: ["ERP & treasury", "HRIS & talent", "CRM & procurement", "Legal & compliance"],
  },
  {
    id: "data",
    number: "03",
    title: "Data & Keputusan",
    subtitle: "Satu versi kebenaran yang dapat ditelusuri",
    description: "Data dikumpulkan, distandarkan, diawasi kualitasnya, lalu disajikan sesuai hak akses.",
    modules: ["Enterprise data platform", "Business intelligence", "Perencanaan skenario", "Master data"],
  },
  {
    id: "foundation",
    number: "04",
    title: "Fondasi",
    subtitle: "Aman, resilient, dan siap tumbuh",
    description: "Identitas, integrasi, keamanan, infrastruktur, dan audit menjadi fondasi seluruh layanan digital.",
    modules: ["IAM & zero trust", "API & event integration", "Cloud & observability", "Security & audit"],
  },
] as const;

export const enterpriseModules = [
  {
    code: "ERP",
    title: "Enterprise Resource Planning",
    owner: "Keuangan & Operasional",
    purpose: "Membakukan pencatatan keuangan, pembelian, persediaan, aset, dan pelaporan pada setiap entitas.",
    outcome: "Laporan konsolidasi lebih cepat dan proses dapat diaudit.",
  },
  {
    code: "EPM",
    title: "Enterprise Performance Management",
    owner: "Keuangan Korporat",
    purpose: "Menghubungkan anggaran, ramalan, skenario, dan evaluasi kinerja dengan rencana strategis.",
    outcome: "Selisih terhadap rencana terlihat lebih awal dan tindakannya jelas.",
  },
  {
    code: "TRM",
    title: "Treasury & Risk Management",
    owner: "Keuangan & Manajemen Risiko",
    purpose: "Memantau likuiditas, kas, pembiayaan, devisa, bank, serta risiko keuangan utama.",
    outcome: "Visibilitas kas Grup dan batas risiko yang lebih terkendali.",
  },
  {
    code: "GRC",
    title: "Governance, Risk & Compliance",
    owner: "Manajemen Risiko & Kepatuhan",
    purpose: "Mengelola profil risiko, kontrol internal, temuan audit, insiden, kebijakan, dan tindakan korektif.",
    outcome: "Risiko memiliki pemilik dan setiap tindakan dapat ditelusuri.",
  },
  {
    code: "HCM",
    title: "Human Capital Management",
    owner: "Sumber Daya Manusia",
    purpose: "Mendukung organisasi, rekrutmen, kinerja, kompetensi, pembelajaran, remunerasi, dan kesuksesan kepemimpinan.",
    outcome: "Kapasitas kunci Grup dapat dipetakan dan dikembangkan secara terencana.",
  },
  {
    code: "CRM",
    title: "Stakeholder & Customer Management",
    owner: "Unit Usaha & Korporasi",
    purpose: "Mengelola hubungan pelanggan, mitra, penyalur, investor, dan pemangku kepentingan sesuai konteksnya.",
    outcome: "Interaksi lebih konsisten dan kebocoran peluang atau risiko dapat dicegah.",
  },
  {
    code: "DMS",
    title: "Document & Contract Management",
    owner: "Legal & Sekretaris Perusahaan",
    purpose: "Mengelola dokumen korporat, kontrak, kewajiban, persetujuan, dan masa berlaku secara terkendali.",
    outcome: "Dokumen sah, mudah ditemukan, dan memiliki jejak versi yang jelas.",
  },
  {
    code: "IAM",
    title: "Identity & Access Management",
    owner: "Teknologi Informasi & Keamanan",
    purpose: "Mengelola identitas, peran, autentikasi, akses sementara, serta pencabutan akses secara terpusat.",
    outcome: "Akses mengikuti prinsip kebutuhan dan verifikasi berlapis.",
  },
];

export const governanceBodies = [
  {
    level: "Pengawasan",
    title: "RUPS & Dewan Komisaris",
    mandate: "Menetapkan arah besar, mengawasi kebijakan pengelolaan, dan memastikan kepentingan perusahaan serta pemegang saham dijaga.",
  },
  {
    level: "Pengelolaan",
    title: "Direksi Induk",
    mandate: "Memimpin strategi, alokasi modal, kinerja Grup, risiko, dan keberlanjutan dengan pertanggungjawaban yang terukur.",
  },
  {
    level: "Rekomendasi khusus",
    title: "Komite Investasi & Komite Risiko",
    mandate: "Menguji proposal investasi, profil risiko, bunga pembiayaan, konflik kepentingan, serta mitigasi sebelum keputusan.",
  },
  {
    level: "Asesmen independen",
    title: "Audit Internal",
    mandate: "Memberikan keyakinan independen atas efektivitas tata kelola, manajemen risiko, dan kontrol—dilaporkan secara langsung sesuai mandat.",
  },
  {
    level: "Pengawasan operasional",
    title: "Anak Usaha & Manajemen",
    mandate: "Menjalankan bisnis, memenuhi target, melaksanakan kebijakan Grup, dan menyampaikan kinerja serta risiko secara tepat waktu.",
  },
];

export const insights = [
  {
    slug: "dari-holding-menjadi-pemilik-aktif",
    category: "Strategi Grup",
    title: "Dari sekadar holding menjadi pemilik yang aktif",
    excerpt: "Nilai induk tidak lahir dari jumlah perusahaan yang dimiliki, tetapi dari kualitas keputusan, kapabilitas bersama, dan disiplin modal.",
    date: "26 Desember 2026",
    readTime: "6 menit",
    takeaways: ["Pisahkan peran pemilik dan pengelola", "Bangun alokasi modal berbasis tahap", "Ukur sinergi secara konservatif"],
  },
  {
    slug: "satu-data-banyak-keputusan",
    category: "Enterprise System",
    title: "Satu data, banyak keputusan",
    excerpt: "Arsitektur data yang baik dimulai dari definisi bisnis dan hak akses—bukan dari membeli dasbor terlebih dahulu.",
    date: "26 Desember 2026",
    readTime: "8 menit",
    takeaways: ["Tetapkan pemilik data", "Bakukan definisi dan kualitas", "Sajikan metrik sesuai peran"],
  },
  {
    slug: "ekspansi-internasional-bertahap",
    category: "Pertumbuhan",
    title: "Ekspansi internasional yang bertahap",
    excerpt: "Kesiapan global diuji melalui kualitas tata kelola, kemampuan lintas entitas, dan ketahanan model bisnis—bukan sekadar alamat kantor baru.",
    date: "26 Desember 2026",
    readTime: "5 menit",
    takeaways: ["Bangun pondasi domestik", "Uji melalui mitra dan perdagangan", "Baru tetapkan kehadiran fisik"],
  },
];

export const contactChannels = [
  {
    label: "Kemitraan & investasi",
    description: "Proposal kerja sama, peluang investasi, atau komunikasi dengan calon mitra strategis.",
    href: "/kontak?topik=kemitraan",
  },
  {
    label: "Media & publikasi",
    description: "Permintaan informasi resmi, wawancara, dan klarifikasi korespondensi perusahaan.",
    href: "/kontak?topik=media",
  },
  {
    label: "Karier",
    description: "Informasi kesempatan berkarir dan pengembangan kapabilitas di lingkungan Grup.",
    href: "/kontak?topik=karier",
  },
];
