import Link from "next/link";
import { ArrowRight, Building2, Compass, Network, Scale, Target } from "lucide-react";
import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { CtaSection } from "@/components/cta-section";
import { strategicPillars } from "@/data/site";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  path: "/profil",
  title: "Profil Grup",
  description: "Maksud, model kepemilikan, dan arah pembentukan Padi Capital Group.",
});

const roadmap = [
  { phase: "Fase 01", period: "0–6 bulan", title: "Rumuskan & Resmikan", description: "Tetapkan visi, model kepemilikan, struktur legal, anggaran dasar, tata kelola, dan tim inti." },
  { phase: "Fase 02", period: "6–18 bulan", title: "Bangun & Konsolidasikan", description: "Prioritaskan akuisisi atau pembentukan unit pertama, penyelarasan pelaporan, serta cara kerja bersama." },
  { phase: "Fase 03", period: "18–36 bulan", title: "Perkuat & Skalakan", description: "Tingkatkan kinerja portofolio, bangun sinergi yang terukur, dan uji ekspansi melalui perdagangan atau kemitraan." },
  { phase: "Fase 04", period: "3–5 tahun", title: "Internasionalkan Kemampuan", description: "Pertimbangkan kehadiran lintas negara berdasarkan kesiapan modal, SDM, kepatuhan, dan daya tahan bisnis." },
];

