"use client";

import { useMemo, useState } from "react";
import {
  ASSUMPTIONS,
  SCENARIOS,
  hitungSkenario,
  nilaiAsumsi,
  type AssumptionCode,
  type AssumptionOverrides,
  type ScenarioId,
} from "@/lib/model";
import { formatIDR, formatPengali, formatRunway } from "@/lib/format";
import { TemuanList } from "@/components/temuan-list";

/**
 * Simulator what-if.
 *
 * Memakai fungsi `hitungSkenario` yang sama dengan halaman ringkasan, jadi
 * hasil geseran slider dapat ditelusuri ke rumus yang sama — bukan angka yang
 * dihitung ulang secara terpisah.
 */

type Slider = {
  kode: AssumptionCode;
  label: string;
  min: number;
  max: number;
  langkah: number;
  format: (nilai: number) => string;
};

const SLIDERS: Slider[] = [
  {
    kode: "A03",
    label: "Biaya tetap per bulan",
    min: 100_000_000,
    max: 2_000_000_000,
    langkah: 50_000_000,
    format: formatIDR,
  },
  {
    kode: "A06",
    label: "Faktor biaya skenario",
    min: 1,
    max: 2,
    langkah: 0.05,
    format: formatPengali,
  },
  {
    kode: "A04",
    label: "Inflow operasional per bulan",
    min: 0,
    max: 1_000_000_000,
    langkah: 50_000_000,
    format: formatIDR,
  },
  {
    kode: "A07",
    label: "Faktor inflow skenario",
    min: 0,
    max: 1,
    langkah: 0.05,
    format: formatPengali,
  },
];

export function Simulator() {
  const [skenario, setSkenario] = useState<ScenarioId>("tekanan");
  const [overrides, setOverrides] = useState<AssumptionOverrides>({});

  const hasil = useMemo(() => hitungSkenario(skenario, overrides), [skenario, overrides]);

  const ubah = (kode: AssumptionCode, nilai: number) => {
    setOverrides((sebelum) => ({ ...sebelum, [kode]: nilai }));
  };

  const gantiSkenario = (id: ScenarioId) => {
    setSkenario(id);
    setOverrides({});
  };

  return (
    <div className="simulator">
      <div className="jarak" role="group" aria-label="Pilih skenario dasar simulator">
        {SCENARIOS.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => gantiSkenario(item.id)}
            aria-pressed={skenario === item.id}
            className={`label ${skenario === item.id ? "label-skenario" : "label-netral"} ${
              item.id === "tekanan" && skenario === item.id ? "tekanan" : ""
            }`}
            style={{ cursor: "pointer", border: "none", font: "inherit", fontSize: "11px" }}
          >
            Skenario {item.label}
          </button>
        ))}
        <button
          type="button"
          onClick={() => setOverrides({})}
          className="label label-netral"
          style={{ cursor: "pointer", border: "none", font: "inherit", fontSize: "11px" }}
        >
          Reset asumsi
        </button>
      </div>

      <div className="kisi kisi-2">
        {SLIDERS.map((slider) => {
          const nilai = nilaiAsumsi(slider.kode, skenario, overrides);
          const asli = ASSUMPTIONS.find((item) => item.code === slider.kode)!;
          return (
            <div className="slider" key={slider.kode}>
              <label className="slider-kepala" htmlFor={`slider-${slider.kode}`}>
                <span>
                  {slider.label} <span className="mono teks-tenang">({asli.code})</span>
                </span>
                <strong>{slider.format(nilai)}</strong>
              </label>
              <input
                id={`slider-${slider.kode}`}
                type="range"
                min={slider.min}
                max={slider.max}
                step={slider.langkah}
                value={nilai}
                onChange={(event) => ubah(slider.kode, Number(event.target.value))}
              />
              <span className="slider-skala">
                <span>{slider.format(slider.min)}</span>
                <span>{slider.format(slider.max)}</span>
              </span>
            </div>
          );
        })}
      </div>

      <div className="simulator-hasil" aria-live="polite">
        <div className="hasil-item">
          <span>Posisi setelah cadangan</span>
          <strong className={hasil.posisiSetelahCadangan < 0 ? "negatif" : ""}>
            {formatIDR(hasil.posisiSetelahCadangan)}
          </strong>
        </div>
        <div className="hasil-item">
          <span>Runway operasional</span>
          <strong>{formatRunway(hasil.runwayOperasional)}</strong>
        </div>
        <div className="hasil-item">
          <span>Runway termasuk komitmen</span>
          <strong>{formatRunway(hasil.runwayTermasukKomitmen)}</strong>
        </div>
        <div className="hasil-item">
          <span>Saldo akhir bulan 12</span>
          <strong className={hasil.saldoAkhir12 < 0 ? "negatif" : ""}>
            {formatIDR(hasil.saldoAkhir12)}
          </strong>
        </div>
      </div>

      <TemuanList temuan={hasil.temuan} />
    </div>
  );
}
