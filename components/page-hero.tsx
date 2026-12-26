import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export function PageHero({
  eyebrow,
  title,
  description,
  breadcrumb,
  children,
}: {
  eyebrow: string;
  title: string;
  description: string;
  breadcrumb: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-rice pb-20 pt-36 md:pb-28 md:pt-48">
      <div className="absolute -right-24 top-20 h-72 w-72 rounded-full border border-forest/10 md:h-[32rem] md:w-[32rem]" />
      <div className="absolute -right-10 top-36 h-44 w-44 rounded-full border border-gold/35 md:h-80 md:w-80" />
      <div className="container-wide relative">
        <Link href="/" className="link-arrow mb-12 text-xs text-moss">
          <ArrowLeft className="h-4 w-4" /> Beranda <span className="text-ink/25">/</span> <span className="text-ink/65">{breadcrumb}</span>
        </Link>
        <div className="grid gap-10 lg:grid-cols-[1.4fr_.6fr] lg:items-end">
          <div>
            <p className="eyebrow text-moss">{eyebrow}</p>
            <h1 className="mt-6 max-w-4xl text-[clamp(2.8rem,6vw,5.8rem)] font-medium leading-[0.99] tracking-[-0.055em] text-forest">{title}</h1>
          </div>
          <p className="body-large max-w-lg text-ink/65 lg:pb-2">{description}</p>
        </div>
        {children && <div className="mt-14">{children}</div>}
      </div>
    </section>
  );
}
