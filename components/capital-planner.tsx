"use client";

import { useState } from "react";
import { Download, RotateCcw, TrendingDown, WalletCards } from "lucide-react";

type Assumptions = {
  initialCash: number;
  capitalCommitment: number;
  monthlyOpex: number;
  monthlyInflow: number;
  reserveMonths: number;
  stressCostFactor: number;
  stressInflowFactor: number;
};

type Metrics = {
  adjustedOpex: number;
  adjustedInflow: number;
  monthlyCommitment: number;
  netBurn: number;
  afterCommitments: number;
  reserve: number;
  afterReserve: number;
  runway: number | null;
};

type MonthProjection = {
  month: number;
  baseNet: number;
  baseClosing: number;
  stressNet: number;
  stressClosing: number;
};

const defaults: Assumptions = {
  initialCash: 10_000_000_000,
  capitalCommitment: 4_000_000_000,
  monthlyOpex: 500_000_000,
  monthlyInflow: 0,
  reserveMonths: 6,
  stressCostFactor: 1.15,
  stressInflowFactor: 0.8,
};

const rupiah = new Intl.NumberFormat("id-ID", {
  style: "currency",
  currency: "IDR",
  maximumFractionDigits: 0,
});

const plainNumber = new Intl.NumberFormat("id-ID", { maximumFractionDigits: 0 });

function money(value: number) {
  return rupiah.format(Number.isFinite(value) ? value : 0);
}

function calculateMetrics(assumptions: Assumptions, costFactor: number, inflowFactor: number): Metrics {
  const adjustedOpex = assumptions.monthlyOpex * costFactor;
  const adjustedInflow = assumptions.monthlyInflow * inflowFactor;
  const monthlyCommitment = assumptions.capitalCommitment / 12;
  const netBurn = adjustedOpex - adjustedInflow;
  const totalBurn = netBurn + monthlyCommitment;
  return {
    adjustedOpex,
    adjustedInflow,
    monthlyCommitment,
    netBurn,
    afterCommitments: assumptions.initialCash - assumptions.capitalCommitment,
    reserve: adjustedOpex * assumptions.reserveMonths,
    afterReserve: assumptions.initialCash - assumptions.capitalCommitment - adjustedOpex * assumptions.reserveMonths,
    runway: totalBurn > 0 ? assumptions.initialCash / totalBurn : null,
  };
}

function buildProjection(assumptions: Assumptions): MonthProjection[] {
  let baseClosing = assumptions.initialCash;
  let stressClosing = assumptions.initialCash;
  const base = calculateMetrics(assumptions, 1, 1);
  const stress = calculateMetrics(assumptions, assumptions.stressCostFactor, assumptions.stressInflowFactor);

  return Array.from({ length: 12 }, (_, index) => {
    const baseNet = base.adjustedInflow - base.adjustedOpex - base.monthlyCommitment;
    const stressNet = stress.adjustedInflow - stress.adjustedOpex - stress.monthlyCommitment;
    baseClosing += baseNet;
    stressClosing += stressNet;
    return { month: index + 1, baseNet, baseClosing, stressNet, stressClosing };
  });
}

function runwayText(value: number | null) {
  if (value === null) return "Tidak habis melalui burn";
  if (!Number.isFinite(value)) return "Tidak terbatas secara aritmetika";
  return `${value.toLocaleString("id-ID", { maximumFractionDigits: 1 })} bulan`;
}

function scenarioStatus(metrics: Metrics, projection: MonthProjection[], scenario: "base" | "stress") {
  const lowest = Math.min(...projection.map((month) => month[scenario === "base" ? "baseClosing" : "stressClosing"]));
  if (metrics.afterReserve < 0) return "Cadangan belum mencukupi komitmen dan biaya.";
  if (lowest < 0) return "Saldo proyeksi menyentuh negatif.";
  return "Tidak ada kekurangan aritmetika pada model ini.";
}

function NumberField({
  id,
  label,
  value,
  onChange,
  unit,
  hint,
  step = 1,
  max,
}: {
  id: string;
  label: string;
  value: number;
  onChange: (value: number) => void;
  unit: string;
  hint?: string;
  step?: number;
  max?: number;
}) {
  return (
    <label htmlFor={id} className="block">
      <span className="block text-xs font-semibold text-forest">{label}</span>
      <span className="mt-2 flex items-center rounded-lg border border-forest/15 bg-cream focus-within:border-moss focus-within:ring-2 focus-within:ring-moss/15">
        <input
          id={id}
          type="number"
          min={0}
          max={max}
          step={step}
          value={value}
          onChange={(event) => {
            const next = Number(event.target.value);
            onChange(Number.isFinite(next) ? Math.max(0, next) : 0);
          }}
          className="w-full min-w-0 rounded-lg bg-transparent px-3 py-3 text-sm font-semibold text-forest outline-none"
        />
        <span className="shrink-0 pr-3 text-[0.62rem] font-medium text-ink/65">{unit}</span>
      </span>
      <span className="mt-1.5 block text-[0.62rem] leading-5 text-ink/65">{hint ?? (step < 1 ? plainNumber.format(value) : money(value))}</span>
    </label>
  );
}

