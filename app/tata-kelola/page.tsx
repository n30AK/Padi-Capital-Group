import type { Metadata } from "next";
import { BookOpenCheck, FileCheck2, Flag, Landmark, LockKeyhole, MessageSquareWarning, ScanSearch, ShieldCheck, Users } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { CtaSection } from "@/components/cta-section";
import { governanceBodies } from "@/data/site";

export const metadata: Metadata = { title: "Tata Kelola", description: "Kerangka kepemilikan, pembagian wewenang, manajemen risiko, audit, etika, dan kepatuhan Padi Capital Group." };

const lines = [
  { number: "01", title: "Pengelola", description: "Unit usaha dan fungsi bisnis memiliki serta menjalankan risiko dalam aktivitas sehari-hari.", icon: Users },
  { number: "02", title: "Pengawas risiko", description: "Fungsi keuangan, hukum, kepatuhan, keamanan, dan manajemen risiko menetapkan panduan serta memantau.", icon: ShieldCheck },
  { number: "03", title: "Audit internal", description: "Memberikan penilaian independen atas desain dan efektivitas kontrol kepada organ yang berwenang.", icon: ScanSearch },
];

const policies = [
  { title: "Pedoman Tata Kelola Grup", code: "Polis GCG-01", description: "Pembagian peran, batas wewenang, matriks persetujuan, dan mekanisme eskalasi." },
  { title: "Kebijakan Manajemen Risiko", code: "Polis GCG-02", description: "Selera risiko, apetite investasi, profil risiko, kontrol, dan pelaporan insiden." },
  { title: "Kode Etik & Anti Penyuapan", code: "Polis GCG-03", description: "Sikap terhadap suap, gratifikasi, hadiah, sumbangan, konflik kepentingan, dan perizinan." },
  { title: "Kebijakan Transaksi Afiliasi", code: "Polis GCG-04", description: "Pengungkapan, penilaian kewajaran, persetujuan pihak bebas konflik, dan dokumentasi." },
  { title: "Kebijakan Whistleblowing", code: "Polis GCG-05", description: "Kanal pelaporan, kerahasiaan, perlindungan pelapor, investigasi, dan anti pembalasan." },
  { title: "Kebijakan Informasi & Data", code: "Polis GCG-06", description: "Klasifikasi informasi, akses, retensi, privasi, komunikasi, dan pengungkapan material." },
];

