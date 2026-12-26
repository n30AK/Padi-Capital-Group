"use client";

import { useMemo, useState } from "react";
import { ArrowUpRight, Check, Search, X } from "lucide-react";
import { enterpriseLayers, enterpriseModules } from "@/data/site";

export function EnterpriseExplorer() {
  const [activeLayer, setActiveLayer] = useState(0);
  const [query, setQuery] = useState("");
  const layer = enterpriseLayers[activeLayer];

  const modules = useMemo(() => {
    const keyword = query.trim().toLowerCase();
    if (!keyword) return enterpriseModules;
    return enterpriseModules.filter((module) =>
      [module.code, module.title, module.owner, module.purpose, module.outcome].join(" ").toLowerCase().includes(keyword),
    );
  }, [query]);

  return (
    <div>
      <div className="grid gap-4 md:grid-cols-4" role="tablist" aria-label="Lapisan arsitektur enterprise">
        {enterpriseLayers.map((item, index) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            tabIndex={activeLayer === index ? 0 : -1}
            aria-selected={activeLayer === index}
            aria-controls="enterprise-layer-panel"
            onClick={() => setActiveLayer(index)}
            onKeyDown={(event) => {
              if (!["ArrowRight", "ArrowLeft", "Home", "End"].includes(event.key)) return;
              event.preventDefault();
              let next = activeLayer;
              if (event.key === "ArrowRight") next = (activeLayer + 1) % enterpriseLayers.length;
              if (event.key === "ArrowLeft") next = (activeLayer - 1 + enterpriseLayers.length) % enterpriseLayers.length;
              if (event.key === "Home") next = 0;
              if (event.key === "End") next = enterpriseLayers.length - 1;
              setActiveLayer(next);
              document.getElementById(`enterprise-tab-${enterpriseLayers[next].id}`)?.focus();
            }}
            id={`enterprise-tab-${item.id}`}
            className={`rounded-xl border p-5 text-left transition-all ${
              activeLayer === index ? "border-forest bg-forest text-rice shadow-float" : "border-ink/10 bg-cream text-forest hover:border-forest/30"
            }`}
          >
            <span className={`text-xs font-semibold ${activeLayer === index ? "text-gold" : "text-gold-deep"}`}>{item.number}</span>
            <span className="mt-6 block font-display text-lg font-semibold">{item.title}</span>
            <span className={`mt-1 block text-[0.66rem] ${activeLayer === index ? "text-rice/65" : "text-ink/65"}`}>{item.subtitle}</span>
          </button>
        ))}
      </div>

      <div id="enterprise-layer-panel" role="tabpanel" aria-labelledby={`enterprise-tab-${layer.id}`} tabIndex={0} className="mt-5 grid gap-8 rounded-2xl border border-ink/10 bg-rice p-7 md:grid-cols-[.8fr_1.2fr] md:p-10">
        <div>
          <p className="eyebrow text-moss">Lapisan {layer.number}</p>
          <h3 className="mt-4 text-3xl font-medium tracking-[-0.04em] text-forest">{layer.title}</h3>
          <p className="mt-4 text-sm leading-7 text-ink/65">{layer.description}</p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {layer.modules.map((module) => (
            <div key={module} className="flex items-center gap-3 rounded-xl border border-forest/10 bg-cream px-4 py-4 text-sm text-forest">
              <Check className="h-4 w-4 shrink-0 text-moss" /> {module}
            </div>
          ))}
        </div>
      </div>

      <div className="mt-20">
        <div className="flex flex-col gap-6 border-b border-ink/15 pb-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow text-moss">Capability Directory</p>
            <h3 className="mt-3 text-3xl font-medium tracking-[-0.04em] text-forest">Delapan kemampuan inti.</h3>
          </div>
          <label className="relative block w-full md:w-80">
            <span className="sr-only">Cari modul enterprise</span>
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/65" />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Cari ERP, data, risiko…"
              className="field pr-10"
            />
            {query && (
              <button type="button" onClick={() => setQuery("")} className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-ink/65 hover:text-forest" aria-label="Bersihkan pencarian">
                <X className="h-4 w-4" />
              </button>
            )}
          </label>
        </div>
        <p className="mt-4 text-xs text-ink/65" aria-live="polite">{modules.length} dari {enterpriseModules.length} kemampuan ditampilkan</p>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {modules.map((module) => (
            <article key={module.code} className="group rounded-2xl border border-ink/10 bg-cream p-7 transition-colors hover:border-moss/40">
              <div className="flex items-start justify-between gap-4">
                <span className="rounded-full bg-forest px-3 py-1.5 font-display text-[0.62rem] font-bold tracking-[0.12em] text-gold">{module.code}</span>
                <ArrowUpRight className="h-4 w-4 text-moss transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
              </div>
              <h4 className="mt-8 text-xl font-semibold tracking-[-0.025em] text-forest">{module.title}</h4>
              <p className="mt-1 text-[0.62rem] font-bold uppercase tracking-[0.13em] text-moss">Pemilik: {module.owner}</p>
              <p className="mt-4 text-sm leading-6 text-ink/65">{module.purpose}</p>
              <p className="mt-5 border-t border-ink/10 pt-4 text-xs leading-5 text-ink/65"><strong className="font-semibold text-forest">Luaran:</strong> {module.outcome}</p>
            </article>
          ))}
        </div>
        {modules.length === 0 && (
          <div className="mt-8 rounded-2xl border border-dashed border-forest/20 p-12 text-center">
            <p className="font-display text-lg text-forest">Tidak ada kemampuan yang cocok dengan “{query}”.</p>
            <button type="button" onClick={() => setQuery("")} className="link-arrow mt-4 text-moss">Tampilkan semua <ArrowUpRight className="h-4 w-4" /></button>
          </div>
        )}
      </div>
    </div>
  );
}
