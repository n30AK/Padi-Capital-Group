import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function CtaSection({
  title = "Mari bangun fondasi untuk pertumbuhan yang berarti.",
  description = "Diskusikan peluang kemitraan, pertanyaan tentang Grup, atau langkah berikutnya bersama Padi Capital Group.",
}: {
  title?: string;
  description?: string;
}) {
  return (
    <section className="bg-cream px-5 py-20 md:py-28">
      <div className="container-wide">
        <div className="relative overflow-hidden rounded-[2rem] bg-forest px-7 py-14 text-rice md:px-16 md:py-20">
          <div className="absolute -bottom-52 -right-24 h-[32rem] w-[32rem] rounded-full border border-rice/10" />
          <div className="absolute -bottom-40 -right-12 h-[24rem] w-[24rem] rounded-full border border-gold/20" />
          <div className="relative z-10 grid gap-10 md:grid-cols-[1.3fr_.7fr] md:items-end">
            <div>
              <p className="eyebrow text-gold">Langkah berikutnya</p>
              <h2 className="mt-5 max-w-2xl text-3xl font-medium leading-[1.1] tracking-[-0.04em] md:text-5xl">{title}</h2>
            </div>
            <div>
              <p className="text-sm leading-7 text-rice/60">{description}</p>
              <Link href="/kontak" className="btn btn-gold mt-7">
                Hubungi Padi Capital <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
