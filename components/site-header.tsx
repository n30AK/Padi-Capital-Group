"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Logo } from "@/components/logo";

const navigation = [
  { label: "Profil", href: "/profil" },
  { label: "Portofolio", href: "/portofolio" },
  { label: "Tata Kelola", href: "/tata-kelola" },
  { label: "Enterprise", href: "/enterprise" },
  { label: "Keberlanjutan", href: "/keberlanjutan" },
  { label: "Implementasi", href: "/implementasi" },
  { label: "Wawasan", href: "/wawasan" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const isHome = pathname === "/";
  const transparent = isHome && !scrolled && !open;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && open) {
        setOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        transparent
          ? "bg-transparent text-rice"
          : "border-b border-ink/10 bg-cream/95 text-forest shadow-[0_8px_30px_-25px_rgba(9,37,29,.45)] backdrop-blur-xl"
      }`}
    >
      <div className="container-wide flex h-[82px] items-center justify-between gap-5 lg:h-[90px]">
        <Logo light={transparent} />
        <nav aria-label="Navigasi utama" className="hidden items-center gap-6 xl:flex 2xl:gap-8">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`relative py-3 text-[0.73rem] font-semibold tracking-[0.015em] transition-opacity hover:opacity-65 ${
                pathname === item.href || pathname.startsWith(`${item.href}/`) ? "after:absolute after:inset-x-0 after:-bottom-0 after:h-px after:bg-current" : ""
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <Link href="/kontak" className={`btn hidden min-h-11 px-5 text-xs sm:inline-flex xl:min-h-[3.25rem] ${transparent ? "btn-gold" : "btn-primary"}`}>
            Hubungi Kami
            <ArrowUpRight className="h-4 w-4" />
          </Link>
          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setOpen((value) => !value)}
            className={`grid h-11 w-11 place-items-center rounded-full border transition-colors xl:hidden ${
              transparent ? "border-rice/30 hover:bg-rice/10" : "border-forest/15 hover:bg-forest/5"
            }`}
            aria-label={open ? "Tutup menu" : "Buka menu"}
            aria-expanded={open}
            aria-controls="mobile-navigation"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <div
        id="mobile-navigation"
        className={`fixed inset-x-0 bottom-0 top-[82px] z-50 overflow-y-auto bg-cream px-6 pb-12 pt-8 text-forest transition-all duration-300 xl:hidden ${
          open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-3 opacity-0"
        }`}
      >
        <p className="eyebrow text-moss">Jelajahi Padi Capital</p>
        <nav aria-label="Navigasi seluler" className="mt-7 border-t border-ink/10">
          {navigation.map((item, index) => (
            <Link
              key={item.href}
              href={item.href}
              className="flex items-center justify-between border-b border-ink/10 py-5 font-display text-2xl font-medium tracking-[-0.03em]"
            >
              <span>
                <span className="mr-4 text-xs font-sans font-medium text-moss">0{index + 1}</span>
                {item.label}
              </span>
              <ArrowUpRight className="h-5 w-5 text-moss" />
            </Link>
          ))}
        </nav>
        <div className="mt-8 grid gap-3 sm:grid-cols-2">
          <Link href="/kontak" className="btn btn-primary">
            Hubungi Kami <ArrowUpRight className="h-4 w-4" />
          </Link>
          <Link href="/karir" className="btn border-forest/20">
            Bergabung Bersama Kami <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
        <p className="mt-10 max-w-sm text-xs leading-6 text-ink/65">
          Satu induk, banyak kekuatan. Tumbuh dari Indonesia dengan standar kerja yang berdaya di tingkat internasional.
        </p>
      </div>
    </header>
  );
}
