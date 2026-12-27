import { Shell } from "@/components/shell";
import { Label } from "@/components/kpi";
import { BalanceChart } from "@/components/balance-chart";
import { TemuanList } from "@/components/temuan-list";
import { Simulator } from "@/components/simulator";
import { HASIL, SCENARIOS, ASSUMPTIONS, ASUMSI_BELUM_TERVERIFIKASI } from "@/lib/model";
import { formatIDR, formatRunway } from "@/lib/format";

export const metadata = { title: "Ringkasan" };

/** Baris tabel perbandingan skenario. */
function Baris({
  metrik,
  dasar,
  tekanan,
  rumus,
  negatif,
}: {
  metrik: string;
  dasar: string;
  tekanan: string;
  rumus?: string;
  negatif?: boolean;
}) {
  return (
    <tr>
      <td>
        {metrik}
        {rumus && <div className="mono teks-tenang">{rumus}</div>}
      </td>
      <td className={negatif ? "negatif" : undefined}>{dasar}</td>
      <td className={negatif ? "negatif" : undefined}>{tekanan}</td>
    </tr>
  );
}

export default function RingkasanPage() {
  const dasar = HASIL.dasar;
  const tekanan = HASIL.tekanan;

  const series = [
    {
      id: "dasar",
      label: "Skenario dasar",
      warna: "#12372b",
      nilai: [dasar.proyeksi[0].saldoAwal, ...dasar.proyeksi.map((item) => item.saldoAkhir)],
    },
    {
      id: "tekanan",
      label: "Skenario tekanan",
      warna: "#86692f",
      nilai: [tekanan.proyeksi[0].saldoAwal, ...tekanan.proyeksi.map((item) => item.saldoAkhir)],
    },
  ];

  return (
    <Shell
      aktif="/"
      judul="Ringkasan satu halaman"
      subjudul="Saldo, komitmen, cadangan, dan posisi setelah cadangan untuk rapat manajemen"
      tindakan={<Label varian="waspada">Data contoh ilustratif</Label>}
    >
      <div className="banner" role="note">
        <svg
          className="banner-ikon"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <path d="M12 9v4M12 17h.01" />
          <path d="M10.3 3.9L1.9 18a2 2 0 001.7 3h16.8a2 2 0 001.7-3L13.7 3.9a2 2 0 00-3.4 0z" />
        </svg>
        <p>
          <strong>Seluruh angka di bawah dihitung dari asumsi contoh ilustratif yang belum
          diverifikasi ({ASUMSI_BELUM_TERVERIFIKASI} dari {ASSUMPTIONS.length} asumsi).</strong>{" "}
          Model ini bukan proyeksi kinerja aktual, rekomendasi besaran modal, penawaran
          investasi, atau nasihat keuangan. Ganti nilai asumsi dengan data berbukti sebelum
          dipakai untuk keputusan.
        </p>
      </div>

      <section className="kartu" aria-labelledby="judul-perbandingan">
        <div className="kartu-kepala">
          <h2 id="judul-perbandingan">Perbandingan skenario</h2>
          <p>Dihitung dari A01–A07 dengan rumus docs/07 bagian 5</p>
        </div>
        <div className="kartu-badan rapat tabel-bungkus">
          <table className="tabel">
            <caption>
              Nilai dalam rupiah penuh. Kolom runway dalam bulan.
            </caption>
            <thead>
              <tr>
                <th scope="col">Metrik</th>
                {SCENARIOS.map((item) => (
                  <th scope="col" key={item.id}>
                    {item.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              <Baris
                metrik="Saldo awal"
                rumus="A01"
                dasar={formatIDR(dasar.proyeksi[0].saldoAwal)}
                tekanan={formatIDR(tekanan.proyeksi[0].saldoAwal)}
              />
              <Baris
                metrik="Komitmen modal 12 bulan"
                rumus="A02"
                dasar={formatIDR(dasar.komitmenBulanan * 12)}
                tekanan={formatIDR(tekanan.komitmenBulanan * 12)}
              />
              <Baris
                metrik="Kas setelah komitmen"
                rumus="A01 − A02"
                dasar={formatIDR(dasar.kasSetelahKomitmen)}
                tekanan={formatIDR(tekanan.kasSetelahKomitmen)}
                negatif={dasar.kasSetelahKomitmen < 0 || tekanan.kasSetelahKomitmen < 0}
              />
              <Baris
                metrik="Cadangan minimum"
                rumus="Biaya disesuaikan × A05"
                dasar={formatIDR(dasar.cadanganMinimum)}
                tekanan={formatIDR(tekanan.cadanganMinimum)}
              />
              <Baris
                metrik="Posisi setelah cadangan"
                rumus="Kas setelah komitmen − cadangan"
                dasar={formatIDR(dasar.posisiSetelahCadangan)}
                tekanan={formatIDR(tekanan.posisiSetelahCadangan)}
                negatif={dasar.posisiSetelahCadangan < 0 || tekanan.posisiSetelahCadangan < 0}
              />
              <Baris
                metrik="Net burn operasional / bulan"
                rumus="Biaya disesuaikan − inflow disesuaikan"
                dasar={formatIDR(dasar.netBurn)}
                tekanan={formatIDR(tekanan.netBurn)}
              />
              <Baris
                metrik="Runway operasional"
                rumus="A01 ÷ net burn"
                dasar={formatRunway(dasar.runwayOperasional)}
                tekanan={formatRunway(tekanan.runwayOperasional)}
              />
              <Baris
                metrik="Runway termasuk komitmen"
                rumus="A01 ÷ (net burn + komitmen bulanan)"
                dasar={formatRunway(dasar.runwayTermasukKomitmen)}
                tekanan={formatRunway(tekanan.runwayTermasukKomitmen)}
              />
              <Baris
                metrik="Saldo akhir bulan 12"
                dasar={formatIDR(dasar.saldoAkhir12)}
                tekanan={formatIDR(tekanan.saldoAkhir12)}
                negatif={dasar.saldoAkhir12 < 0 || tekanan.saldoAkhir12 < 0}
              />
              <Baris
                metrik="Bulan pertama saldo negatif"
                dasar={dasar.bulanNegatifPertama === null ? "tidak ada" : `bulan ${dasar.bulanNegatifPertama}`}
                tekanan={
                  tekanan.bulanNegatifPertama === null
                    ? "tidak ada"
                    : `bulan ${tekanan.bulanNegatifPertama}`
                }
                negatif={dasar.bulanNegatifPertama !== null || tekanan.bulanNegatifPertama !== null}
              />
            </tbody>
          </table>
        </div>
      </section>

      <section className="kartu" aria-labelledby="judul-grafik">
        <div className="kartu-kepala">
          <h2 id="judul-grafik">Saldo proyeksi 12 bulan</h2>
          <p>Garis putus-putus adalah titik nol; area merah adalah saldo negatif</p>
        </div>
        <div className="kartu-badan">
          <BalanceChart
            series={series}
            judul="Grafik saldo proyeksi 12 bulan untuk skenario dasar dan tekanan"
          />
        </div>
      </section>

      <div className="kisi kisi-2">
        {SCENARIOS.map((skenario) => {
          const hasil = HASIL[skenario.id];
          return (
            <section className="kartu" key={skenario.id} aria-labelledby={`temuan-${skenario.id}`}>
              <div className="kartu-kepala">
                <h2 id={`temuan-${skenario.id}`}>
                  Temuan — skenario {skenario.label.toLowerCase()}
                </h2>
                <Label varian={hasil.temuan.some((item) => item.tingkat === "kritis") ? "kritis" : "netral"}>
                  {hasil.temuan.length} temuan
                </Label>
              </div>
              <div className="kartu-badan">
                <TemuanList temuan={hasil.temuan} />
              </div>
            </section>
          );
        })}
      </div>

      <section className="kartu" aria-labelledby="judul-simulator">
        <div className="kartu-kepala">
          <h2 id="judul-simulator">Simulator what-if</h2>
          <p>
            Geser asumsi untuk menguji ketahanan kas. Hasil dihitung ulang dengan rumus yang
            sama, bukan angka yang disimpan.
          </p>
        </div>
        <div className="kartu-badan">
          <Simulator />
        </div>
      </section>

      <p className="teks-kecil teks-tenang">
        Runway adalah indikator aritmetika, bukan jaminan kelangsungan hidup. Status{" "}
        <em>secara aritmetika memadai</em> hanya berarti model tidak menunjukkan kekurangan pada
        input tertentu — bukan penilaian kelayakan atau kesehatan perusahaan secara
        keseluruhan. Angka berwarna merah menandai saldo atau posisi di bawah nol.
      </p>
    </Shell>
  );
}
