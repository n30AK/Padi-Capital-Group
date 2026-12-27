import Link from "next/link";
import type { ReactNode } from "react";

/**
 * Kerangka aplikasi: sidebar navigasi + topbar.
 *
 * `aktif` diberikan oleh setiap halaman (bukan `usePathname`) supaya shell
 * tetap komponen server dan tidak butuh JavaScript di klien.
 */

const IKON: Record<string, ReactNode> = {
  ringkasan: (
    <>
      <rect x="3" y="3" width="7" height="7" rx="1.5" />
      <rect x="14" y="3" width="7" height="7" rx="1.5" />
      <rect x="3" y="14" width="7" height="7" rx="1.5" />
      <rect x="14" y="14" width="7" height="7" rx="1.5" />
    </>
  ),
  proyeksi: (
    <>
      <path d="M3 17l5-6 4 3 5-8 4 4" />
      <path d="M3 21h18" />
    </>
  ),
  asumsi: (
    <>
      <path d="M4 5h16M4 12h16M4 19h10" />
    </>
  ),
  "tata-kelola": (
    <>
      <path d="M12 3l7 3v6c0 4-3 7-7 9-4-2-7-5-7-9V6l7-3z" />
      <path d="M9 12l2 2 4-4" />
    </>
  ),
};

const NAV = [
  { href: "/", label: "Ringkasan", ikon: "ringkasan" },
  { href: "/proyeksi", label: "Proyeksi kas", ikon: "proyeksi" },
  { href: "/asumsi", label: "Register asumsi", ikon: "asumsi" },
  { href: "/tata-kelola", label: "Tata kelola", ikon: "tata-kelola" },
] as const;

function Ikon({ nama }: { nama: string }) {
  return (
    <svg
      className="nav-link-ikon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {IKON[nama]}
    </svg>
  );
}

export function Shell({
  aktif,
  judul,
  subjudul,
  tindakan,
  children,
}: {
  aktif: string;
  judul: string;
  subjudul?: string;
  tindakan?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="shell">
      <aside className="sidebar">
        <div className="merek">
          <span className="merek-tanda" aria-hidden="true">
            PC
          </span>
          <span className="merek-teks">
            <strong>PADI CAPITAL</strong>
            <span>COCKPIT</span>
          </span>
        </div>

        <nav className="nav" aria-label="Navigasi cockpit">
          <span className="nav-label">Manajemen</span>
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="nav-link"
              aria-current={item.href === aktif ? "page" : undefined}
            >
              <Ikon nama={item.ikon} />
              {item.label}
            </Link>
          ))}
        </nav>

        <p className="sidebar-catatan">
          Aplikasi internal. Tidak ditautkan dari situs publik dan tidak ikut
          ter-build ke <span className="mono">out/</span>.
        </p>
      </aside>

      <div className="konten">
        <header className="topbar">
          <div className="topbar-judul">
            <h1>{judul}</h1>
            {subjudul && <p>{subjudul}</p>}
          </div>
          {tindakan}
        </header>

        <div className="area">{children}</div>
      </div>
    </div>
  );
}
