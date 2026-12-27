import type { Metadata } from "next";
import { Clock3, MapPin, ShieldCheck } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { ContactTopicForm } from "@/components/contact-form-wrapper";
import { contactChannels } from "@/data/site";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  path: "/kontak",
  title: "Kontak",
  description: "Kanal komunikasi dan formulir awal Padi Capital Group.",
});

export default function ContactPage() {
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
              <div className="flex gap-4"><Clock3 className="mt-0.5 h-5 w-5 shrink-0 text-moss" /><div><h3 className="text-sm font-semibold text-forest">Waktu respons</h3><p className="mt-1 text-xs leading-6 text-ink/65">Target layanan akan ditetapkan setelah operasional aktif. Pesan tetap dicatat dan ditinjau sesuai urutan masuk.</p></div></div>
              <div className="flex gap-4"><ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-moss" /><div><h3 className="text-sm font-semibold text-forest">Keamanan informasi</h3><p className="mt-1 text-xs leading-6 text-ink/65">Jangan mengirimkan informasi rahasia, data keuangan pribadi, atau dokumen sensitif melalui formulir ini.</p></div></div>
            </div>
          </aside>
          <ContactTopicForm />
        </div>
      </section>
      <section id="kebijakan" className="scroll-mt-28 border-t border-ink/10 bg-rice py-16">
        <div className="container-wide max-w-4xl"><p className="eyebrow text-moss">Kebijakan Privasi</p><h2 className="mt-4 text-2xl font-medium tracking-[-0.03em] text-forest">Bagaimana pesan Anda ditangani</h2><p className="mt-4 text-sm leading-7 text-ink/65">Pesan yang Anda kirim melalui formulir ini disimpan pada basis data terkelola dan hanya dapat dibaca oleh tim yang berwenang. Data digunakan semata-mata untuk menindaklanjuti komunikasi, tidak dijual, dan tidak dibagikan kepada pihak ketiga di luar penyedia layanan yang membantu pengelolaannya. Anda berhak meminta ketersediaan, perbaikan, atau penghapusan data Anda dengan menghubungi kanal resmi Grup. Kebijakan privasi lengkap, masa retensi, dan dasar pemrosesan akan ditetapkan bersamaan dengan penetapan badan hukum perusahaan.</p></div>
      </section>
    </>
  );
}
