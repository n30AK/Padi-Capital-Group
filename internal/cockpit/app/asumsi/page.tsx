import { Shell } from "@/components/shell";
import { Label } from "@/components/kpi";
import { ASSUMPTIONS, ASUMSI_BELUM_TERVERIFIKASI, RUMUS } from "@/lib/model";
import { formatAngka, formatIDR, formatPengali } from "@/lib/format";

export const metadata = { title: "Register asumsi" };

/** Format nilai sesuai satuannya. */
function formatNilai(nilai: number, satuan: string): string {
  if (satuan === "IDR" || satuan === "IDR/bulan") return formatIDR(nilai);
  if (satuan === "pengali") return formatPengali(nilai);
  if (satuan === "bulan") return `${formatAngka(nilai)} bulan`;
  return formatAngka(nilai);
}

export default function AsumsiPage() {
  const total = ASSUMPTIONS.length;
  const persenTerverifikasi = ((total - ASUMSI_BELUM_TERVERIFIKASI) / total) * 100;

  return (
    <Shell
      aktif="/asumsi"
      judul="Register asumsi"
      subjudul="Input model, status bukti, dan rumus yang memakainya"
      tindakan={<Label varian="waspada">{ASUMSI_BELUM_TERVERIFIKASI} belum diverifikasi</Label>}
    >
      <section className="kartu" aria-labelledby="judul-status">
        <div className="kartu-kepala">
          <h2 id="judul-status">Status bukti</h2>
          <p>Asumsi tanpa bukti tidak boleh dipakai sebagai dasar keputusan</p>
        </div>
        <div className="kartu-badan">
          <div className="progres">
            <div className="jarak" style={{ justifyContent: "space-between" }}>
              <span className="teks-kecil teks-tenang">
                {total - ASUMSI_BELUM_TERVERIFIKASI} dari {total} asumsi terverifikasi
              </span>
              <span className="teks-kecil mono">{persenTerverifikasi.toFixed(0)}%</span>
            </div>
            <div
              className="progres-bilah"
              role="progressbar"
              aria-valuemin={0}
              aria-valuemax={total}
              aria-valuenow={total - ASUMSI_BELUM_TERVERIFIKASI}
              aria-label="Jumlah asumsi yang sudah terverifikasi"
            >
              <div className="progres-isi" style={{ width: `${persenTerverifikasi}%` }} />
            </div>
          </div>
          <p className="teks-kecil teks-tenang" style={{ marginTop: 12 }}>
            Tidak termasuk secara default: pendanaan yang belum pasti, dividen yang belum
            dinyatakan, pinjaman yang belum disetujui, atau manfaat sinergi yang belum terbukti.
          </p>
        </div>
      </section>

      <section aria-labelledby="judul-daftar-asumsi">
        <h2 id="judul-daftar-asumsi" className="sr-saja">
          Daftar asumsi
        </h2>
        <div className="kisi kisi-2">
          {ASSUMPTIONS.map((asumsi) => (
            <article className="asumsi" key={asumsi.code}>
              <div className="asumsi-kepala">
                <div className="jarak">
                  <span className="asumsi-kode">{asumsi.code}</span>
                  <span className="asumsi-judul">{asumsi.label}</span>
                </div>
                <Label varian={asumsi.evidenceStatus === "Terverifikasi" ? "aman" : "waspada"}>
                  {asumsi.evidenceStatus}
                </Label>
              </div>

              <div className="asumsi-nilai">
                <div>
                  <span>Dasar</span>
                  <strong>{formatNilai(asumsi.values.dasar, asumsi.unit)}</strong>
                </div>
                <div>
                  <span>Tekanan</span>
                  <strong>{formatNilai(asumsi.values.tekanan, asumsi.unit)}</strong>
                </div>
              </div>

              <dl className="asumsi-definisi">
                <dt>Definisi</dt>
                <dd>{asumsi.definition}</dd>
                <dt>Bukti yang dicari</dt>
                <dd>{asumsi.evidenceNeeded}</dd>
                <dt>Satuan · catatan</dt>
                <dd>
                  <span className="mono">{asumsi.unit}</span> · {asumsi.note}
                </dd>
              </dl>
            </article>
          ))}
        </div>
      </section>

      <section className="kartu" aria-labelledby="judul-rumus">
        <div className="kartu-kepala">
          <h2 id="judul-rumus">Rumus inti</h2>
          <p>Diambil dari docs/07 bagian 5 — satu sumber untuk semua halaman</p>
        </div>
        <div className="kartu-badan">
          <ul className="daftar-rumus">
            {RUMUS.map((item) => (
              <li key={item.label}>
                <strong>{item.label}</strong>
                <span>
                  <code>{item.ekspresi}</code>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </Shell>
  );
}
