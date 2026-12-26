import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, CheckCircle2, FileText, Flag, ListChecks } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { ImplementationTracker } from "@/components/implementation-tracker";
import { CtaSection } from "@/components/cta-section";
import { enterpriseEpics, implementationPhases, implementationTemplates, readinessGates } from "@/data/implementation";
import { documentSlugFromPath } from "@/lib/documents";

export const metadata: Metadata = { title: "Pusat Implementasi", description: "Action plan 90 hari, gerbang kesiapan, template tata kelola, investasi, dan backlog MVP enterprise Padi Capital Group." };

export default function ImplementationPage() {
  return (
    <>
      <PageHero eyebrow="Pusat Implementasi" title="Dari blueprint menjadi keputusan yang terverifikasi." description="Ruang kerja untuk mengubah konsep menjadi langkah 90 hari: pemilik jelas, bukti penerimaan, gerbang kesiapan, dan template yang dapat langsung digunakan." breadcrumb="Implementasi">
        <div className="grid gap-4 sm:grid-cols-4">
          {["12 minggu", "20 aktivitas", "4 gerbang", "3 paket template"].map((item, index) => <div key={item} className="rounded-xl bg-rice p-5"><span className="text-xs text-gold-deep">0{index + 1}</span><p className="mt-3 font-display text-lg font-semibold text-forest">{item}</p></div>)}
        </div>
      </PageHero>

      <section className="bg-cream py-24 md:py-32">
        <div className="container-wide">
          <SectionHeading eyebrow="Action Plan" title="Empat fase. Satu peta pertanggungjawaban." description="Setiap fase menghasilkan bukti, bukan sekadar keputusan bahwa pekerjaan telah dilakukan." />
          <div className="mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {implementationPhases.map((phase) => (
              <article key={phase.id} id={phase.id} className="scroll-mt-32 rounded-2xl border border-ink/10 bg-rice p-7">
                <div className="flex items-center justify-between"><span className="font-display text-sm font-semibold text-gold-deep">{phase.number}</span><span className="text-[0.6rem] font-bold uppercase tracking-[0.13em] text-moss">{phase.weeks}</span></div>
                <h3 className="mt-12 text-2xl font-medium tracking-[-0.03em] text-forest">{phase.title}</h3>
                <p className="mt-3 text-sm leading-7 text-ink/65">{phase.outcome}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="checklist" className="scroll-mt-20 border-y border-ink/10 bg-rice py-20 md:py-28">
        <div className="container-wide">
          <div className="mb-10 flex items-center gap-4"><ListChecks className="h-8 w-8 text-moss" strokeWidth={1.2} /><div><p className="eyebrow text-moss">Interactive Checklist</p><h2 className="mt-2 text-3xl font-medium tracking-[-0.04em] text-forest">Mulai dari aktivitas yang paling menentukan.</h2></div></div>
          <ImplementationTracker />
        </div>
      </section>

      <section className="bg-forest-deep py-24 text-rice md:py-32">
        <div className="container-wide">
          <SectionHeading light eyebrow="Readiness Gates" title="Tidak semua harus siap. Semua harus jujur." description="Gerbang membedakan kesiapan untuk melanjutkan dengan kewajiban menghentikan pekerjaan yang belum layak. Isu terbuka dicatat, bukan disamarkan." />
          <div className="mt-16 grid gap-5 md:grid-cols-2">
            {readinessGates.map((gate) => <div key={gate.id} className="rounded-2xl border border-rice/15 bg-rice/[0.035] p-7 md:p-9"><Flag className="h-6 w-6 text-gold" strokeWidth={1.4} /><h3 className="mt-9 text-xl font-semibold">{gate.title}</h3><ul className="mt-6 space-y-4 border-t border-rice/15 pt-6">{gate.criteria.map((criterion) => <li key={criterion} className="flex items-start gap-3 text-sm leading-6 text-rice/65"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold" />{criterion}</li>)}</ul></div>)}
          </div>
        </div>
      </section>

      <section className="bg-cream py-24 md:py-32">
        <div className="container-wide">
          <SectionHeading eyebrow="Enterprise MVP" title="Delapan epic. Kontrol sejak rilis pertama." description="Buka setiap epic untuk melihat cerita pengguna dan kriteria penerimaan. Backlog lengkap tersedia pada dokumen implementasi." />
          <div className="mt-14 divide-y divide-ink/10 border-y border-ink/10">
            {enterpriseEpics.map((epic) => (
              <details key={epic.id} className="group">
                <summary className="flex cursor-pointer list-none items-center gap-4 py-6 md:gap-8 [&::-webkit-details-marker]:hidden">
                  <span className="text-xs font-bold text-gold-deep">{epic.id}</span>
                  <span className="flex-1 text-xl font-semibold text-forest md:text-2xl">{epic.title}</span>
                  <span className="rounded-full border border-forest/15 px-3 py-1 text-[0.6rem] font-bold uppercase tracking-[0.1em] text-moss">{epic.priority}</span>
                  <span className="grid h-8 w-8 place-items-center rounded-full border border-forest/15 text-forest transition-transform group-open:rotate-45"><span className="text-xl leading-none">+</span></span>
                </summary>
                <div className="grid gap-8 pb-8 md:grid-cols-[1fr_1fr] md:pl-14">
                  <ul className="grid gap-3 sm:grid-cols-2">{epic.stories.map((story) => <li key={story} className="rounded-lg bg-rice px-4 py-3 text-xs leading-5 text-ink/65">{story}</li>)}</ul>
                  <div className="border-l-2 border-gold pl-5"><p className="text-[0.62rem] font-bold uppercase tracking-[0.13em] text-moss">Acceptance criteria</p><p className="mt-3 text-sm leading-7 text-ink/65">{epic.acceptance}</p></div>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-rice py-24">
        <div className="container-wide">
          <SectionHeading eyebrow="Working Templates" title="Dokumen yang siap dipakai, bukan sekadar dibaca." />
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {implementationTemplates.map((template) => <Link key={template.code} href={`/dokumen/${documentSlugFromPath(template.file)}`} className="group flex flex-col rounded-2xl border border-ink/10 bg-cream p-7 transition-colors hover:border-moss/40"><div className="flex items-center justify-between"><FileText className="h-7 w-7 text-moss" strokeWidth={1.2} /><span className="text-[0.6rem] font-bold tracking-[0.12em] text-gold-deep">{template.code}</span></div><h3 className="mt-10 text-xl font-semibold text-forest">{template.title}</h3><p className="mt-3 flex-1 text-sm leading-7 text-ink/65">{template.description}</p><span className="link-arrow mt-6 text-forest">Baca dokumen <ArrowRight className="h-4 w-4" /></span></Link>)}
          </div>
          <div className="mt-10 flex flex-col items-start justify-between gap-5 rounded-2xl bg-forest p-7 text-rice md:flex-row md:items-center"><p className="max-w-2xl text-sm leading-7 text-rice/65">Dokumen kerja berada dalam repositori. Untuk penggunaan rapat, salin isinya ke dokumen terkendali, tetapkan pemilik dan versi, lalu simpan bukti persetujuan sesuai klasifikasi informasi.</p><a href="#checklist" className="link-arrow shrink-0 text-gold">Buka checklist <ArrowRight className="h-4 w-4" /></a></div>
        </div>
      </section>

      <CtaSection title="Kesiapan dibuktikan dengan dokumen, bukan dengan kecepatan mengumumkan." description="Gunakan pusat ini sebagai titik awal steering committee dan sesuaikan setiap aktivitas dengan keputusan perusahaan." />
    </>
  );
}
