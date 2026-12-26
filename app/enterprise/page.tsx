import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, BadgeCheck, CloudCog, Cpu, Database, Fingerprint, GitBranch, Handshake, KeyRound, Layers3, LockKeyhole, Network, RefreshCcw, ShieldCheck, Users, WalletCards } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { CtaSection } from "@/components/cta-section";
import { EnterpriseExplorer } from "@/components/enterprise-explorer";

export const metadata: Metadata = { title: "Enterprise System", description: "Arsitektur enterprise system Padi Capital Group: aplikasi inti, data, integrasi, identitas, keamanan, dan roadmap implementasi." };

const architecture = [
  { icon: Layers3, title: "Experience layer", description: "Satu pintu masuk berbasis peran untuk dewan, manajemen, karyawan, dan mitra." },
  { icon: CloudCog, title: "Process layer", description: "ERP, EPM, HRIS, GRC, treasury, CRM, dan aliran kerja yang saling terhubung." },
  { icon: Database, title: "Data layer", description: "Master data, kualitas, katalog, lini riwayat, metrik, dan platform analitik." },
  { icon: Network, title: "Integration layer", description: "API dan event terkelola; bukan tumpukan sambungan point-to-point yang rapuh." },
  { icon: Fingerprint, title: "Trust layer", description: "Identitas, akses, kriptografi, pencatatan audit, dan keamanan siber sejak awal." },
];

const roadmap = [
  { phase: "0–3 bulan", title: "Arsitektur & tata kelola", tasks: ["Inventarisasi proses dan sistem", "Peta kewajiban regulasi", "Target operating model", "Standar data awal", "Roadmap dan business case"] },
  { phase: "4–9 bulan", title: "Fondasi minimum", tasks: ["Identity & access terpusat", "Konsolidasi keuangan", "Dokumen dan aliran persetujuan", "GRC dasar", "Data mart eksekutif"] },
  { phase: "10–18 bulan", title: "Integrasi inti", tasks: ["ERP/HCM bertahap", "Treasury dan EPM", "Integrasi unit usaha", "Otomatisasi kontrol", "Latihan pemulihan"] },
  { phase: "18 bulan+", title: "Optimasi & kecerdasan", tasks: ["Prediksi arus kas", "Analisis portofolio", "Skenario strategis", "Analitik berbasis AI berizin", "Perluasan internasional"] },
];

const principles = [
  { icon: KeyRound, title: "Zero trust", text: "Tidak ada kepercayaan implisit berdasarkan jaringan. Setiap akses diverifikasi." },
  { icon: GitBranch, title: "API-first", text: "Setiap kapabilitas inti dapat diintegrasikan melalui kontrak yang terdokumentasi." },
  { icon: RefreshCcw, title: "Resilience by design", text: "RTO, RPO, pencadangan, dan pemulihan diuji berdasarkan kritikalitas." },
  { icon: BadgeCheck, title: "Privacy by design", text: "Minimasi data, tujuan pemrosesan, retensi, dan hak subjek data diperhitungkan." },
];

