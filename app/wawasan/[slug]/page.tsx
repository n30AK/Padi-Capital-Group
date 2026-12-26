import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { CtaSection } from "@/components/cta-section";
import { insights } from "@/data/site";

const articles: Record<string, { lead: string; sections: { title: string; paragraphs: string[]; bullets?: string[] }[] }> = {
  "dari-holding-menjadi-pemilik-aktif": {
    lead: "Nilai sebuah grup tidak otomatis lahir dari diversifikasi. Tanpa model kepemilikan yang jelas, induk hanya menjadi lapisan biaya dan kompleksitas baru.",
    sections: [
      { title: "Mulai dari mandat induk", paragraphs: ["Induk perlu menetapkan secara eksplisit keputusan apa yang menjadi wewenangnya: alokasi modal, komposisi direksi, risiko besar, bakat kunci, standar data, dan reputasi. Sisanya harus memiliki ruang pelaksanaan yang jelas pada unit usaha.", "Mandat yang kabur menciptakan dua biaya: induk turun tangan terlalu dalam sehingga pengelola kehilangan akuntabilitas, atau induk terlalu jauh sehingga risiko muncul terlambat."], bullets: ["Tulis keputusan yang wajib melalui induk.", "Tetapkan batas materialitas dan waktu eskalasi.", "Ukur efektivitas fungsi bersama dari nilai yang diterima unit usaha."] },
      { title: "Modal adalah bahasa utama", paragraphs: ["Setiap rupiah yang dipertahankan pada satu bisnis berarti tidak tersedia untuk peluang lain. Karena itu, laporan kinerja anak usaha perlu dibaca bersama alternatif penggunaan modal, risiko ke depan, dan kebutuhan investasi untuk mempertahankan pertumbuhan.", "Model kepemilikan aktif menilai apakah tesis awal investasi masih berlaku, bukan hanya apakah target satu tahun tercapai."] },
      { title: "Sinergi dibuktikan, bukan dijanjikan", paragraphs: ["Manfaat bersama harus memiliki pemilik, dasar perhitungan, jadwal, dan biaya pelaksanaan. Sinergi pendapatan sebaiknya diperlakukan lebih konservatif daripada efisiensi yang langsung dapat diverifikasi.", "Dengan cara ini, strategi grup tetap ambisius tanpa membangun valuasi di atas manfaat yang belum terbukti."] },
    ],
  },
  "satu-data-banyak-keputusan": {
    lead: "Dasbor yang indah tidak menyelesaikan masalah jika laba, kas, pelanggan, atau risiko memiliki definisi berbeda di setiap entitas.",
    sections: [
      { title: "Definisi sebelum teknologi", paragraphs: ["Pemilik bisnis harus menyepakati arti metrik, sumber pencatatan, waktu tutup buku, perlakuan mata uang, serta pengecualian. Tim data menerjemahkan kesepakatan tersebut menjadi aturan teknis yang dapat diaudit.", "Katalog data dan master data menjadi infrastruktur penting agar entitas, organisasi, rekanan, produk, dan akun memiliki identitas yang konsisten."], bullets: ["Tetapkan satu pemilik bisnis untuk setiap metrik kritis.", "Catat aturan perhitungan dan cakupan entitas.", "Pantau kelengkapan, ketepatan waktu, dan konsistensi data."] },
      { title: "Akses mengikuti peran", paragraphs: ["Bukan semua data perlu dilihat semua pihak. Arsitektur hak akses harus mempertimbangkan peran, entitas, tujuan penggunaan, sensitivitas, dan masa berlaku akses.", "Ruang kerja analitik dapat menyediakan informasi yang diagregasi atau disamarkan agar kebutuhan pengambilan keputusan tidak otomatis berarti membuka data pribadi atau rahasia dagang."] },
      { title: "Mulai dari keputusan penting", paragraphs: ["Bukan seluruh lanskap data perlu dibenahi sekaligus. Prioritas dapat dimulai dari arus kas, laba, utang, proyek modal, risiko kritis, dan kinerja komersial yang benar-benar menentukan keputusan dewan serta manajemen.", "Setiap produk data harus menjawab pertanyaan keputusan, menunjukkan waktu kesegaran, dan memiliki mekanisme umpan balik ketika pengguna menemukan masalah."] },
    ],
  },
  "ekspansi-internasional-bertahap": {
    lead: "Kesiapan internasional bukan dimulai dari membuka kantor di luar negeri. Ia dimulai ketika tata kelola, laporan, dan model bisnis tetap berfungsi di bawah ketidakpastian yang lebih tinggi.",
    sections: [
      { title: "Pilih jalur berdasarkan risiko", paragraphs: ["Ekspor, kemitraan distribusi, kontrak layanan, investasi minoritas, patungan usaha, dan anak perusahaan asing memiliki profil modal, kontrol, serta risiko yang berbeda. Jalur dipilih berdasarkan kebutuhan pasar dan kemampuan eksekusi, bukan prestise.", "Mitra lokal dapat mempercepat pembelajaran, tetapi tetap memerlukan uji tata kelola, kepatuhan, keuangan, dan keselarasan kepentingan."], bullets: ["Uji permintaan sebelum komitmen aset tetap.", "Pahami perpajakan, devisa, tenaga kerja, dan aturan sektoral.", "Siapkan mekanisme keluar serta penyelesaian perselisihan."] },
      { title: "Bangun kapabilitas lintas entitas", paragraphs: ["Standar kontrak, keamanan informasi, kontrol akses, kualitas laporan, dan budaya etika harus dapat berpindah yurisdiksi. Sistem yang terlalu bergantung pada pengetahuan informal akan kesulitan mendukung perluasan.", "Kepemimpinan lintas budaya, kemampuan bahasa, dan pengalaman kerja internasional menjadi bagian dari kesiapan organisasi."] },
      { title: "Gunakan gerbang kesiapan", paragraphs: ["Sebelum menambah kehadiran fisik, Grup dapat menilai arus kas domestik, kekuatan manajemen, konsistensi pelaporan, kepatuhan, dan ketahanan rantai pasok. Gerbang yang jelas mencegah ekspansi hanya karena target pertumbuhan agresif.", "Dengan pendekatan ini, langkah internasional menjadi kelanjutan dari kekuatan bisnis—bukan upaya menutupi kelemahan pondasi."] },
    ],
  },
};

