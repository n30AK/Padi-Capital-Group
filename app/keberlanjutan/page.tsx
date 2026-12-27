import type { Metadata } from "next";
import { Droplets, Leaf, Scale, ShieldCheck, Users } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { CtaSection } from "@/components/cta-section";
import { ResponsiveImage } from "@/components/responsive-image";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  path: "/keberlanjutan",
  title: "Keberlanjutan",
  description: "Kerangka lingkungan, sosial, dan tata kelola untuk penciptaan nilai jangka panjang Padi Capital Group.",
});

const pillars = [
  { icon: Leaf, title: "Lingkungan", subtitle: "Efisiensi & keberlanjutan sumber daya", topics: ["Energi dan emisi", "Air dan limbah", "Ketahanan rantai pasok", "Keanekaragaman hayati sesuai sektor"], metrics: ["Intensitas energi", "Emisi terinventarisasi", "Limbah tertangani", "Pengadaan berkelanjutan"] },
  { icon: Users, title: "Sosial", subtitle: "Orang, pelanggan & masyarakat", topics: ["Keselamatan kerja", "Kesetaraan dan pengembangan", "Kualitas produk", "Hubungan masyarakat"], metrics: ["Insiden keselamatan", "Jam pelatihan", "Kepuasan pelanggan", "Program dampak terukur"] },
  { icon: Scale, title: "Tata Kelola", subtitle: "Keputusan yang dapat dipercaya", topics: ["Etika dan anti penyuapan", "Privasi dan keamanan data", "Transparansi pelaporan", "Rantai nilai yang bertanggung jawab"], metrics: ["Temuan tuntas", "Insiden data", "Pelatihan etika", "Kepatuhan pemasok"] },
];

const commitments = [
  "Menetapkan isu material berdasarkan karakter masing-masing unit usaha.",
  "Memisahkan target aspiratif dari komitmen terukur yang memiliki dasar hukum dan kemampuan.",
  "Melibatkan pemangku kepentingan dalam memahami dampak serta ekspektasi.",
  "Menyusun indikator dengan definisi, cakupan, dan metode pengukuran yang konsisten.",
  "Meningkatkan kualitas informasi dan penilaian sebelum memperluas pengungkapan.",
];

