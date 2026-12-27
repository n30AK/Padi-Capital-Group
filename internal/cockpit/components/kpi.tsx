import type { ReactNode } from "react";

/** Kartu metrik ringkas. */
export function Kpi({
  label,
  nilai,
  catatan,
  nada = "netral",
}: {
  label: string;
  nilai: ReactNode;
  catatan?: ReactNode;
  nada?: "netral" | "aman" | "negatif";
}) {
  const kelas = ["kpi-nilai", nada === "negatif" ? "negatif" : nada === "aman" ? "aman" : ""]
    .filter(Boolean)
    .join(" ");

  return (
    <div className="kpi">
      <span className="kpi-label">{label}</span>
      <strong className={kelas}>{nilai}</strong>
      {catatan && <span className="kpi-catatan">{catatan}</span>}
    </div>
  );
}

/** Label status kecil dengan varian warna. */
export function Label({
  children,
  varian = "netral",
}: {
  children: ReactNode;
  varian?: "kritis" | "waspada" | "aman" | "netral";
}) {
  return <span className={`label label-${varian}`}>{children}</span>;
}