export function CapitalPlanner() {
  // State is initialized through the reset helper so every example remains explicit.
  const [assumptions, setAssumptions] = useState<Assumptions>(defaults);
  const base = calculateMetrics(assumptions, 1, 1);
  const stress = calculateMetrics(assumptions, assumptions.stressCostFactor, assumptions.stressInflowFactor);
  const projection = buildProjection(assumptions);

  const update = (key: keyof Assumptions, value: number) => {
    setAssumptions((current) => ({ ...current, [key]: value }));
  };

  const exportCsv = () => {
    const rows = [
      ["Kode", "Parameter", "Nilai", "Satuan"],
      ["A01", "Saldo awal", assumptions.initialCash, "IDR"],
      ["A02", "Komitmen modal 12 bulan", assumptions.capitalCommitment, "IDR"],
      ["A03", "Biaya tetap per bulan", assumptions.monthlyOpex, "IDR/bulan"],
      ["A04", "Inflow operasional per bulan", assumptions.monthlyInflow, "IDR/bulan"],
      ["A05", "Cadangan minimum", assumptions.reserveMonths, "bulan"],
      ["A06", "Faktor biaya tekanan", assumptions.stressCostFactor, "pengali"],
      ["A07", "Faktor inflow tekanan", assumptions.stressInflowFactor, "pengali"],
      [],
      ["Bulan", "Arus kas dasar", "Saldo akhir dasar", "Arus kas tekanan", "Saldo akhir tekanan"],
      ...projection.map((month) => [month.month, month.baseNet, month.baseClosing, month.stressNet, month.stressClosing]),
    ];
    const csv = "\ufeff" + rows.map((row) => row.join(";")).join("\r\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "padi-capital-asumsi-keuangan.csv";
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 0);
  };

  const metricCards = [
    { label: "Kas setelah komitmen", base: money(base.afterCommitments), stress: money(stress.afterCommitments) },
    { label: "Cadangan minimum", base: money(base.reserve), stress: money(stress.reserve) },
    { label: "Posisi setelah cadangan", base: money(base.afterReserve), stress: money(stress.afterReserve), negative: base.afterReserve < 0 || stress.afterReserve < 0 },
    { label: "Runway termasuk komitmen", base: runwayText(base.runway), stress: runwayText(stress.runway) },
  ];

  return (
    <div className="rounded-[2rem] border border-ink/10 bg-cream p-5 shadow-card md:p-9">
      <div className="flex flex-col gap-6 border-b border-ink/10 pb-7 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="eyebrow text-moss">Illustrative Capital Planner</p>
          <h2 className="mt-3 text-3xl font-medium tracking-[-0.04em] text-forest">Uji ketahanan kas Anda.</h2>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-ink/65">Angka awal hanya contoh. Semua perhitungan berjalan di peramban; tidak ada input yang dikirim atau disimpan.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={() => setAssumptions(defaults)} className="btn min-h-11 border border-forest/20 px-4 text-xs text-forest"><RotateCcw className="h-4 w-4" /> Contoh awal</button>
          <button type="button" onClick={exportCsv} className="btn btn-primary min-h-11 px-4 text-xs"><Download className="h-4 w-4" /> Ekspor CSV</button>
        </div>
      </div>

      <div className="mt-8 grid gap-8 xl:grid-cols-[.85fr_1.15fr]">
        <div className="rounded-2xl bg-rice p-5 md:p-6">
          <div className="flex items-center gap-3"><WalletCards className="h-5 w-5 text-moss" /><h3 className="font-display text-lg font-semibold text-forest">Asumsi dasar</h3></div>
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <NumberField id="initial-cash" label="Saldo awal" value={assumptions.initialCash} onChange={(value) => update("initialCash", value)} unit="IDR" />
            <NumberField id="capital-commitment" label="Komitmen modal 12 bulan" value={assumptions.capitalCommitment} onChange={(value) => update("capitalCommitment", value)} unit="IDR" />
            <NumberField id="monthly-opex" label="Biaya tetap per bulan" value={assumptions.monthlyOpex} onChange={(value) => update("monthlyOpex", value)} unit="IDR/bulan" />
            <NumberField id="monthly-inflow" label="Inflow operasional per bulan" value={assumptions.monthlyInflow} onChange={(value) => update("monthlyInflow", value)} unit="IDR/bulan" hint="Jangan masukkan dividen atau pendanaan belum pasti." />
            <NumberField id="reserve-months" label="Cadangan minimum" value={assumptions.reserveMonths} onChange={(value) => update("reserveMonths", value)} unit="bulan" step={1} max={60} hint="Jumlah bulan biaya yang ingin dilindungi." />
            <div className="rounded-xl border border-gold/40 bg-gold/10 p-4 text-[0.65rem] leading-5 text-ink/65"><strong className="block text-forest">Prinsik input</strong>Gunakan saldo terverifikasi. Pisahkan dana yang sudah tersedia dari pendanaan yang baru dijanjikan.</div>
          </div>
          <details className="mt-6 border-t border-ink/10 pt-5">
            <summary className="cursor-pointer text-xs font-bold text-forest">Sesuaikan faktor skenario tekanan</summary>
            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              <NumberField id="stress-cost" label="Faktor biaya" value={assumptions.stressCostFactor} onChange={(value) => update("stressCostFactor", value)} unit="pengali" step={0.01} hint="Contoh: 1,15 berarti biaya naik 15%." />
              <NumberField id="stress-inflow" label="Faktor inflow" value={assumptions.stressInflowFactor} onChange={(value) => update("stressInflowFactor", value)} unit="pengali" step={0.01} hint="Contoh: 0,80 berarti inflow turun 20%." />
            </div>
          </details>
        </div>

        <div>
          <div className="rounded-2xl bg-forest-deep p-6 text-rice md:p-7">
            <div className="flex items-start gap-3"><TrendingDown className="mt-0.5 h-5 w-5 shrink-0 text-gold" /><div><p className="text-[0.62rem] font-bold uppercase tracking-[0.15em] text-gold">Status skenario tekanan</p><p className="mt-2 text-lg font-medium leading-7">{scenarioStatus(stress, projection, "stress")}</p></div></div>
            <div className="mt-6 grid gap-4 border-t border-rice/15 pt-5 text-xs leading-6 text-rice/65 sm:grid-cols-2">
              <div><p className="font-semibold text-rice">Dasar</p><p className="mt-1">{scenarioStatus(base, projection, "base")}</p></div>
              <div><p className="font-semibold text-rice">Tekanan</p><p className="mt-1">Biaya × {assumptions.stressCostFactor.toLocaleString("id-ID")} · Inflow × {assumptions.stressInflowFactor.toLocaleString("id-ID")}</p></div>
            </div>
          </div>

          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {metricCards.map((metric) => <div key={metric.label} className="rounded-xl border border-ink/10 bg-rice p-5"><p className="text-[0.62rem] font-bold uppercase tracking-[0.11em] text-moss">{metric.label}</p><p className={`mt-3 font-display text-lg font-semibold tracking-[-0.02em] ${metric.negative ? "text-[#9b3d32]" : "text-forest"}`}>{metric.base}</p><p className="mt-1 text-xs text-ink/65">Tekanan: {metric.stress}</p></div>)}
          </div>
        </div>
      </div>

      <div className="mt-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between"><div><p className="eyebrow text-moss">12-Month Projection</p><h3 className="mt-2 text-xl font-semibold text-forest">Arus kas dan saldo akhir</h3></div><p className="text-[0.65rem] leading-5 text-ink/65">Komitmen dibagi 12 bulan. Nilai negatif ditandai merah.</p></div>
        <div className="mt-5 overflow-x-auto rounded-xl border border-ink/10">
          <table className="w-full min-w-[720px] border-collapse text-right text-xs">
            <caption className="sr-only">Proyeksi arus kas dan saldo 12 bulan untuk skenario dasar dan tekanan</caption>
            <thead className="bg-forest text-rice"><tr><th scope="col" className="px-4 py-3 text-left font-semibold">Bulan</th><th scope="col" className="px-4 py-3 font-semibold">Arus kas dasar</th><th scope="col" className="px-4 py-3 font-semibold">Saldo dasar</th><th scope="col" className="px-4 py-3 font-semibold">Arus kas tekanan</th><th scope="col" className="px-4 py-3 font-semibold">Saldo tekanan</th></tr></thead>
            <tbody className="divide-y divide-ink/10 bg-rice">
              {projection.map((month) => <tr key={month.month}><th scope="row" className="px-4 py-3 text-left font-semibold text-forest">{month.month}</th><td className={`px-4 py-3 ${month.baseNet < 0 ? "text-[#9b3d32]" : "text-ink/65"}`}>{money(month.baseNet)}</td><td className={`px-4 py-3 font-semibold ${month.baseClosing < 0 ? "text-[#9b3d32]" : "text-forest"}`}>{money(month.baseClosing)}</td><td className={`px-4 py-3 ${month.stressNet < 0 ? "text-[#9b3d32]" : "text-ink/65"}`}>{money(month.stressNet)}</td><td className={`px-4 py-3 font-semibold ${month.stressClosing < 0 ? "text-[#9b3d32]" : "text-forest"}`}>{money(month.stressClosing)}</td></tr>)}
            </tbody>
          </table>
        </div>
      </div>
      <p className="mt-5 text-[0.65rem] leading-5 text-ink/65">Model ini tidak menilai kelayakan investasi, pajak, devisa, covenant, jaminan, atau kontinjen. “Tidak ada kekurangan aritmetika” bukan penilaian kesehatan perusahaan.</p>
    </div>
  );
}