export default function SustainabilityPage() {
  return (
    <>
      <PageHero
        eyebrow="Keberlanjutan"
        title="Nilai jangka panjang tumbuh dari hubungan yang sehat."
        description="Keberlanjutan diperlakukan sebagai disiplin manajemen: memahami dampak, mengelola risiko, dan berinvestasi pada kemampuan yang menjaga bisnis tetap relevan."
        breadcrumb="Keberlanjutan"
      />

      <section className="bg-cream pb-24 pt-10 md:pb-32">
        <div className="container-wide">
          <div className="relative aspect-[16/8] overflow-hidden rounded-[2rem]">
            <ResponsiveImage name="sustainability" alt="Tanaman padi yang sehat pada pagi hari" fill priority sizes="100vw" className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/60 to-transparent" />
            <div className="absolute bottom-6 left-6 max-w-md rounded-xl bg-forest-deep/70 p-6 text-rice backdrop-blur-md md:bottom-10 md:left-10 md:p-8"><p className="eyebrow text-gold">Prinsip Kerja</p><p className="mt-3 text-xl font-medium leading-snug tracking-[-0.025em]">Dampak diperhitungkan sejak keputusan investasi, bukan ditambahkan setelah bisnis berjalan.</p></div>
          </div>
        </div>
      </section>

      <section className="bg-forest-deep py-24 text-rice md:py-32">
        <div className="container-wide">
          <SectionHeading light eyebrow="Kerangka Keberlanjutan" title="Tiga dimensi. Satu pertanggungjawaban bisnis." description="Masing-masing unit usaha memiliki profil material yang berbeda. Grup menyediakan kerangka, sementara pengukuran dan target disesuaikan dengan sektor." />
          <div className="mt-16 grid gap-5 lg:grid-cols-3">
            {pillars.map((pillar) => (
              <article key={pillar.title} className="rounded-2xl border border-rice/15 bg-rice/[0.035] p-8">
                <pillar.icon className="h-8 w-8 text-gold" strokeWidth={1.2} />
                <p className="mt-12 text-[0.62rem] font-bold uppercase tracking-[0.17em] text-gold">{pillar.subtitle}</p>
                <h3 className="mt-2 text-3xl font-medium tracking-[-0.04em]">{pillar.title}</h3>
                <div className="mt-7 border-t border-rice/15 pt-6"><p className="text-[0.62rem] font-bold uppercase tracking-[0.15em] text-rice/55">Topik awal</p><ul className="mt-4 space-y-3">{pillar.topics.map((topic) => <li key={topic} className="flex gap-3 text-sm text-rice/65"><span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-gold" />{topic}</li>)}</ul></div>
                <div className="mt-7 border-t border-rice/15 pt-6"><p className="text-[0.62rem] font-bold uppercase tracking-[0.15em] text-rice/55">Contoh indikator</p><p className="mt-3 text-xs leading-6 text-rice/55">{pillar.metrics.join(" · ")}</p></div>
              </article>
            ))}
          </div>
          <p className="mt-6 text-[0.65rem] leading-5 text-rice/55">Indikator merupakan contoh rancangan awal; belum merupakan kinerja aktual atau target Grup yang ditetapkan.</p>
        </div>
      </section>

      <section className="bg-rice py-24 md:py-32">
        <div className="container-wide grid gap-16 lg:grid-cols-2 lg:gap-24">
          <div>
            <p className="eyebrow text-moss">Komitmen Metode</p>
            <h2 className="section-title mt-5 text-forest">Jujur soal cakupan. Konsisten soal ukuran.</h2>
            <p className="mt-7 text-base leading-8 text-ink/65">Kualitas pelaporan dimulai dari kejelasan batas entitas, periode, satuan, sumber data, dan pengendalian perubahan. Angka yang tidak dapat ditelusuri tidak layak dijadikan klaim.</p>
            <div className="mt-8 flex items-start gap-4 rounded-xl border border-gold/35 bg-gold/10 p-5"><ShieldCheck className="mt-0.5 h-6 w-6 shrink-0 text-moss" /><p className="text-sm leading-7 text-ink/65">Situs ini tidak menyajikan kinerja emisi, keselamatan, sosial, atau keuangan aktual karena perusahaan dan portofolio masih berada pada tahap konsep.</p></div>
          </div>
          <div className="divide-y divide-ink/10 border-y border-ink/10">{commitments.map((item, index) => <div key={item} className="flex gap-5 py-6"><span className="text-xs font-bold text-gold-deep">0{index + 1}</span><p className="text-sm leading-7 text-ink/65">{item}</p></div>)}</div>
        </div>
      </section>

      <section className="bg-cream py-24">
        <div className="container-wide grid gap-10 md:grid-cols-2">
          <div className="rounded-2xl bg-forest p-8 text-rice md:p-12"><Droplets className="h-8 w-8 text-gold" strokeWidth={1.2} /><h2 className="mt-12 text-3xl font-medium tracking-[-0.04em]">Risiko fisik iklim diperhitungkan dalam analisis aset.</h2><p className="mt-5 text-sm leading-7 text-rice/55">Ketersediaan air, cuaca ekstrem, dan keberlanjutan sumber daya dapat memengaruhi biaya, keberlangsungan operasi, serta hubungan dengan masyarakat. Penilaian disesuaikan dengan lokasi dan sektor.</p></div>
          <div className="rounded-2xl border border-ink/10 bg-rice p-8 md:p-12"><Users className="h-8 w-8 text-moss" strokeWidth={1.2} /><h2 className="mt-12 text-3xl font-medium tracking-[-0.04em] text-forest">Pertumbuhan harus membuka peluang yang berkualitas.</h2><p className="mt-5 text-sm leading-7 text-ink/65">Keselamatan, pengembangan keterampilan, kesempatan berprestasi, dan kemitraan yang adil menjadi bagian dari kualitas penciptaan lapangan kerja—bukan sekadar jumlah program.</p></div>
        </div>
      </section>

      <CtaSection title="Keberlanjutan yang masuk akal secara bisnis dan berkeadilan secara sosial." />
    </>
  );
}
