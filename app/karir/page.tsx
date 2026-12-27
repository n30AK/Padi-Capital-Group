import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Compass, Layers3, Sprout, Users } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { CtaSection } from "@/components/cta-section";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  path: "/karir",
  title: "Karir",
  description: "Filosofi organisasi, pengembangan kapabilitas, dan cara seleksi Padi Capital Group.",
});

const process = [
  { title: "Eksplorasi awal", description: "Kami memahami motivasi, pengalaman, dan keselarasan dengan peran." },
  { title: "Uji kapabilitas", description: "Studi kasus dan wawancara menguji cara berpikir, eksekusi, serta integritas." },
  { title: "Verifikasi", description: "Referensi dan informasi kualifikasi diverifikasi secara profesional dan sesuai ketentuan." },
  { title: "Keputusan & orientasi", description: "Tujuan, ekspektasi, dukungan, dan langkah awal dijelaskan secara jelas." },
];

export default function CareerPage() {
  return (
    <>
      <PageHero eyebrow="Karir" title="Bangun hal yang tumbuh lebih besar dari diri sendiri." description="Padi Capital Group menginginkan orang yang mampu berpikir seperti pemilik: jernih, berani bertanggung jawab, dan rendah hati untuk belajar." breadcrumb="Karir">
        <div className="inline-flex items-center gap-3 rounded-full border border-gold/40 bg-gold/10 px-4 py-2 text-xs text-ink/65"><span className="h-1.5 w-1.5 rounded-full bg-gold" /> Belum ada lowongan yang diumumkan pada tahap konsep ini.</div>
      </PageHero>

      <section className="bg-cream py-24 md:py-32">
        <div className="container-wide grid gap-16 lg:grid-cols-2 lg:gap-24">
          <div>
            <p className="eyebrow text-moss">Pengalaman Bekerja</p>
            <h2 className="section-title mt-5 text-forest">Ruas jalan untuk kapabilitas yang nyata.</h2>
            <p className="mt-7 text-base leading-8 text-ink/65">Lingkungan kerja dirancang untuk menghargai ketajaman analisis sekaligus kerendahan hati. Peran awal kemungkinan berbasis tim kecil, cakupan luas, dan standar dokumentasi yang tinggi.</p>
            <div className="mt-9 space-y-4">
              {[
                { icon: Compass, title: "Keputusan dengan konteks", text: "Membaca persoalan dari sudut pandang pemilik jangka panjang." },
                { icon: Layers3, title: "Kerja lintas fungsi", text: "Belajar dari strategi, operasi, keuangan, risiko, dan cara kerja bersama." },
                { icon: Sprout, title: "Tumbuh melalui tanggung jawab", text: "Pengembangan mengikuti kapabilitas dan hasil, bukan hanya masa kerja." },
              ].map((item) => <div key={item.title} className="flex gap-4 border-t border-ink/10 pt-5"><item.icon className="mt-0.5 h-6 w-6 shrink-0 text-moss" strokeWidth={1.3} /><div><h3 className="font-semibold text-forest">{item.title}</h3><p className="mt-1 text-sm leading-6 text-ink/65">{item.text}</p></div></div>)}
            </div>
          </div>
          <div className="rounded-2xl bg-forest-deep p-8 text-rice md:p-12">
            <Users className="h-8 w-8 text-gold" strokeWidth={1.2} />
            <p className="eyebrow mt-10 text-gold">Tim Inti yang Dibutuhkan</p>
            <h2 className="mt-4 text-3xl font-medium tracking-[-0.04em]">Pemaduan investor, operator, dan pembangun institusi.</h2>
            <ul className="mt-8 divide-y divide-rice/15 border-y border-rice/15">{["Strategi & alokasi modal", "Keuangan & pajak", "Operasi & penciptaan nilai", "Hukum, kepatuhan, & risiko", "Orang & budaya organisasi", "Cara kerja & keamanan informasi"].map((item) => <li key={item} className="py-4 text-sm text-rice/65">{item}</li>)}</ul>
            <p className="mt-8 text-xs leading-6 text-rice/55">Daftar fungsi merupakan kebutuhan perencanaan, bukan pengumuman rekrutmen terbuka.</p>
          </div>
        </div>
      </section>

      <section className="bg-rice py-24 md:py-32">
        <div className="container-wide">
          <SectionHeading eyebrow="Standar Seleksi" title="Seleksi yang menghargai waktu dan martabat." description="Seleksi dijalankan dengan kriteria yang relevan, konsisten, bebas diskriminasi, dan berbasis bukti." />
          <div className="mt-14 grid gap-8 md:grid-cols-4">{process.map((step, index) => <div key={step.title} className="border-t-2 border-gold pt-6"><span className="text-xs font-bold text-gold-deep">0{index + 1}</span><h3 className="mt-6 text-xl font-semibold text-forest">{step.title}</h3><p className="mt-3 text-sm leading-7 text-ink/65">{step.description}</p></div>)}</div>
          <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-2xl border border-ink/10 bg-cream p-7 md:flex-row md:items-center md:p-9"><p className="max-w-2xl text-sm leading-7 text-ink/65">Ketertarikan dapat disampaikan melalui formulir kontak dengan topik Karier. Pesan Anda akan tercatat dan ditinjau oleh tim.</p><Link href="/kontak?topik=karier" className="btn btn-primary shrink-0">Buka Formulir <ArrowRight className="h-4 w-4" /></Link></div>
        </div>
      </section>

      <CtaSection title="Datang untuk membangun kompetensi. Tinggal untuk membangun warisan." />
    </>
  );
}
