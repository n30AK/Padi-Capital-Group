import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Download, FileText } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { DocumentLibrary } from "@/components/document-library";
import { CtaSection } from "@/components/cta-section";
import { withBasePath } from "@/lib/paths";

export const metadata: Metadata = { title: "Pustaka Dokumen", description: "Seluruh dokumen blueprint, implementasi, tata kelola, enterprise system, keuangan, dan desain Padi Capital Group." };

export default function DocumentsPage() {
  return (
    <>
      <PageHero eyebrow="Document Library" title="Satu pustaka. Semua keputusan dapat ditelusuri." description="Baca dokumen langsung di website atau unduh versi Markdown. Setiap dokumen memiliki pemilik konsep, versi, status, dan rujukan yang jelas." breadcrumb="Dokumen">
        <div className="flex flex-wrap gap-3">
          <a href={withBasePath("/padi-capital-group-blueprint.zip")} download className="btn btn-primary"><Download className="h-4 w-4" /> Unduh Paket Lengkap</a>
          <Link href="/wawasan" className="btn border border-forest/20 text-forest">Lihat Wawasan Editorial <ArrowUpRight className="h-4 w-4" /></Link>
        </div>
      </PageHero>
      <section className="bg-cream py-16 md:py-24">
        <div className="container-wide">
          <div className="mb-10 flex items-center gap-3 rounded-xl bg-rice p-5 text-xs leading-6 text-ink/65"><FileText className="h-5 w-5 shrink-0 text-moss" /><p>Dokumen merupakan cetakan kerja proposal. Gunakan salinan terkendali untuk rapat dan sesuaikan dengan validasi hukum, keuangan, pajak, serta ketentuan yurisdiksi terkait.</p></div>
          <DocumentLibrary />
        </div>
      </section>
      <CtaSection title="Dokumen yang dapat dibaca, diuji, dan diperbarui bersama." />
    </>
  );
}
