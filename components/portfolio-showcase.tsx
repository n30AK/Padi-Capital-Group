"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { portfolioSectors } from "@/data/site";
import { imageSrc } from "@/lib/paths";

export function PortfolioShowcase({ showLink = false }: { showLink?: boolean }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const sector = portfolioSectors[activeIndex];

  return (
    <div className="grid gap-5 lg:grid-cols-[.72fr_1.28fr] lg:gap-8">
      <div className="flex flex-col justify-between gap-8">
        <div className="divide-y divide-ink/15 border-y border-ink/15" aria-label="Pilih hipotesis sektor">
          {portfolioSectors.map((item, index) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-pressed={activeIndex === index}
              className={`group flex w-full items-center gap-4 py-6 text-left transition-colors md:gap-6 md:py-7 ${activeIndex === index ? "text-forest" : "text-forest/45 hover:text-forest"}`}
            >
              <span className={`text-xs font-bold ${activeIndex === index ? "text-gold-deep" : "text-moss"}`}>0{index + 1}</span>
              <span className="flex-1">
                <span className="block text-[0.58rem] font-bold uppercase tracking-[0.16em] text-moss">{item.subtitle}</span>
                <span className="mt-1 block font-display text-xl font-medium tracking-[-0.03em] md:text-2xl">{item.title}</span>
              </span>
              <ArrowUpRight className={`h-5 w-5 shrink-0 transition-transform ${activeIndex === index ? "-translate-y-1 translate-x-1 text-moss" : ""}`} />
            </button>
          ))}
        </div>
        {showLink && <Link href="/portofolio" className="link-arrow text-forest">Baca tesis lengkap <ArrowRight className="h-4 w-4" /></Link>}
      </div>

      <div className="overflow-hidden rounded-[1.5rem] bg-forest-deep text-rice" aria-live="polite">
        <div className="relative aspect-[4/3] md:aspect-[16/10]">
          <Image src={imageSrc(sector.image)} alt={sector.alt} fill sizes="(min-width: 1024px) 60vw, 100vw" className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-forest-deep via-forest-deep/20 to-transparent" />
          <div className="absolute left-6 top-6 rounded-full border border-rice/25 bg-forest-deep/45 px-3 py-1.5 text-[0.58rem] font-bold uppercase tracking-[0.15em] text-rice/85 backdrop-blur-sm">Hipotesis sektor · 0{activeIndex + 1}/03</div>
          <div className="absolute inset-x-6 bottom-6 md:inset-x-8 md:bottom-8">
            <p className="text-[0.62rem] font-bold uppercase tracking-[0.18em] text-gold">{sector.subtitle}</p>
            <h3 className="mt-2 max-w-xl text-3xl font-medium tracking-[-0.04em] md:text-5xl">{sector.title}</h3>
          </div>
        </div>
        <div className="grid gap-6 p-6 md:grid-cols-[1.2fr_.8fr] md:p-8">
          <p className="text-sm leading-7 text-rice/65">{sector.thesis}</p>
          <div className="flex flex-wrap content-start gap-2">{sector.themes.map((theme) => <span key={theme} className="rounded-full border border-rice/20 px-3 py-1.5 text-[0.62rem] text-rice/75">{theme}</span>)}</div>
        </div>
      </div>
    </div>
  );
}
