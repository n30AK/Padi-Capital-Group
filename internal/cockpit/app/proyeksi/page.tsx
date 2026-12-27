import { Shell } from "@/components/shell";
import { Label } from "@/components/kpi";
import { HASIL, SCENARIOS, type HasilSkenario } from "@/lib/model";
import { formatIDR } from "@/lib/format";

export const metadata = { title: "Proyeksi kas" };

function TabelBulanan({ hasil }: { hasil: HasilSkenario }) {
  return (
    <table className="tabel">
      <caption>
        Arus kas bulan = inflow − biaya − komitmen − pengeluaran lain (pengeluaran lain = 0
        karena tidak punya input pada A01–A07).
      </caption>
      <thead>
        <tr>
          <th scope="col">Bulan</th>
          <th scope="col">Inflow</th>
          <th scope="col">Biaya</th>
          <th scope="col">Komitmen</th>
          <th scope="col">Arus kas</th>
          <th scope="col">Saldo awal</th>
          <th scope="col">Saldo akhir</th>
        </tr>
      </thead>
      <tbody>
        {hasil.proyeksi.map((item) => (
          <tr key={item.bulan}>
            <td>{item.bulan}</td>
            <td>{formatIDR(item.inflow)}</td>
            <td>{formatIDR(item.biaya)}</td>
            <td>{formatIDR(item.komitmen)}</td>
            <td className={item.arusKas < 0 ? "negatif" : undefined}>{formatIDR(item.arusKas)}</td>
            <td>{formatIDR(item.saldoAwal)}</td>
            <td className={item.saldoAkhir < 0 ? "negatif" : undefined}>
              {formatIDR(item.saldoAkhir)}
            </td>
          </tr>
        ))}
        <tr className="total">
          <td>Total 12 bulan</td>
          <td>{formatIDR(hasil.inflowBulanan * 12)}</td>
          <td>{formatIDR(hasil.biayaBulanan * 12)}</td>
          <td>{formatIDR(hasil.komitmenBulanan * 12)}</td>
          <td>{formatIDR(hasil.proyeksi.at(-1)!.arusKas * 12)}</td>
          <td>{formatIDR(hasil.proyeksi[0].saldoAwal)}</td>
          <td className={hasil.saldoAkhir12 < 0 ? "negatif" : undefined}>
            {formatIDR(hasil.saldoAkhir12)}
          </td>
        </tr>
      </tbody>
    </table>
  );
}

function TabelMingguan({ hasil }: { hasil: HasilSkenario }) {
  return (
    <table className="tabel">
      <caption>
        Nilai mingguan = nilai bulanan × 12 ÷ 52. Ini pendekatan; pembayaran aktual harus
        dimasukkan pada minggu terjadinya bila tersedia.
      </caption>
      <thead>
        <tr>
          <th scope="col">Minggu</th>
          <th scope="col">Arus kas</th>
          <th scope="col">Saldo awal</th>
          <th scope="col">Saldo akhir</th>
        </tr>
      </thead>
      <tbody>
        {hasil.mingguan.map((item) => (
          <tr key={item.minggu}>
            <td>{item.minggu}</td>
            <td className={item.arusKas < 0 ? "negatif" : undefined}>{formatIDR(item.arusKas)}</td>
            <td>{formatIDR(item.saldoAwal)}</td>
            <td className={item.saldoAkhir < 0 ? "negatif" : undefined}>
              {formatIDR(item.saldoAkhir)}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default function ProyeksiPage() {
  return (
    <Shell
      aktif="/proyeksi"
      judul="Proyeksi kas"
      subjudul="Proyeksi 12 bulan dan 13 minggu untuk kedua skenario"
      tindakan={<Label varian="waspada">Data contoh ilustratif</Label>}
    >
      {SCENARIOS.map((skenario) => {
        const hasil = HASIL[skenario.id];
        return (
          <section className="kartu" key={skenario.id} aria-labelledby={`proyeksi-${skenario.id}`}>
            <div className="kartu-kepala">
              <h2 id={`proyeksi-${skenario.id}`}>
                Proyeksi 12 bulan — skenario {skenario.label.toLowerCase()}
              </h2>
              <p>{skenario.note}</p>
            </div>
            <div className="kartu-badan rapat tabel-bungkus">
              <TabelBulanan hasil={hasil} />
            </div>
          </section>
        );
      })}

      <div className="kisi kisi-2">
        {SCENARIOS.map((skenario) => (
          <section className="kartu" key={`minggu-${skenario.id}`} aria-labelledby={`mingguan-${skenario.id}`}>
            <div className="kartu-kepala">
              <h2 id={`mingguan-${skenario.id}`}>
                13 minggu kas — {skenario.label.toLowerCase()}
              </h2>
              <p>Likuiditas jangka pendek</p>
            </div>
            <div className="kartu-badan rapat tabel-bungkus">
              <TabelMingguan hasil={HASIL[skenario.id]} />
            </div>
          </section>
        ))}
      </div>
    </Shell>
  );
}
