import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, Check, CircleDollarSign, Filter, Landmark, Scale, SearchCheck, ShieldCheck } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { CtaSection } from "@/components/cta-section";
import { portfolioSectors } from "@/data/site";
import { PortfolioShowcase } from "@/components/portfolio-showcase";

export const metadata: Metadata = { title: "Portofolio & Investasi", description: "Pendekatan modal, hipotesis sektor, proses investasi, dan penjaga risiko Padi Capital Group." };

const stages = [
  { number: "01", title: "Saring", description: "Kesesuaian dengan mandat, ukuran investasi, kemampuan Grup, dan aturan konflik kepentingan." },
  { number: "02", title: "Pahami", description: "Asesmen komersial, keuangan, legal, pajak, operasional, SDM, teknologi, dan keberlanjutan." },
  { number: "03", title: "Uji", description: "Skenario dan stres uji atas arus kas, leverage, dividen, nilai terminal, dan risiko penurunan." },
  { number: "04", title: "Setujui", description: "Keputusan sesuai batas wewenang dengan catatan kondisi, risiko, dan hak pengawasan yang jelas." },
  { number: "05", title: "Bangun Nilai", description: "Rencana 100 hari, pemilik inisiatif, target kinerja, dan tindakan mitigasi sejak penutupan." },
  { number: "06", title: "Tinjau atau Keluar", description: "Evaluasi berkala berbasis tesis awal; keputusan mempertahankan, menambah, atau keluar tetap objektif." },
];

const guardrails = [
  { title: "Tidak ada keputusan tanpa pemilik risiko", description: "Setiap risiko material memiliki penanggung jawab, indikator, dan rencana respons." },
  { title: "Neraca Grup didahulukan", description: "Ambisi pertumbuhan tidak boleh mengorbankan likuiditas dan kemampuan bertahan." },
  { title: "Sinergi dihitung konservatif", description: "Hanya manfaat yang dapat ditindaklanjuti dan dimiliki yang dimasukkan ke dalam kasus investasi." },
  { title: "Konflik kepentingan dinyatakan", description: "Pihak yang berkonflik tidak mengambil peran dalam penilaian atau persetujuan." },
];

