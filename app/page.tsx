import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, CircleDot, Eye, Gauge, Handshake, Scale, ShieldCheck, Sprout, Users, WalletCards } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { CtaSection } from "@/components/cta-section";
import { strategicPillars, values } from "@/data/site";
import { PortfolioShowcase } from "@/components/portfolio-showcase";
import { imageSrc } from "@/lib/paths";

export default function HomePage() {
  return (
    <>
      <section className="grain relative flex min-h-[720px] items-end overflow-hidden bg-forest-deep text-rice lg:h-[92svh] lg:min-h-[780px]">
        <Image
          src={imageSrc("/images/hero-terraces.jpg")}
          alt="Teras sawah Indonesia saat matahari terbit"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-deep via-forest-deep/50 to-forest-deep/25" />
        <div className="absolute inset-0 bg-gradient-to-r from-forest-deep/80 via-forest-deep/25 to-transparent" />
        <div className="container-wide relative z-10 pb-12 pt-36 md:pb-16 md:pt-44">
          <div className="max-w-5xl animate-fade-up">
            <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-rice/20 bg-forest-deep/20 px-4 py-2 backdrop-blur-md">
              <span className="h-1.5 w-1.5 rounded-full bg-gold" />
              <span className="text-[0.62rem] font-bold uppercase tracking-[0.19em] text-rice/85">Profil Perusahaan · 2026–2030</span>
            </div>
            <h1 className="display-title max-w-5xl">
              Membina perusahaan.
              <br />
              Memajukan <span className="text-gold-light">Indonesia.</span>
            </h1>
            <div className="mt-8 flex max-w-4xl flex-col gap-8 md:flex-row md:items-end md:justify-between">
              <p className="max-w-xl text-base leading-7 text-rice/75 md:text-lg md:leading-8">
                Padi Capital Group dirancang sebagai perusahaan induk yang memadukan modal, kemampuan, dan tata kelola—untuk membangun kekuatan nasional yang berdaya bersaing secara internasional.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link href="/profil" className="btn btn-gold">
                  Kenali Grup <ArrowRight className="h-4 w-4" />
                </Link>
                <Link href="/portofolio" className="btn border-rice/30 text-rice hover:bg-rice hover:text-forest">
                  Arah Portofolio <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
          <div className="mt-14 grid grid-cols-1 border-t border-rice/20 pt-6 sm:grid-cols-2 md:mt-20 lg:grid-cols-4">
            {[
              { icon: CircleDot, label: "Portofolio terkurasi", note: "Modal dengan disiplin" },
              { icon: ShieldCheck, label: "Tata kelola terpadu", note: "Kepercayaan sebagai fondasi" },
              { icon: WalletCards, label: "Perencanaan ketat", note: "Kas dan skenario tekanan" },
              { icon: Sprout, label: "Dampak terukur", note: "Nilai untuk jangka panjang" },
            ].map((item) => (
              <div key={item.label} className="flex items-start gap-3 border-rice/15 py-4 sm:border-r sm:px-6 sm:first:pl-0 sm:last:border-0">
                <item.icon className="mt-0.5 h-5 w-5 text-gold" strokeWidth={1.5} />
                <div>
                  <p className="text-xs font-bold">{item.label}</p>
                  <p className="mt-1 text-[0.68rem] text-rice/55">{item.note}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-rice py-24 md:py-32">
        <div className="container-wide">
          <SectionHeading
            eyebrow="01 / Model Grup"
            title={
              <>
                Satu arah. Tiga pilar
                <br />
                yang saling menguatkan.
              </>
            }
            description="Portofolio tidak dikelola sebagai kumpulan aset yang berdiri sendiri, tetapi sebagai satu kesatuan keputusan, kemampuan, dan nilai."
          />
          <div className="mt-16 grid gap-5 lg:grid-cols-3">
            {strategicPillars.map((pillar) => (
              <article key={pillar.number} className="group relative overflow-hidden rounded-2xl border border-ink/10 bg-cream p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-card md:p-9">
                <div className="flex items-start justify-between">
                  <span className="font-display text-sm font-semibold text-gold-deep">{pillar.number}</span>
                  <ArrowUpRight className="h-5 w-5 text-moss transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
                </div>
                <p className="mt-16 text-[0.62rem] font-bold uppercase tracking-[0.17em] text-moss">{pillar.english}</p>
                <h3 className="card-title mt-3 text-forest">{pillar.title}</h3>
                <p className="mt-5 text-sm leading-7 text-ink/65">{pillar.description}</p>
                <ul className="mt-8 space-y-3 border-t border-ink/10 pt-6">
                  {pillar.capabilities.map((capability) => (
                    <li key={capability} className="flex items-center gap-3 text-xs text-ink/65">
                      <span className="h-1 w-1 rounded-full bg-gold" /> {capability}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <div className="mt-20 border-t border-ink/10 pt-12">
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <h3 className="max-w-xl text-2xl font-medium tracking-[-0.03em] text-forest md:text-3xl">
                Empat prinsip yang menahan kompleksitas.
              </h3>
              <p className="max-w-sm text-xs leading-6 text-ink/65">
                Berlaku untuk setiap keputusan induk dan unit usaha—bukan slogan, tetapi kriteria penilaian.
              </p>
            </div>
            <div className="mt-10 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { icon: Scale, title: "Tata kelola lebih dulu", text: "Setiap keputusan besar punya pemilik, dasar pertimbangan, dan jejak yang dapat diperiksa." },
                { icon: WalletCards, title: "Modal dengan disiplin", text: "Alokasi mengikuti tesis dan kemampuan menahan risiko, bukan momentum pasar." },
                { icon: Gauge, title: "Operasi yang terukur", text: "Kinerja dinilai dari arus kas, kualitas eksekusi, dan risiko—bukan hanya pertumbuhan." },
                { icon: Users, title: "Manusia sebagai penggerak", text: "Kepemimpinan, budaya, dan kapabilitas menentukan daya tahan Grup dalam jangka panjang." },
              ].map((item, index) => (
                <div key={item.title} className="group">
                  <div className="flex items-center justify-between">
                    <span className="grid h-11 w-11 place-items-center rounded-full border border-forest/15 bg-cream text-forest transition-colors duration-300 group-hover:border-gold group-hover:bg-gold/15">
                      <item.icon className="h-5 w-5" strokeWidth={1.5} />
                    </span>
                    <span className="font-display text-xs font-semibold text-gold-deep">0{index + 1}</span>
                  </div>
                  <h4 className="mt-6 text-base font-semibold text-forest">{item.title}</h4>
                  <p className="mt-3 text-sm leading-6 text-ink/65">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="sektor" className="bg-cream py-24 md:py-36">
        <div className="container-wide">
          <SectionHeading
            eyebrow="02 / Arah Portofolio"
            title="Fokus yang luas. Keputusan yang sempit."
            description="Tiga arena menjadi hipotesis awal untuk riset. Keputusan masuk tetap tunduk pada kelayakan, tata kelola, serta keselarasan dengan kemampuan Grup."
            action={
              <Link href="/portofolio" className="link-arrow text-forest">
                Lihat pendekatan investasi <ArrowRight className="h-4 w-4" />
              </Link>
            }
          />
          <div className="mt-14"><PortfolioShowcase showLink /></div>
          <p className="mt-5 text-[0.68rem] leading-5 text-ink/65">* Kawasan sektor merupakan arah analisis konseptual, bukan pengumuman investasi atau daftar anak usaha yang telah dimiliki.</p>
        </div>
      </section>

      <section className="bg-rice py-24 md:py-32">
        <div className="container-wide grid gap-14 lg:grid-cols-[1fr_1fr] lg:items-center lg:gap-20">
          <div className="relative">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem]">
              <Image src={imageSrc("/images/leadership.jpg")} alt="Ruang rapat korporat modern bernuansa hijau" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
            </div>
            <div className="absolute -bottom-8 -right-3 max-w-[260px] rounded-2xl bg-gold p-6 text-forest shadow-float md:-right-8 md:max-w-xs md:p-8">
              <ShieldCheck className="h-7 w-7" strokeWidth={1.5} />
              <p className="mt-6 font-display text-xl font-medium leading-tight tracking-[-0.03em]">Kepercayaan dibangun oleh kebiasaan kerja, bukan hanya niat.</p>
            </div>
          </div>
          <div className="lg:pl-8">
            <p className="eyebrow text-moss">03 / Tata Kelola</p>
            <h2 className="section-title mt-5 text-forest">Wewenang jelas. Akuntabilitas terlihat.</h2>
            <p className="body-large mt-6 text-ink/65">
              Setiap keputusan besar memiliki pemilik, dasar analisis, batas kewenangan, dan jejak persetujuan. Kombinasi ini melindungi perusahaan sekaligus mempercepat eksekusi yang sehat.
            </p>
            <div className="mt-8 space-y-5">
              {["Pemisahan pengawasan dan pengelolaan", "Kewaspadaan terhadap konflik kepentingan", "Audit internal yang independen", "Pelaporan risiko tanpa hambatan"].map((item, index) => (
                <div key={item} className="flex items-center gap-4 border-b border-ink/10 pb-5">
                  <span className="text-[0.62rem] font-bold text-gold-deep">0{index + 1}</span>
                  <span className="text-sm font-medium text-forest">{item}</span>
                </div>
              ))}
            </div>
            <Link href="/tata-kelola" className="link-arrow mt-8 text-forest">Baca kerangka tata kelola <ArrowRight className="h-4 w-4" /></Link>
          </div>
        </div>
      </section>

      <section id="kemitraan" className="border-y border-ink/10 bg-cream py-14 md:py-16">
        <div className="container-wide">
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <p className="eyebrow text-moss">Prinsip Kemitraan</p>
            <p className="text-xs leading-6 text-ink/65">Cara Grup bekerja dengan pemegang saham, mitra strategis, dan pemasok.</p>
          </div>
          <div className="mt-8 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: Scale, label: "Tata kelola", text: "Aturan main yang jelas sejak awal." },
              { icon: Eye, label: "Transparansi", text: "Laporan yang dapat diperiksa." },
              { icon: Handshake, label: "Jangka panjang", text: "Nilai dibangun, bukan diperas." },
              { icon: Sprout, label: "Dampak terukur", text: "Manfaat ekonomi dan sosial." },
            ].map((item) => (
              <div key={item.label} className="flex items-start gap-3 border-t border-ink/10 pt-5">
                <item.icon className="mt-0.5 h-5 w-5 shrink-0 text-gold-deep" strokeWidth={1.5} />
                <div>
                  <p className="text-sm font-semibold text-forest">{item.label}</p>
                  <p className="mt-1 text-xs leading-5 text-ink/65">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-cream py-24 md:py-32">
        <div className="container-wide">
          <SectionHeading eyebrow="04 / Nilai Kongkrit" title="Prinsip yang menentukan keputusan." />
          <div className="mt-14 grid gap-x-12 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
            {values.map((value, index) => (
              <article key={value.title}>
                <span className="font-display text-xs font-semibold text-gold-deep">{String(index + 1).padStart(2, "0")}</span>
                <h3 className="mt-4 text-xl font-semibold tracking-[-0.025em] text-forest">{value.title}</h3>
                <p className="mt-3 text-sm leading-7 text-ink/65">{value.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
