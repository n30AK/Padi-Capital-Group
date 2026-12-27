import { formatIDRRingkas } from "@/lib/format";

/**
 * Grafik saldo proyeksi 12 bulan untuk beberapa skenario.
 *
 * SVG buatan sendiri (tanpa pustaka grafik) supaya aplikasi internal tidak
 * menambah dependensi dan hasilnya tetap statis — tidak butuh JavaScript.
 */

export type Series = {
  id: string;
  label: string;
  warna: string;
  /** Indeks 0 = saldo awal (sebelum bulan 1), lalu saldo akhir tiap bulan. */
  nilai: number[];
};

const LEBAR = 760;
const TINGGI = 320;
const MARGIN = { atas: 18, kanan: 18, bawah: 36, kiri: 82 };

function langkahBagus(rentang: number, target: number): number {
  if (rentang <= 0) return 1;
  const kasar = rentang / target;
  const besar = Math.pow(10, Math.floor(Math.log10(kasar)));
  const normal = kasar / besar;
  const langkah = normal >= 5 ? 10 : normal >= 2 ? 5 : normal >= 1 ? 2 : 1;
  return langkah * besar;
}

export function BalanceChart({ series, judul }: { series: Series[]; judul: string }) {
  const semuaNilai = series.flatMap((item) => item.nilai);
  const minimum = Math.min(0, ...semuaNilai);
  const maksimum = Math.max(0, ...semuaNilai);
  const langkah = langkahBagus(maksimum - minimum, 5);

  const bawah = Math.floor(minimum / langkah) * langkah;
  const atas = Math.ceil(maksimum / langkah) * langkah;

  const lebarPlot = LEBAR - MARGIN.kiri - MARGIN.kanan;
  const tinggiPlot = TINGGI - MARGIN.atas - MARGIN.bawah;
  const bulan = Math.max(...series.map((item) => item.nilai.length - 1));

  const x = (indeks: number) => MARGIN.kiri + (indeks / bulan) * lebarPlot;
  const y = (nilai: number) =>
    MARGIN.atas + ((atas - nilai) / (atas - bawah || 1)) * tinggiPlot;

  const garis: number[] = [];
  for (let nilai = bawah; nilai <= atas + langkah / 2; nilai += langkah) {
    garis.push(nilai);
  }

  const adaNol = bawah < 0 && atas > 0;

  return (
    <figure style={{ margin: 0 }}>
      <svg
        className="grafik"
        viewBox={`0 0 ${LEBAR} ${TINGGI}`}
        role="img"
        aria-label={judul}
        preserveAspectRatio="xMidYMid meet"
      >
        <title>{judul}</title>

        {/* garis horizontal + label sumbu Y */}
        {garis.map((nilai) => (
          <g key={nilai}>
            <line
              x1={MARGIN.kiri}
              x2={LEBAR - MARGIN.kanan}
              y1={y(nilai)}
              y2={y(nilai)}
              stroke={nilai === 0 ? "#8b968d" : "#e4e9e4"}
              strokeWidth={nilai === 0 ? 1.4 : 1}
              strokeDasharray={nilai === 0 ? "5 4" : undefined}
            />
            <text
              x={MARGIN.kiri - 10}
              y={y(nilai) + 3.5}
              textAnchor="end"
              fontSize="10.5"
              fill="#7b877e"
            >
              {formatIDRRingkas(nilai)}
            </text>
          </g>
        ))}

        {/* label sumbu X */}
        {Array.from({ length: bulan + 1 }, (_, indeks) => indeks).map((indeks) => (
          <text
            key={indeks}
            x={x(indeks)}
            y={TINGGI - MARGIN.bawah + 18}
            textAnchor="middle"
            fontSize="10.5"
            fill="#7b877e"
          >
            {indeks === 0 ? "awal" : indeks}
          </text>
        ))}
        <text
          x={LEBAR - MARGIN.kanan}
          y={TINGGI - 6}
          textAnchor="end"
          fontSize="10.5"
          fill="#7b877e"
        >
          bulan ke–
        </text>

        {/* area negatif diberi latar tipis agar langsung terbaca */}
        {adaNol && (
          <rect
            x={MARGIN.kiri}
            y={y(0)}
            width={lebarPlot}
            height={Math.max(0, MARGIN.atas + tinggiPlot - y(0))}
            fill="#a32a1f"
            opacity="0.045"
          />
        )}

        {/* garis tiap skenario */}
        {series.map((item) => {
          const titik = item.nilai
            .map((nilai, indeks) => `${x(indeks)},${y(nilai)}`)
            .join(" ");
          return (
            <g key={item.id}>
              <polyline
                points={titik}
                fill="none"
                stroke={item.warna}
                strokeWidth="2.2"
                strokeLinejoin="round"
                strokeLinecap="round"
              />
              {item.nilai.map((nilai, indeks) => (
                <circle
                  key={indeks}
                  cx={x(indeks)}
                  cy={y(nilai)}
                  r={indeks === item.nilai.length - 1 ? 3.4 : 2}
                  fill={item.warna}
                />
              ))}
            </g>
          );
        })}
      </svg>

      <div className="legenda">
        {series.map((item) => (
          <span key={item.id} className="legenda-item">
            <span className="legenda-garis" style={{ background: item.warna }} />
            {item.label}
          </span>
        ))}
      </div>
    </figure>
  );
}
