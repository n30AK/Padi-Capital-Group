import type { Metadata } from "next";
import { Clock3, MapPin, ShieldCheck } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { ContactForm } from "@/components/contact-form";
import { contactChannels } from "@/data/site";

export const metadata: Metadata = { title: "Kontak", description: "Kanal komunikasi dan formulir awal Padi Capital Group." };

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ topik?: string | string[] }> }) {
  const params = await searchParams;
  const requestedTopic = Array.isArray(params.topik) ? params.topik[0] : params.topik;

  return (
    <>
      <PageHero eyebrow="Kontak" title="Setiap percakapan dimulai dengan konteks yang jelas." description="Sampaikan maksud komunikasi Anda melalui kanal yang sesuai. Detail alamat, email, dan nomor telepon resmi akan diumumkan setelah penetapan perusahaan." breadcrumb="Kontak" />
      <section className="bg-cream py-20 md:py-28">
        <div className="container-wide grid gap-14 lg:grid-cols-[.75fr_1.25fr] lg:gap-20">
          <aside>
            <p className="eyebrow text-moss">Kanal yang Direncanakan</p>
            <div className="mt-8 divide-y divide-ink/10 border-y border-ink/10">{contactChannels.map((channel) => <div key={channel.label} className="py-6"><h2 className="text-lg font-semibold text-forest">{channel.label}</h2><p className="mt-2 text-sm leading-6 text-ink/65">{channel.description}</p></div>)}</div>
            <div className="mt-8 space-y-5">
              <div className="flex gap-4"><MapPin className="mt-0.5 h-5 w-5 shrink-0 text-moss" /><div><h3 className="text-sm font-semibold text-forest">Kantor pusat</h3><p className="mt-1 text-xs leading-6 text-ink/65">Belum ditetapkan. Pemilihan lokasi mempertimbangkan akses talenta, mitra, regulator, dan rencana ekspansi.</p></div></div>
              <div className="flex gap-4"><Clock3 className="mt-0.5 h-5 w-5 shrink-0 text-moss" /><div><h3 className="text-sm font-semibold text-forest">Waktu respons</h3><p className="mt-1 text-xs leading-6 text-ink/65">Target layanan akan ditetapkan setelah operasional aktif. Tidak ada janji respons pada tahap demonstrasi ini.</p></div></div>
              <div className="flex gap-4"><ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-moss" /><div><h3 className="text-sm font-semibold text-forest">Keamanan informasi</h3><p className="mt-1 text-xs leading-6 text-ink/65">Jangan mengirimkan informasi rahasia, data keuangan pribadi, atau dokumen sensitif melalui formulir pratinjau.</p></div></div>
            </div>
          </aside>
          <ContactForm defaultTopic={requestedTopic} />
        </div>
      </section>
      <section id="kebijakan" className="scroll-mt-28 border-t border-ink/10 bg-rice py-16">
        <div className="container-wide max-w-4xl"><p className="eyebrow text-moss">Pratinjau Kebijakan Privasi</p><h2 className="mt-4 text-2xl font-medium tracking-[-0.03em] text-forest">Data pada versi saat ini</h2><p className="mt-4 text-sm leading-7 text-ink/65">Formulir kontak merupakan komponen demonstrasi yang berjalan di peramban. Data masukan tidak dikirim ke server, tidak disimpan pada basis data, dan akan hilang ketika halaman ditutup atau formulir direset. Kebijakan privasi final, dasar pemrosesan, masa retensi, hak subjek data, dan vendor yang terlibat harus disusun sebelum kanal produksi diaktifkan.</p></div>
      </section>
    </>
  );
}
