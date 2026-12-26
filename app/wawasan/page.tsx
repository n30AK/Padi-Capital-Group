import Link from "next/link";
import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { CtaSection } from "@/components/cta-section";
import { insights } from "@/data/site";
import { DocumentLibrary } from "@/components/document-library";

export const metadata: Metadata = { title: "Wawasan & Blueprint", description: "Ringkasan pemikiran strategis dan pustaka dokumen perencanaan Padi Capital Group." };

export default function InsightsPage() {
  return (
    <>
      <PageHero eyebrow="Pustaka & Wawasan" title="Kerangka berpikir yang terbuka untuk diuji." description="Ringkasan konsep perusahaan dan dokumen perencanaan yang menjadi dasar pengembangan Grup serta ekosistem digitalnya." breadcrumb="Wawasan" />
      <section className="bg-cream py-24 md:py-32">
        <div className="container-wide">
          <SectionHeading eyebrow="Blueprint Repository" title="Delapan dokumen. Satu arah." description="Baca langsung di website atau unduh versi Markdown. Setiap dokumen dapat dikembangkan bersama pemangku kepentingan." action={<Link href="/dokumen" className="link-arrow text-forest">Semua dokumen <ArrowUpRight className="h-4 w-4" /></Link>} />
          <div className="mt-14"><DocumentLibrary /></div>
        </div>
      </section>
      <section className="border-y border-ink/10 bg-rice py-24 md:py-32">
        <div className="container-wide">
          <SectionHeading eyebrow="Editorial Konsep" title="Catatan untuk pengambil keputusan." />
          <div className="mt-14 divide-y divide-ink/10 border-y border-ink/10">
            {insights.map((insight) => (
              <Link key={insight.slug} href={`/wawasan/${insight.slug}`} className="group grid gap-5 py-9 md:grid-cols-[160px_1fr_1.1fr_40px] md:items-center">
                <div><p className="text-[0.62rem] font-bold uppercase tracking-[0.15em] text-moss">{insight.category}</p><p className="mt-2 text-xs text-ink/65">{insight.date} · {insight.readTime}</p></div>
                <h2 className="text-2xl font-medium tracking-[-0.03em] text-forest md:text-3xl">{insight.title}</h2>
                <p className="text-sm leading-7 text-ink/65">{insight.excerpt}</p>
                <span className="hidden h-10 w-10 place-items-center rounded-full border border-forest/15 transition-colors group-hover:bg-forest group-hover:text-rice md:grid"><ArrowUpRight className="h-4 w-4" /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <CtaSection title="Dokumen terbaik adalah dokumen yang terus diuji oleh realitas." description="Gunakan materi ini sebagai awal kerja bersama, bukan sebagai pengganti asesmen profesional." />
    </>
  );
}
