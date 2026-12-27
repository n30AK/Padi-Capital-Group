import type { Temuan } from "@/lib/model";
import { Label } from "@/components/kpi";

const VARIAN = { kritis: "kritis", perhatian: "waspada", info: "netral" } as const;
const TEKS = { kritis: "Kritis", perhatian: "Perhatian", info: "Info" } as const;

/** Daftar temuan otomatis dari aturan docs/07 bagian 7. */
export function TemuanList({ temuan }: { temuan: Temuan[] }) {
  if (temuan.length === 0) {
    return <p className="teks-tenang teks-kecil">Tidak ada temuan pada skenario ini.</p>;
  }

  return (
    <ul className="daftar-temuan">
      {temuan.map((item) => (
        <li key={item.judul} className={`temuan ${item.tingkat}`}>
          <span className="temuan-judul">
            <Label varian={VARIAN[item.tingkat]}>{TEKS[item.tingkat]}</Label>
            {item.judul}
          </span>
          <span className="temuan-detail">{item.detail}</span>
          <span className="temuan-tindakan">{item.tindakan}</span>
        </li>
      ))}
    </ul>
  );
}
