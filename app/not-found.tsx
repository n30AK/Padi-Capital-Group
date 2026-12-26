import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="flex min-h-[75svh] items-center bg-rice px-5 pb-20 pt-36">
      <div className="container-wide">
        <p className="eyebrow text-moss">Halaman tidak ditemukan</p>
        <h1 className="mt-6 max-w-3xl text-5xl font-medium tracking-[-0.05em] text-forest md:text-7xl">Benih ini belum tumbuh di sini.</h1>
        <p className="mt-6 max-w-xl text-base leading-8 text-ink/65">Tautan mungkin berubah atau halaman belum tersedia. Kembali ke beranda untuk melanjutkan penelusuran.</p>
        <Link href="/" className="btn btn-primary mt-9"><ArrowLeft className="h-4 w-4" /> Kembali ke Beranda</Link>
      </div>
    </section>
  );
}