export default function GovernancePage() {
  return (
    <>
      <PageHero
        eyebrow="Tata Kelola"
        title="Kepercayaan yang dirancang, bukan diasumsikan."
        description="Struktur awal untuk memisahkan kepentingan, memperjelas kewenangan, dan memastikan bahwa keputusan penting dapat diawasi serta ditelusuri."
        breadcrumb="Tata Kelola"
      >
        <div className="flex items-start gap-4 rounded-xl border border-gold/40 bg-gold/10 p-5 text-xs leading-6 text-ink/65">
          <BookOpenCheck className="mt-0.5 h-5 w-5 shrink-0 text-moss" />
          <p><strong className="text-forest">Catatan perancangan:</strong> model ini disusun sebagai cetakan awal. Bentuk badan, komite, dan mekanisme pelaporan final harus disesuaikan dengan bentuk hukum, pemegang saham, sektor usaha, serta regulasi yang berlaku melalui penasihat korporasi Indonesia.</p>
        </div>
      </PageHero>

      <section className="bg-cream py-24 md:py-32">
        <div className="container-wide grid gap-14 lg:grid-cols-[.75fr_1.25fr]">
          <div>
            <p className="eyebrow text-moss">Arsitektur Organ</p>
            <h2 className="section-title mt-5 text-forest">Setiap peran punya batas. Setiap keputusan punya jejak.</h2>
            <p className="mt-7 text-base leading-8 text-ink/65">Mekanisme final mengikuti anggaran dasar, peraturan perusahaan, dan ketentuan hukum yang berlaku. Prinsip di bawah ini menjadi acuan penyusunannya.</p>
            <div className="mt-8 flex items-center gap-4 rounded-xl bg-rice p-5"><Landmark className="h-7 w-7 text-moss" strokeWidth={1.4} /><p className="text-xs leading-6 text-ink/65">RUPS: Rapat Umum Pemegang Saham</p></div>
          </div>
          <div className="divide-y divide-ink/10 border-y border-ink/10">
            {governanceBodies.map((body, index) => (
              <div key={body.title} className="grid gap-4 py-7 sm:grid-cols-[50px_1fr]">
                <span className="text-xs font-bold text-gold-deep">0{index + 1}</span>
                <div><p className="text-[0.62rem] font-bold uppercase tracking-[0.16em] text-moss">{body.level}</p><h3 className="mt-2 text-xl font-semibold text-forest">{body.title}</h3><p className="mt-2 text-sm leading-7 text-ink/65">{body.mandate}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-forest-deep py-24 text-rice md:py-32">
        <div className="container-wide">
          <SectionHeading light eyebrow="Three Lines Model" title="Pertahanan yang bekerja bersama." description="Model tiga lapis bukan tiga sekat. Komunikasi yang sehat membuat kontrol lebih cepat bekerja." />
          <div className="mt-16 grid gap-5 md:grid-cols-3">
            {lines.map((line) => (
              <div key={line.number} className="relative rounded-2xl border border-rice/15 bg-rice/[0.035] p-8">
                <span className="absolute right-7 top-7 font-display text-5xl font-light text-rice/10">{line.number}</span>
                <line.icon className="h-8 w-8 text-gold" strokeWidth={1.2} />
                <h3 className="mt-12 text-2xl font-medium tracking-[-0.03em]">{line.title}</h3>
                <p className="mt-3 text-sm leading-7 text-rice/55">{line.description}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 rounded-xl border border-gold/25 bg-gold/[0.06] p-6 text-sm leading-7 text-rice/65"><strong className="text-gold">Prinsip eskalasi:</strong> isu yang berdampak material tidak boleh berhenti pada satu lapis. Jalur pelaporan, waktu respons, dan pihak penerima harus ditetapkan sebelum insiden terjadi.</div>
        </div>
      </section>

      <section className="bg-cream py-24 md:py-32">
        <div className="container-wide grid gap-14 lg:grid-cols-[1fr_1.25fr] lg:gap-24">
          <div>
            <p className="eyebrow text-moss">Kebijakan Fondasi</p>
            <h2 className="section-title mt-5 text-forest">Dokumen hidup, bukan pajangan.</h2>
            <p className="mt-7 text-base leading-8 text-ink/65">Setiap kebijakan memiliki pemilik, versi, tanggal berlaku, kewajiban sosialisasi, indikator pelanggaran, dan jadwal peninjauan berkala.</p>
            <div className="mt-8 flex gap-4"><FileCheck2 className="mt-1 h-6 w-6 shrink-0 text-moss" /><p className="text-sm leading-7 text-ink/65">Status seluruh dokumen pada situs ini: <strong className="text-forest">belum ditetapkan</strong>. Daftar di samping adalah cakupan minimum untuk penyusunan.</p></div>
          </div>
          <div className="divide-y divide-ink/10 border-y border-ink/10">
            {policies.map((policy) => <div key={policy.code} className="grid gap-2 py-6 sm:grid-cols-[150px_1fr]"><span className="text-[0.62rem] font-bold uppercase tracking-[0.13em] text-moss">{policy.code}</span><div><h3 className="font-semibold text-forest">{policy.title}</h3><p className="mt-1 text-sm leading-6 text-ink/65">{policy.description}</p></div></div>)}
          </div>
        </div>
      </section>

      <section className="bg-rice py-24">
        <div className="container-wide grid gap-10 md:grid-cols-3">
          {[
            { icon: Flag, title: "Berani mengangkat isu", text: "Setiap pihak memiliki jalur untuk melaporkan dugaan pelanggaran secara aman dan dapat dipercaya." },
            { icon: LockKeyhole, title: "Identitas dilindungi", text: "Akses terhadap laporan dibatasi; kerahasiaan dijaga sepanjang proses hukum mengizinkan." },
            { icon: MessageSquareWarning, title: "Tanpa pembalasan", text: "Pelaporan dengan itikad baik tidak boleh menimbulkan tekanan atau tindakan balasan." },
          ].map((item) => <div key={item.title} className="border-t-2 border-gold pt-7"><item.icon className="h-7 w-7 text-moss" strokeWidth={1.3} /><h3 className="mt-9 text-xl font-semibold text-forest">{item.title}</h3><p className="mt-3 text-sm leading-7 text-ink/65">{item.text}</p></div>)}
        </div>
      </section>

      <CtaSection title="Integritas harus bekerja pada hari yang sulit." description="Kanal pelaporan, kontak sekretaris perusahaan, dan prosedur investigasi akan diaktifkan setelah struktur resmi ditetapkan." />
    </>
  );
}
