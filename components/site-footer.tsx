import Link from "next/link";
import { ArrowUpRight, Mail } from "lucide-react";
import { Logo } from "@/components/logo";

const columns = [
  {
    title: "Perusahaan",
    links: [
      { label: "Profil Grup", href: "/profil" },
      { label: "Tata Kelola", href: "/tata-kelola" },
      { label: "Keberlanjutan", href: "/keberlanjutan" },
      { label: "Pustaka Dokumen", href: "/dokumen" },
      { label: "Karir", href: "/karir" },
    ],
  },
  {
    title: "Strategi",
    links: [
      { label: "Pendekatan Investasi", href: "/portofolio" },
      { label: "Perencanaan Modal", href: "/perencanaan-modal" },
      { label: "Arah Portofolio", href: "/portofolio#sektor" },
      { label: "Enterprise System", href: "/enterprise" },
      { label: "Pusat Implementasi", href: "/implementasi" },
      { label: "Blueprint & Dokumen", href: "/wawasan" },
    ],
  },
];

const buildId = (process.env.NEXT_PUBLIC_BUILD_ID ?? "development").slice(0, 7);

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden bg-forest-deep text-rice">
      <div className="absolute -right-40 -top-40 h-[32rem] w-[32rem] rounded-full border border-rice/10" />
      <div className="absolute -right-20 -top-20 h-[22rem] w-[22rem] rounded-full border border-gold/15" />
      <div className="container-wide relative z-10 pb-10 pt-20 md:pt-28">
        <div className="grid gap-16 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <p className="eyebrow text-gold">Padi Capital Group</p>
            <h2 className="mt-7 max-w-3xl text-4xl font-medium leading-[1.08] tracking-[-0.045em] md:text-6xl">
              Tumbuh dengan disiplin.
              <br />
              <span className="text-rice/55">Berdiri dengan integritas.</span>
            </h2>
            <Link href="/kontak" className="link-arrow mt-8 text-gold">
              Mulai percakapan <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-10">
            {columns.map((column) => (
              <div key={column.title}>
                <h3 className="text-[0.65rem] font-bold uppercase tracking-[0.2em] text-rice/55">{column.title}</h3>
                <ul className="mt-5 space-y-3.5">
                  {column.links.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} className="text-sm text-rice/75 transition-colors hover:text-gold">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-20 flex flex-col gap-8 border-t border-rice/12 pt-10 md:flex-row md:items-end md:justify-between">
          <div>
            <Logo light />
            <p className="mt-5 max-w-md text-xs leading-6 text-rice/55">
              Lini masa pembentukan: 2026. Seluruh struktur, sektor, kebijakan, dan program pada situs ini merupakan rancangan awal hingga ditetapkan melalui proses korporasi yang berlaku.
            </p>
          </div>
          <div className="flex flex-col items-start gap-4 md:items-end">
            <Link href="/kontak" className="inline-flex items-center gap-2 text-sm text-rice/75 hover:text-gold">
              <Mail className="h-4 w-4" /> Kanal komunikasi perusahaan
            </Link>
            <div className="flex gap-5 text-[0.68rem] text-rice/55">
              <span>© 2026 Padi Capital Group</span>
              <span className="text-rice/35">Build {buildId}</span>
              <Link href="/kontak#kebijakan" className="hover:text-gold">Privasi</Link>
              <Link href="/tata-kelola" className="hover:text-gold">Etika</Link>
            </div>
          </div>
        </div>
      </div>
      <div className="pointer-events-none absolute bottom-0 left-1/2 w-full -translate-x-1/2 translate-y-[35%] select-none text-center font-display text-[19vw] font-bold leading-none tracking-[-0.08em] text-rice/[0.025]">
        PADI
      </div>
    </footer>
  );
}