export default function ProfilePage() {
  return (
    <>
      <PageHero
        eyebrow="Profil Perusahaan"
        title="Dibangun untuk tumbuh. Dirancang untuk bertahan."
        description="Padi Capital Group adalah rancangan perusahaan induk nasional yang mengelola portofolio dengan standar kelembagaan, modal jangka panjang, dan ambisi internasional."
        breadcrumb="Profil"
      >
        <div className="grid gap-8 border-t border-ink/10 pt-8 sm:grid-cols-3">
          <div><p className="text-[0.62rem] font-bold uppercase tracking-[0.17em] text-moss">Posisi</p><p className="mt-2 font-display text-lg text-forest">Holding Company Nasional</p></div>
          <div><p className="text-[0.62rem] font-bold uppercase tracking-[0.17em] text-moss">Rumusan Awal</p><p className="mt-2 font-display text-lg text-forest">Lini masa 2026–2030</p></div>
          <div><p className="text-[0.62rem] font-bold uppercase tracking-[0.17em] text-moss">Dimensi Strategis</p><p className="mt-2 font-display text-lg text-forest">Nilai · Kepercayaan · Dampak</p></div>
        </div>
      </PageHero>

      <section className="bg-cream py-24 md:py-32">
        <div className="container-wide grid gap-14 lg:grid-cols-2 lg:gap-24">
          <div>
            <p className="eyebrow text-moss">Mengapa “Padi”</p>
            <h2 className="section-title mt-5 text-forest">Identitas yang berakar. Cita-cita yang tinggi.</h2>
            <div className="mt-8 space-y-5 text-base leading-8 text-ink/65">
              <p>Padi adalah simbol kehidupan, kerja kolektif, dan pertumbuhan yang terus berulang. Bagi Padi Capital Group, makna tersebut menjadi cara kerja: membangun dari fondasi, merawat ekosistem, dan menuai hasil secara bertanggung jawab.</p>
              <p>Nama ini tidak mengunci Grup pada satu sektor. Ia menjadi kerangka filosofis: setiap investasi harus memiliki akar yang jelas, batang kemampuan yang kuat, dan kontribusi nyata bagi perekonomian.</p>
            </div>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            {[
              { icon: Network, title: "Satu Grup", text: "Tujuan, standar, dan cara kerja yang selaras." },
              { icon: Scale, title: "Banyak Kekuatan", text: "Identitas dan kewenangan unit usaha tetap jelas." },
              { icon: Target, title: "Nilai Jangka Panjang", text: "Keputusan melintasi siklus dan tren sesaat." },
              { icon: Building2, title: "Standar Global", text: "Standar kerja yang dapat dipertanggungjawabkan secara internasional." },
            ].map((item) => (
              <div key={item.title} className="rounded-2xl bg-rice p-7">
                <item.icon className="h-7 w-7 text-moss" strokeWidth={1.3} />
                <h3 className="mt-10 text-lg font-semibold text-forest">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-ink/65">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-forest-deep py-24 text-rice md:py-32">
        <div className="container-wide grid gap-14 lg:grid-cols-2 lg:gap-28">
          <div>
            <Compass className="h-9 w-9 text-gold" strokeWidth={1.2} />
            <p className="eyebrow mt-10 text-gold">Visi yang diusulkan</p>
            <h2 className="mt-6 text-3xl font-medium leading-[1.2] tracking-[-0.04em] md:text-5xl">Menjadi grup perusahaan Indonesia yang dikenal karena kualitas kepemilikannya, ketangguhan bisnisnya, dan kontribusinya bagi kemajuan berkelanjutan di pasar global.</h2>
          </div>
          <div className="lg:pt-12">
            <p className="eyebrow text-gold">Misi</p>
            <ol className="mt-8 divide-y divide-rice/15 border-y border-rice/15">
              {[
                "Membangun dan mengelola portofolio dengan alokasi modal yang disiplin.",
                "Memperkuat kemampuan anak usaha melalui strategi, talenta, teknologi, dan sinergi yang terukur.",
                "Menerapkan tata kelola, transparansi, serta manajemen risiko secara konsisten.",
                "Menciptakan lapangan kerja, kemitraan, dan nilai ekonomi yang berkelanjutan.",
                "Memperluas jangkauan internasional secara bertahap dan berbasis kesiapan.",
              ].map((item, index) => (
                <li key={item} className="flex gap-5 py-5 text-sm leading-7 text-rice/70"><span className="text-xs text-gold">0{index + 1}</span>{item}</li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section id="prinsip" className="bg-rice py-24 md:py-32">
        <div className="container-wide">
          <SectionHeading eyebrow="Model Kepemilikan" title="Induk menguatkan. Unit usaha bertanggung jawab." description="Desain ini mencegah dua ekstrem: induk yang terlalu pasif atau terlalu sentralistik." />
          <div className="mt-16 grid gap-5 md:grid-cols-3">
            {strategicPillars.map((pillar) => (
              <div key={pillar.number} className="border-t-2 border-gold pt-7">
                <span className="text-xs font-bold text-gold-deep">{pillar.number}</span>
                <h3 className="mt-6 text-2xl font-medium tracking-[-0.03em] text-forest">{pillar.title}</h3>
                <p className="mt-4 text-sm leading-7 text-ink/65">{pillar.description}</p>
              </div>
            ))}
          </div>
          <div className="mt-16 grid gap-8 rounded-2xl border border-forest/10 bg-cream p-8 md:grid-cols-[.7fr_1.3fr] md:p-12">
            <h3 className="text-2xl font-medium tracking-[-0.03em] text-forest">Prinsip subsidiarietas</h3>
            <p className="text-sm leading-7 text-ink/65">Keputusan diambil pada tingkat yang paling dekat dengan informasi dan pelaksanaannya. Induk hanya menangani keputusan yang berdampak pada seluruh Grup, melintasi batas kewenangan, atau membutuhkan standar bersama.</p>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-cream py-24 md:py-36">
        <div className="container-wide">
          <SectionHeading eyebrow="Peta Jalan" title="Internasional adalah arah, bukan jargon." description="Setiap fase dibuka hanya setelah kesiapan pada fase sebelumnya diverifikasi." />
          <div className="relative mt-16">
            <div className="absolute left-4 top-3 h-[calc(100%-24px)] w-px bg-forest/15 md:left-0 md:top-3 md:h-px md:w-full" />
            <div className="grid gap-12 md:grid-cols-4 md:gap-5">
              {roadmap.map((item) => (
                <div key={item.phase} className="relative pl-14 md:pl-0">
                  <span className="absolute left-0 top-1 h-9 w-9 rounded-full border-4 border-cream bg-gold md:left-0" />
                  <p className="text-[0.62rem] font-bold uppercase tracking-[0.16em] text-moss">{item.phase} · {item.period}</p>
                  <h3 className="mt-3 text-xl font-semibold text-forest">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-ink/65">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-rice py-20">
        <div className="container-wide flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div className="max-w-2xl"><p className="eyebrow text-moss">Langkah Berikutnya</p><h2 className="mt-4 text-3xl font-medium tracking-[-0.04em] text-forest">Punya gagasan atau ingin berdiskusi lebih lanjut?</h2></div>
          <Link href="/kontak" className="btn btn-primary">Sampaikan Melalui Kontak <ArrowRight className="h-4 w-4" /></Link>
        </div>
      </section>

      <CtaSection title="Membangun Grup yang kuat dimulai dari keputusan pertama yang tepat." />
    </>
  );
}