export default function PortfolioPage() {
  return (
    <>
      <PageHero
        eyebrow="Modal & Portofolio"
        title="Keberanian memilih. Kedewasaan mengelola."
        description="Setiap alokasi modal harus menjawab tiga pertanyaan: mengapa kami, mengapa sekarang, dan bagaimana nilai akan dilindungi serta dibangun."
        breadcrumb="Portofolio"
      >
        <div className="flex flex-wrap gap-3">
          {["Mandat jelas", "Tahapan persetujuan", "Kepemilikan aktif", "Jalur keluar dipikirkan sejak awal"].map((tag) => (
            <span key={tag} className="inline-flex items-center gap-2 rounded-full border border-forest/15 px-4 py-2 text-xs font-medium text-forest"><Check className="h-3.5 w-3.5 text-moss" />{tag}</span>
          ))}
        </div>
      </PageHero>

      <section className="bg-cream py-24 md:py-32">
        <div className="container-wide">
          <SectionHeading
            eyebrow="Hipotesis Awal"
            title="Tiga arena. Satu standar kehati-hatian."
            description="Sektor berikut bukan janji investasi. Mereka adalah kawasan riset awal yang akan diuji terhadap keunggulan kompetitif, kondisi pasar, dan kapasitas eksekusi Grup."
          />
          <div className="mt-14"><PortfolioShowcase /></div>
          <div className="mt-14 space-y-6">
            {portfolioSectors.map((sector, index) => (
              <article key={sector.id} id={sector.id} className="scroll-mt-32 overflow-hidden rounded-2xl border border-ink/10 bg-rice">
                <div className="grid lg:grid-cols-[.8fr_1.2fr]">
                  <div className="border-b border-ink/10 p-8 md:p-12 lg:border-b-0 lg:border-r">
                    <span className="text-xs font-bold text-gold-deep">SEKTOR 0{index + 1}</span>
                    <p className="mt-10 text-[0.62rem] font-bold uppercase tracking-[0.17em] text-moss">{sector.subtitle}</p>
                    <h2 className="mt-3 text-3xl font-medium tracking-[-0.04em] text-forest md:text-4xl">{sector.title}</h2>
                    <div className="mt-8 flex flex-wrap gap-2">
                      {sector.themes.map((theme) => <span key={theme} className="rounded-full border border-forest/15 px-3 py-1.5 text-[0.68rem] text-forest/70">{theme}</span>)}
                    </div>
                  </div>
                  <div className="flex flex-col justify-between p-8 md:p-12">
                    <div>
                      <p className="text-lg leading-8 text-ink/75">{sector.description}</p>
                      <div className="mt-8 border-l-2 border-gold pl-5">
                        <p className="text-[0.62rem] font-bold uppercase tracking-[0.17em] text-moss">Tesis Investasi yang Diuji</p>
                        <p className="mt-2 text-sm leading-7 text-ink/65">{sector.thesis}</p>
                      </div>
                    </div>
                    <p className="mt-10 text-[0.65rem] leading-5 text-ink/65">Belum merupakan penawaran efek, komitmen investasi, atau pernyataan kepemilikan.</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-forest-deep py-24 text-rice md:py-36">
        <div className="container-wide">
          <SectionHeading light eyebrow="Proses Investasi" title="Enam gerbang. Satu jejak keputusan." description="Tahapan dapat disederhanakan untuk ukuran tertentu, tetapi prinsip dokumentasi dan pengawasan tetap berlaku." />
          <div className="mt-16 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {stages.map((stage) => (
              <div key={stage.number} className="border-t border-rice/20 pt-6">
                <div className="flex items-center justify-between"><span className="font-display text-sm text-gold">{stage.number}</span><ArrowRight className="h-4 w-4 text-rice/30" /></div>
                <h3 className="mt-8 text-2xl font-medium tracking-[-0.03em]">{stage.title}</h3>
                <p className="mt-3 text-sm leading-7 text-rice/55">{stage.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-cream py-24 md:py-32">
        <div className="container-wide grid gap-16 lg:grid-cols-[.8fr_1.2fr]">
          <div>
            <p className="eyebrow text-moss">Arsitektur Modal</p>
            <h2 className="section-title mt-5 text-forest">Dana tumbuh dari likuiditas, bukan dari ilusi pertumbuhan.</h2>
            <p className="mt-7 text-base leading-8 text-ink/65">Rencana keuangan induk harus menopang operasional, komitmen modal, ekspansi, dan guncangan pasar. Setiap unit usaha dinilai berdasarkan kontribusinya terhadap kesehatan keuangan Grup secara keseluruhan.</p>
            <div className="mt-9 space-y-4">
              {[
                { icon: Landmark, title: "Kas & likuiditas terpusat", text: "Visibilitas dan kebijakan kas yang konsisten." },
                { icon: CircleDollarSign, title: "Anggaran berbasis skenario", text: "Rencana dasar, tekanan, dan peluang." },
                { icon: Scale, title: "Leverage sesuai kemampuan", text: "Bukan semaksimal kemampuan meminjam." },
              ].map((item) => (
                <div key={item.title} className="flex gap-4 border-t border-ink/10 pt-5"><item.icon className="mt-1 h-5 w-5 shrink-0 text-moss" strokeWidth={1.5} /><div><h3 className="text-sm font-semibold text-forest">{item.title}</h3><p className="mt-1 text-xs leading-6 text-ink/65">{item.text}</p></div></div>
              ))}
            </div>
          </div>
          <div className="overflow-hidden rounded-2xl border border-ink/10 bg-rice">
            <div className="flex items-center gap-3 border-b border-ink/10 p-6 md:p-8"><SearchCheck className="h-5 w-5 text-moss" /><h3 className="font-display text-lg font-semibold text-forest">Lima pertanyaan sebelum mengucap “ya”</h3></div>
            {[
              "Apakah keunggulan dapat dipertahankan ketika kondisi pasar memburuk?",
              "Apakah manajemen, budaya, dan tata kelola dapat diajak tumbuh bersama?",
              "Apakah arus kas mendukung rencana tanpa asumsi yang terlalu optimistis?",
              "Apakah risiko terburuk masih berada di dalam kemampuan Grup?",
              "Apakah keputusan ini lebih baik daripada alternatif penggunaan modal lain?",
            ].map((question, index) => (
              <div key={question} className="flex gap-5 border-b border-ink/10 p-6 last:border-0 md:p-8"><span className="font-display text-sm text-gold-deep">0{index + 1}</span><p className="text-sm leading-7 text-ink/70">{question}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-rice py-20">
        <div className="container-wide">
          <div className="flex flex-col items-start justify-between gap-7 rounded-2xl bg-forest-deep p-8 text-rice md:flex-row md:items-center md:p-10">
            <div><p className="eyebrow text-gold">Capital Planner</p><h2 className="mt-3 text-2xl font-medium tracking-[-0.03em] md:text-3xl">Uji saldo, komitmen, dan cadangan Anda.</h2><p className="mt-3 max-w-2xl text-sm leading-7 text-rice/65">Gunakan simulator 12 bulan dan unduh buku kerja untuk mendokumentasikan asumsi sebelum keputusan investasi.</p></div>
            <Link href="/perencanaan-modal#simulator" className="btn btn-gold shrink-0">Buka Simulator <ArrowRight className="h-4 w-4" /></Link>
          </div>
        </div>
      </section>

      <section className="bg-rice pb-24">
        <div className="container-wide">
          <div className="flex items-center gap-4"><ShieldCheck className="h-8 w-8 text-moss" strokeWidth={1.2} /><div><p className="eyebrow text-moss">Penjaga Risiko</p><h2 className="mt-2 text-3xl font-medium tracking-[-0.04em] text-forest">Empat pagar yang tidak dilewati.</h2></div></div>
          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {guardrails.map((item) => <div key={item.title} className="border-t border-forest/20 pt-6"><Filter className="h-5 w-5 text-gold" /><h3 className="mt-6 text-base font-semibold leading-6 text-forest">{item.title}</h3><p className="mt-3 text-sm leading-6 text-ink/65">{item.description}</p></div>)}
          </div>
        </div>
      </section>

      <CtaSection title="Peluang dinilai dengan terbuka. Risiko dibahas dengan jujur." description="Gunakan kanal resmi untuk menyampaikan proposal. Setiap proposal akan melalui proses penyaringan dan tidak otomatis diterima." />
    </>
  );
}
