import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, CircleDot, Eye, Gauge, Handshake, Layers3, Scale, ShieldCheck, Sprout, Users, WalletCards } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { CtaSection } from "@/components/cta-section";
import { insights, strategicPillars, values } from "@/data/site";
import { PortfolioShowcase } from "@/components/portfolio-showcase";
import { imageSrc } from "@/lib/paths";

export default function HomePage() {
  return (
    <>
      <section className="grain relative flex min-h-[760px] items-end overflow-hidden bg-forest-deep text-rice lg:h-[96svh] lg:min-h-[820px]">
        <Image
          src={imageSrc("/images/hero-terraces.jpg")}
          alt="Teras sawah Indonesia saat matahari terbit"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-deep via-forest-deep/45 to-forest-deep/30" />
        <div className="absolute inset-0 bg-gradient-to-r from-forest-deep/75 via-forest-deep/20 to-transparent" />
        <div className="container-wide relative z-10 pb-12 pt-36 md:pb-16 md:pt-44">
          <div className="max-w-5xl animate-fade-up">
            <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-rice/20 bg-forest-deep/20 px-4 py-2 backdrop-blur-md">
              <span className="h-1.5 w-1.5 rounded-full bg-gold" />
              <span className="text-[0.62rem] font-bold uppercase tracking-[0.19em] text-rice/85">Company Blueprint · 2026–2030</span>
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

      <section className="relative overflow-hidden bg-cream py-24 md:py-36">
        <div className="container-wide grid gap-16 lg:grid-cols-[.85fr_1.15fr] lg:gap-28">
          <div>
            <p className="eyebrow text-moss">01 / Filosofi Grup</p>
            <h2 className="section-title mt-6 text-forest">
              Kekuatan tidak tumbuh
              <br />
              <span className="text-moss">sendirian.</span>
            </h2>
            <div className="mt-10 flex h-20 w-20 items-center justify-center rounded-full border border-gold/40">
              <Sprout className="h-8 w-8 text-forest" strokeWidth={1.2} />
            </div>
          </div>
          <div className="lg:pt-10">
            <p className="text-2xl font-medium leading-[1.45] tracking-[-0.025em] text-forest md:text-[2rem]">
              Seperti padi, setiap usaha memiliki ruang untuk tumbuh—tetap berdiri karena fondasi, pola, dan perawatan yang menjadi tanggung jawab bersama.
            </p>
            <div className="mt-10 grid gap-8 text-sm leading-7 text-ink/65 sm:grid-cols-2">
              <p>
                Padi Capital Group dibangun untuk menjadi pemilik yang aktif, bukan sekadar pemegang saham pasif. Induk menjaga arah dan standar; anak usaha menjalankan bisnis dengan kewenangan dan pertanggungjawaban yang jelas.
              </p>
              <p>
                Struktur ini memungkinkan diversifikasi yang tetap fokus, pengambilan keputusan berbasis data, serta sumber daya kelembagaan yang dapat digunakan kembali di seluruh Grup.
              </p>
            </div>
            <Link href="/profil#prinsip" className="link-arrow mt-10 text-forest">
              Pahami model kepemilikan <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-forest-deep py-16 text-rice md:py-20">
        <div className="absolute inset-0 opacity-[0.05]" style={{ backgroundImage: "linear-gradient(#f5f1e8 1px, transparent 1px), linear-gradient(90deg, #f5f1e8 1px, transparent 1px)", backgroundSize: "64px 64px" }} />
        <div className="container-wide relative">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <p className="eyebrow text-gold">Ringkasan Blueprint</p>
            <p className="max-w-md text-[0.68rem] leading-6 text-rice/55">Angka berikut menghitung isi dokumen dan cakupan situs—bukan kinerja perusahaan, jumlah aset, atau capaian operasional.</p>
          </div>
          <div className="mt-10 grid grid-cols-2 gap-x-6 gap-y-10 border-t border-rice/15 pt-10 lg:grid-cols-4">
            {[
              { value: "08", label: "Dokumen blueprint", note: "Strategi hingga implementasi" },
              { value: "03", label: "Hipotesis sektor", note: "Pangan, infrastruktur, digital" },
              { value: "90", label: "Hari paket aksi", note: "Lima workstream awal" },
              { value: "12", label: "Halaman website", note: "Termasuk pustaka dokumen" },
            ].map((metric) => (
              <div key={metric.label} className="lg:border-l lg:border-rice/15 lg:pl-6 lg:first:border-0 lg:first:pl-0">
                <p className="font-display text-5xl font-medium tracking-[-0.05em] text-gold md:text-6xl">{metric.value}</p>
                <p className="mt-3 text-sm font-semibold text-rice">{metric.label}</p>
                <p className="mt-1 text-[0.68rem] leading-5 text-rice/55">{metric.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-rice py-24 md:py-32">
        <div className="container-wide">
          <SectionHeading
            eyebrow="02 / Model Grup"
            title={
              <>
                Satu arah. Tiga pilar
                <br />
                yang saling menguatkan.
              </>
            }
            description="Portofolio tidak dikelola sebagai kumpulan aset yang berdiri sendiri, tetapi sebagai sistem keputusan, kapabilitas, dan nilai."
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

      <section className="bg-cream py-24 md:py-32">
        <div className="container-wide">
          <SectionHeading
            eyebrow="Apa yang Kami Siapkan"
            title="Tiga pintu masuk untuk bekerja sama."
            description="Setiap pintu masuk memiliki dokumen, alat, dan kriteria keputusan yang dapat ditinjau bersama sebelum komitmen dibuat."
          />
          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {[
              { number: "01", title: "Perencanaan modal", text: "Simulasi ketahanan kas, skenario tekanan, dan model 13 minggu untuk rapat dewan.", href: "/perencanaan-modal", cta: "Buka simulator" },
              { number: "02", title: "Enterprise system", text: "Peta arsitektur, delapan kemampuan aplikasi, dan roadmap implementasi bertahap.", href: "/enterprise", cta: "Lihat arsitektur" },
              { number: "03", title: "Tata kelola", text: "Matriks wewenang, investment memo, dan tiga lapis pertahanan pengawasan.", href: "/tata-kelola", cta: "Baca kerangka" },
            ].map((item) => (
              <Link key={item.number} href={item.href} className="group flex flex-col rounded-2xl border border-ink/10 bg-rice p-8 transition-all duration-300 hover:-translate-y-1 hover:border-moss/40 hover:shadow-card">
                <span className="font-display text-sm font-semibold text-gold-deep">{item.number}</span>
                <h3 className="card-title mt-16 text-forest">{item.title}</h3>
                <p className="mt-4 flex-1 text-sm leading-7 text-ink/65">{item.text}</p>
                <span className="link-arrow mt-8 text-forest">{item.cta} <ArrowUpRight className="h-4 w-4" /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section id="sektor" className="bg-cream py-24 md:py-36">
        <div className="container-wide">
          <SectionHeading
            eyebrow="03 / Arah Portofolio"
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
        <div className="container-wide grid gap-12 lg:grid-cols-[.85fr_1.15fr] lg:items-center lg:gap-20">
          <div className="grid grid-cols-2 gap-3">
            <div className="relative row-span-2 aspect-[4/5] overflow-hidden rounded-2xl"><Image src={imageSrc("/images/sector-food.jpg")} alt="Ilustrasi sektor pangan dan pertanian" fill sizes="(min-width: 1024px) 30vw, 50vw" className="object-cover" /><span className="absolute bottom-3 left-3 rounded-full bg-forest-deep/70 px-3 py-1.5 text-[0.58rem] font-semibold text-rice backdrop-blur-sm">Pangan</span></div>
            <div className="relative aspect-square overflow-hidden rounded-2xl"><Image src={imageSrc("/images/sustainability.jpg")} alt="Tanaman padi keemasan saat fajar" fill sizes="(min-width: 1024px) 30vw, 50vw" className="object-cover" /><span className="absolute bottom-3 left-3 rounded-full bg-forest-deep/70 px-3 py-1.5 text-[0.58rem] font-semibold text-rice backdrop-blur-sm">Keberlanjutan</span></div>
            <div className="relative aspect-square overflow-hidden rounded-2xl"><Image src={imageSrc("/images/sector-digital.jpg")} alt="Ilustrasi jejaring digital di atas kota" fill sizes="(min-width: 1024px) 30vw, 50vw" className="object-cover" /><span className="absolute bottom-3 left-3 rounded-full bg-forest-deep/70 px-3 py-1.5 text-[0.58rem] font-semibold text-rice backdrop-blur-sm">Digital</span></div>
          </div>
          <div>
            <p className="eyebrow text-moss">Editorial Blueprint</p>
            <h2 className="section-title mt-5 text-forest">Arsitektur yang dapat dibaca sekilas.</h2>
            <p className="mt-5 max-w-xl text-sm leading-7 text-ink/65">Angka berikut menghitung isi blueprint—bukan kinerja operasional, jumlah aset, atau capaian perusahaan.</p>
            <div className="mt-10 grid grid-cols-2 gap-x-8 gap-y-8">
              {[
                { value: "03", label: "Pilar model grup" },
                { value: "08", label: "Kapabilitas enterprise" },
                { value: "04", label: "Gerbang kesiapan" },
                { value: "90", label: "Hari aksi awal" },
              ].map((metric) => <div key={metric.label} className="border-t border-forest/20 pt-5"><p className="font-display text-5xl font-medium tracking-[-0.055em] text-forest md:text-6xl">{metric.value}</p><p className="mt-2 text-xs font-semibold text-moss">{metric.label}</p></div>)}
            </div>
            <Link href="/dokumen" className="link-arrow mt-9 text-forest">Buka pustaka dokumen <ArrowRight className="h-4 w-4" /></Link>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-forest-deep py-24 text-rice md:py-36">
        <div className="absolute inset-0 opacity-[0.06]" style={{ backgroundImage: "linear-gradient(#f5f1e8 1px, transparent 1px), linear-gradient(90deg, #f5f1e8 1px, transparent 1px)", backgroundSize: "64px 64px" }} />
        <div className="container-wide relative grid gap-16 lg:grid-cols-2 lg:items-center lg:gap-24">
          <div>
            <p className="eyebrow text-gold">04 / Enterprise Operating System</p>
            <h2 className="section-title mt-6 text-rice">Satu sistem kerja. Banyak perspektif.</h2>
            <p className="body-large mt-7 max-w-xl text-rice/60">
              Enterprise system bukan sekadar perangkat lunak. Ia menghubungkan proses, data, identitas, dan keputusan agar pertumbuhan Grup dapat diawasi tanpa mematikan kewenangan operasional.
            </p>
            <div className="mt-9 grid gap-4 sm:grid-cols-2">
              {["Visibilitas real-time", "Kontrol berlapis", "Kolaborasi lintas entitas", "Keputusan berbasis bukti"].map((item) => (
                <div key={item} className="flex items-center gap-3 border-t border-rice/15 py-4 text-sm text-rice/80">
                  <Layers3 className="h-4 w-4 text-gold" strokeWidth={1.5} /> {item}
                </div>
              ))}
            </div>
            <Link href="/enterprise" className="btn btn-gold mt-9">
              Jelajahi arsitektur <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="relative">
            <div className="absolute -inset-8 rounded-full bg-gold/5 blur-3xl" />
            <div className="relative rounded-[2rem] border border-rice/15 bg-rice/[0.045] p-4 backdrop-blur-sm md:p-7">
              <div className="flex items-center justify-between border-b border-rice/10 pb-5">
                <span className="text-[0.62rem] font-bold uppercase tracking-[0.18em] text-rice/65">Padi Group Architecture</span>
                <span className="flex items-center gap-2 text-[0.6rem] text-rice/55"><span className="h-1.5 w-1.5 animate-soft-pulse rounded-full bg-[#8fbc9b]" /> Blueprint</span>
              </div>
              <div className="space-y-3 py-6">
                {[
                  ["KEPUTUSAN", "Strategy · Capital · Performance", "w-[62%]"],
                  ["PROSES", "Finance · People · Risk · Operations", "w-[78%]"],
                  ["DATA", "Governance · Quality · Master Data", "w-[91%]"],
                  ["FONDASI", "Identity · Integration · Security", "w-full"],
                ].map(([label, detail, width]) => (
                  <div key={label} className="relative overflow-hidden rounded-xl border border-rice/10 bg-forest/70 p-5">
                    <div className={`absolute inset-y-0 left-0 ${width} bg-gold/10`} />
                    <div className="relative flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                      <span className="text-[0.62rem] font-bold tracking-[0.18em] text-gold">{label}</span>
                      <span className="text-[0.68rem] text-rice/55">{detail}</span>
                    </div>
                  </div>
                ))}
              </div>
              <p className="border-t border-rice/10 pt-5 text-[0.65rem] leading-5 text-rice/55">Diagram konseptual. Pemilihan produk dan implementasi dilakukan melalui asesmen kebutuhan serta proses pengadaan.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="relative bg-rice py-24 md:py-32">
        <div className="container-wide grid gap-14 lg:grid-cols-[1fr_1fr] lg:items-center lg:gap-20">
          <div className="relative">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem]">
              <Image src={imageSrc("/images/leadership.jpg")} alt="Ruang rapat korporat modern bernuansa hijau" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
            </div>
            <div className="absolute -bottom-8 -right-3 max-w-[260px] rounded-2xl bg-gold p-6 text-forest shadow-float md:-right-8 md:max-w-xs md:p-8">
              <ShieldCheck className="h-7 w-7" strokeWidth={1.5} />
              <p className="mt-6 font-display text-xl font-medium leading-tight tracking-[-0.03em]">Kepercayaan dibangun oleh sistem, bukan hanya niat.</p>
            </div>
          </div>
          <div className="lg:pl-8">
            <p className="eyebrow text-moss">05 / Tata Kelola</p>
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

      <section className="border-y border-ink/10 bg-cream py-14 md:py-16">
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
          <SectionHeading eyebrow="06 / Nilai Kongkrit" title="Prinsip yang menentukan keputusan." />
          <div className="mt-14 grid gap-x-12 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
            {values.map((value, index) => (
              <article key={value.title} className={index === 0 ? "lg:col-span-1" : ""}>
                <span className="font-display text-xs font-semibold text-gold-deep">{String(index + 1).padStart(2, "0")}</span>
                <h3 className="mt-4 text-xl font-semibold tracking-[-0.025em] text-forest">{value.title}</h3>
                <p className="mt-3 text-sm leading-7 text-ink/65">{value.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-ink/10 bg-rice py-24 md:py-32">
        <div className="container-wide">
          <SectionHeading
            eyebrow="07 / Wawasan"
            title="Pikiran yang tertata."
            action={<Link href="/wawasan" className="link-arrow text-forest">Semua wawasan <ArrowRight className="h-4 w-4" /></Link>}
          />
          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {insights.map((insight) => (
              <Link key={insight.slug} href={`/wawasan/${insight.slug}`} className="group rounded-2xl border border-ink/10 bg-cream p-7 transition-all hover:-translate-y-1 hover:shadow-card">
                <div className="flex items-center justify-between text-[0.62rem] font-bold uppercase tracking-[0.15em] text-moss">
                  <span>{insight.category}</span><span>{insight.readTime}</span>
                </div>
                <h3 className="mt-12 text-2xl font-medium leading-tight tracking-[-0.03em] text-forest">{insight.title}</h3>
                <p className="mt-4 text-sm leading-7 text-ink/65">{insight.excerpt}</p>
                <span className="link-arrow mt-8 text-forest">Baca ringkasan <ArrowUpRight className="h-4 w-4" /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