export default function EnterprisePage() {
  return (
    <>
      <PageHero
        eyebrow="Enterprise System Management"
        title="Infrastruktur digital untuk satu Grup yang terhubung."
        description="Arsitektur yang menghubungkan keputusan induk dan pelaksanaan unit usaha—dengan standar bersama, otonomi proporsional, dan kontrol yang dapat diaudit."
        breadcrumb="Enterprise System"
      >
        <div className="grid gap-4 sm:grid-cols-3">
          {["Satu definisi data", "Satu identitas digital", "Satu peta risiko"].map((item, index) => <div key={item} className="flex items-center gap-3 rounded-xl bg-rice p-5 text-sm font-medium text-forest"><span className="text-xs text-gold-deep">0{index + 1}</span>{item}</div>)}
        </div>
      </PageHero>

      <section className="bg-cream py-24 md:py-32">
        <div className="container-wide">
          <SectionHeading eyebrow="Prinsip Arsitektur" title="Lima lapisan. Satu pengalaman kerja." description="Setiap lapisan memiliki kontrak, pemilik, dan metrik pelayanan yang jelas. Teknologi dipilih untuk memenuhi arsitektur—bukan sebaliknya." />
          <div className="mt-16 space-y-3">
            {architecture.map((layer, index) => (
              <div key={layer.title} className="group grid items-center gap-5 rounded-2xl border border-ink/10 bg-rice p-6 transition-colors hover:border-moss/40 md:grid-cols-[60px_1fr_1.2fr] md:p-8">
                <div className="flex items-center gap-3"><span className="text-xs font-bold text-gold-deep">0{index + 1}</span><layer.icon className="h-6 w-6 text-moss md:hidden" strokeWidth={1.4} /></div>
                <div className="flex items-center gap-5"><layer.icon className="hidden h-8 w-8 text-moss md:block" strokeWidth={1.2} /><h3 className="text-xl font-semibold capitalize tracking-[-0.025em] text-forest">{layer.title}</h3></div>
                <p className="text-sm leading-7 text-ink/65">{layer.description}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 flex items-start gap-3 text-[0.68rem] leading-5 text-ink/65"><ShieldCheck className="mt-0.5 h-4 w-4 shrink-0" /> Keamanan, kepatuhan, privasi, dan audit bukan modul tambahan; seluruh kontrol tersebut melekat pada setiap lapisan.</div>
        </div>
      </section>

      <section className="border-y border-ink/10 bg-rice py-24 md:py-32">
        <div className="container-wide">
          <SectionHeading eyebrow="Interactive Architecture" title="Jelajahi sistem dari keputusan hingga fondasi." description="Gunakan peta di bawah ini untuk memahami fungsi tiap lapisan dan kemampuan aplikasi yang perlu disiapkan." />
          <div className="mt-14"><EnterpriseExplorer /></div>
        </div>
      </section>

      <section className="bg-cream py-24 md:py-32">
        <div className="container-wide">
          <SectionHeading eyebrow="Group Capabilities" title="Layanan bersama yang dibeli, bukan direplikasi." description="Induk menyediakan kapabilitas yang lebih efisien bila dikelola terpusat. Unit usaha tetap memiliki otonomi atas keputusan operasionalnya." />
          <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {[
              { icon: WalletCards, title: "Kas & likuiditas", text: "Visibilitas kas harian, prediksi, dan kontrol komitmen lintas entitas." },
              { icon: Database, title: "Data & pelaporan", text: "Definisi metrik, master data, dan laporan yang konsisten antarunit." },
              { icon: ShieldCheck, title: "Risiko & kepatuhan", text: "Register risiko, kontrol, dan eskalasi yang dapat diaudit." },
              { icon: Users, title: "Talenta & kepemimpinan", text: "Blueprint peran, suksesi, dan pengembangan kapabilitas kunci." },
              { icon: Cpu, title: "Teknologi & keamanan", text: "Standar arsitektur, identitas, dan ketahanan yang seragam." },
              { icon: Handshake, title: "Kemitraan & pengadaan", text: "Seleksi vendor, kontrak, dan ketergantungan yang terkendali." },
            ].map((item) => (
              <article key={item.title} className="group rounded-2xl border border-ink/10 bg-rice p-7 transition-all duration-300 hover:-translate-y-1 hover:border-moss/40 hover:shadow-card">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-forest text-gold transition-colors duration-300 group-hover:bg-gold group-hover:text-forest">
                  <item.icon className="h-5 w-5" strokeWidth={1.5} />
                </span>
                <h3 className="mt-8 text-lg font-semibold text-forest">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-ink/65">{item.text}</p>
              </article>
            ))}
          </div>
          <p className="mt-6 text-[0.68rem] leading-5 text-ink/65">* Daftar ini adalah cakupan konseptual layanan bersama. Unit layanan, biaya, dan model pembiayaan ditetapkan setelah asesmen kebutuhan.</p>
        </div>
      </section>

      <section className="bg-forest-deep py-24 text-rice md:py-32">
        <div className="container-wide">
          <SectionHeading light eyebrow="Trust & Security" title="Keamanan menjadi bagian dari cara kerja." />
          <div className="mt-14 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {principles.map((principle) => <div key={principle.title}><principle.icon className="h-7 w-7 text-gold" strokeWidth={1.3} /><h3 className="mt-7 text-lg font-semibold">{principle.title}</h3><p className="mt-3 text-sm leading-7 text-rice/55">{principle.text}</p></div>)}
          </div>
          <div className="mt-16 grid gap-6 border-t border-rice/15 pt-10 md:grid-cols-[1fr_1.4fr]">
            <LockKeyhole className="h-8 w-8 text-gold" strokeWidth={1.2} />
            <div><h3 className="text-xl font-medium">Kontrol minimum sebelum produksi</h3><p className="mt-3 text-sm leading-7 text-rice/55">Autentikasi multifaktor untuk akses istimewa, pemisahan tugas, enkripsi data, pencadangan terpisah, pemantauan keamanan, pengeloaan vendor, pengujian penetrasi, serta prosedur respons insiden harus diuji—bukan hanya tercantum dalam dokumen.</p></div>
          </div>
        </div>
      </section>

      <section className="bg-cream py-24 md:py-32">
        <div className="container-wide">
          <SectionHeading eyebrow="Implementasi Bertahap" title="Bangun pondasi sebelum mengejar kecanggihan." description="Urutan dan cakupan final ditentukan dari hasil asesmen, tetapi prinsip utamanya tetap: standardisasi, integrasi, kontrol, baru optimasi." />
          <div className="mt-16 overflow-x-auto">
            <div className="grid min-w-[900px] grid-cols-4 gap-5">
              {roadmap.map((phase, index) => (
                <div key={phase.phase} className={`rounded-2xl border p-7 ${index === 0 ? "border-gold bg-gold/10" : "border-ink/10 bg-rice"}`}>
                  <p className="text-[0.62rem] font-bold uppercase tracking-[0.15em] text-moss">{phase.phase}</p>
                  <h3 className="mt-4 text-2xl font-medium tracking-[-0.03em] text-forest">{phase.title}</h3>
                  <ul className="mt-7 space-y-3 border-t border-ink/10 pt-6">{phase.tasks.map((task) => <li key={task} className="flex items-start gap-2 text-xs leading-5 text-ink/65"><span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-gold" />{task}</li>)}</ul>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-10 flex flex-col items-start justify-between gap-6 rounded-2xl bg-forest p-7 text-rice md:flex-row md:items-center md:p-9">
            <div><p className="text-[0.62rem] font-bold uppercase tracking-[0.15em] text-gold">Prinsip Investasi TI</p><p className="mt-2 max-w-2xl text-sm leading-7 text-rice/70">Setiap inisiatif harus memiliki pemilik proses, indikator nilai, total biaya kepemilikan, rencana adopsi, dan keputusan berhenti—bukan hanya spesifikasi teknis.</p></div>
            <Link href="/wawasan/satu-data-banyak-keputusan" className="btn btn-gold shrink-0">Baca Prinsip Data <ArrowRight className="h-4 w-4" /></Link>
          </div>
        </div>
      </section>

      <CtaSection title="Teknologi yang mempercepat keputusan, bukan menambah kompleksitas." description="Blueprint lengkap mencakup operating model, tata kelola data, keamanan, integrasi, pengadaan, dan indikator keberhasilan implementasi." />
    </>
  );
}
