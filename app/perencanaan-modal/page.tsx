import type { Metadata } from "next";
import Link from "next/link";
import { CalendarRange, CheckCircle2, Download, FileSpreadsheet, Layers3, ShieldCheck, WalletCards } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { CapitalPlanner } from "@/components/capital-planner";
import { CtaSection } from "@/components/cta-section";
import { withBasePath } from "@/lib/paths";

export const metadata: Metadata = { title: "Perencanaan Modal", description: "Simulator ketahanan kas 12 bulan, skenario tekanan, model 13 minggu, dan buku kerja perencanaan modal Padi Capital Group." };

const workbookSheets = [
  { title: "Asumsi", description: "Input saldo, komitmen, biaya, inflow, cadangan, dan faktor skenario." },
  { title: "Proyeksi 12 Bulan", description: "Arus kas serta saldo akhir dasar dan tekanan secara bulanan." },
  { title: "13 Minggu Kas", description: "Likuiditas jangka pendek dengan pengeluaran lain yang dapat diubah." },
  { title: "Sumber & Penggunaan", description: "Sumber tersedia dibandingkan kebutuhan; pendanaan belum cair dipisahkan." },
  { title: "KPI", description: "Kas setelah komitmen, cadangan, burn, runway, dan bulan saldo terendah." },
  { title: "Checklist & Log", description: "Bukti verifikasi, pemilik, tanggal, versi, pemeriksa, dan persetujuan." },
];

const principles = [
  { icon: WalletCards, title: "Kas tersedia bukan janji dana", text: "Pendanaan yang belum pasti tidak dihitung sebagai saldo yang dapat digunakan." },
  { icon: CalendarRange, title: "Komitmen punya waktu", text: "Komitmen 12 bulan dibagi untuk proyeksi awal, lalu disesuaikan dengan jadwal pembayaran aktual." },
  { icon: ShieldCheck, title: "Tekanan bukan pesimisme", text: "Skenario tekanan menguji keputusan sebelum keadaan buruk benar-benar terjadi." },
  { icon: Layers3, title: "Model bukan keputusan", text: "Kelayakan investasi tetap memerlukan tesis, due diligence, valuasi, dan persetujuan." },
];

export default function CapitalPlanningPage() {
  return (
    <>
      <PageHero eyebrow="Capital & Liquidity Planning" title="Uji ketahanan kas sebelum mengejar pertumbuhan." description="Simulator dan buku kerja untuk memisahkan saldo, arus kas operasional, komitmen modal, serta cadangan likuiditas—dengan skenario dasar dan tekanan." breadcrumb="Perencanaan Modal">
        <div className="flex flex-wrap gap-3">
          <a href={withBasePath("/templates/padi-capital-group-model-keuangan.xlsx")} download className="btn btn-primary"><Download className="h-4 w-4" /> Unduh Model Excel</a>
          <a href={withBasePath("/templates/padi-capital-group-asumsi.csv")} download className="btn border border-forest/20 text-forest"><FileSpreadsheet className="h-4 w-4" /> Template CSV</a>
          <Link href="/implementasi" className="btn border border-forest/20 text-forest">Pusat Implementasi</Link>
        </div>
      </PageHero>

      <section id="simulator" className="scroll-mt-20 bg-cream py-16 md:py-24">
        <div className="container-wide"><CapitalPlanner /></div>
      </section>

      <section className="bg-rice py-24 md:py-32">
        <div className="container-wide">
          <SectionHeading eyebrow="Model Workbook" title="Delapan sheet. Satu jejak asumsi." description="Buku kerja dapat diedit, diperiksa ulang, dan disimpan sesuai versi. Angka awal hanya contoh untuk menguji struktur perhitungan." />
          <div className="mt-14 grid gap-x-10 gap-y-8 md:grid-cols-2 lg:grid-cols-3">
            {workbookSheets.map((sheet, index) => <div key={sheet.title} className="border-t border-forest/20 pt-6"><div className="flex items-center justify-between"><FileSpreadsheet className="h-6 w-6 text-moss" strokeWidth={1.3} /><span className="text-xs text-gold-deep">0{index + 1}</span></div><h3 className="mt-7 text-xl font-semibold text-forest">{sheet.title}</h3><p className="mt-3 text-sm leading-7 text-ink/65">{sheet.description}</p></div>)}
          </div>
          <div className="mt-12 rounded-2xl bg-forest p-7 text-rice md:p-9"><div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between"><div className="flex items-start gap-4"><CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-gold" /><p className="max-w-3xl text-sm leading-7 text-rice/65">Sebelum digunakan dalam rapat, lengkapi checklist bukti, catat perubahan pada log, tetapkan pemilik model, dan minta pemeriksaan ulang. Jangan menyimpan data keuangan sensitif pada tautan publik.</p></div><a href={withBasePath("/templates/padi-capital-group-model-keuangan.xlsx")} download className="btn btn-gold shrink-0">Unduh Buku Kerja</a></div></div>
        </div>
      </section>

      <section className="bg-cream py-24">
        <div className="container-wide grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {principles.map((principle) => <div key={principle.title} className="border-t-2 border-gold pt-6"><principle.icon className="h-7 w-7 text-moss" strokeWidth={1.2} /><h3 className="mt-8 text-lg font-semibold leading-6 text-forest">{principle.title}</h3><p className="mt-3 text-sm leading-7 text-ink/65">{principle.text}</p></div>)}
        </div>
      </section>

      <CtaSection title="Keputusan modal dimulai dari angka yang berani diperiksa." description="Gunakan simulator untuk eksplorasi, buku kerja untuk dokumentasi, dan gerbang investasi untuk keputusan resmi." />
    </>
  );
}