export function generateStaticParams() {
  return insights.map((insight) => ({ slug: insight.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const insight = insights.find((item) => item.slug === slug);
  return { title: insight?.title ?? "Wawasan", description: insight?.excerpt };
}

export default async function InsightPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const insight = insights.find((item) => item.slug === slug);
  const article = articles[slug];
  if (!insight || !article) notFound();

  return (
    <>
      <PageHero eyebrow={insight.category} title={insight.title} description={insight.excerpt} breadcrumb={insight.category}>
        <div className="flex flex-wrap items-center gap-5 text-xs text-ink/65"><span>{insight.date}</span><span className="flex items-center gap-1.5"><Clock className="h-3.5 w-3.5" />{insight.readTime} baca</span><span>Pilar: Strategi & Enterprise</span></div>
      </PageHero>
      <section className="bg-cream py-20 md:py-28">
        <div className="container-wide grid gap-14 lg:grid-cols-[1fr_240px] lg:gap-24">
          <article>
            <p className="border-l-2 border-gold pl-6 text-xl font-medium leading-9 tracking-[-0.02em] text-forest md:text-2xl md:leading-10">{article.lead}</p>
            <div className="prose-custom mt-12">
              {article.sections.map((section) => (
                <section key={section.title}>
                  <h2>{section.title}</h2>
                  {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                  {section.bullets && <ul>{section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>}
                </section>
              ))}
            </div>
            <div className="mt-14 rounded-xl bg-rice p-5 text-xs leading-6 text-ink/65">Materi ini merupakan rangkuman konsep untuk perencanaan, bukan nasihat hukum, investasi, keuangan, atau rekomendasi untuk mengambil tindakan tertentu.</div>
          </article>
          <aside className="lg:sticky lg:top-32 lg:self-start">
            <div className="rounded-2xl bg-forest p-7 text-rice">
              <p className="eyebrow text-gold">Takeaways</p>
              <h2 className="mt-5 font-display text-xl font-semibold">Yang perlu diingat</h2>
              <ul className="mt-7 space-y-5 border-t border-rice/15 pt-7">{insight.takeaways.map((takeaway, index) => <li key={takeaway} className="flex gap-3 text-xs leading-6 text-rice/65"><span className="text-gold">0{index + 1}</span>{takeaway}</li>)}</ul>
            </div>
            <Link href="/wawasan" className="link-arrow mt-8 text-forest"><ArrowLeft className="h-4 w-4" /> Semua wawasan</Link>
          </aside>
        </div>
      </section>
      <CtaSection title="Terapkan secara bertahap. Ukur secara jujur." />
    </>
  );
}
