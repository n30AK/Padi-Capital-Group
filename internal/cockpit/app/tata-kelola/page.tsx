import { Shell } from "@/components/shell";
import { Label } from "@/components/kpi";
import {
  CHECKLIST_MUTU,
  INTERPRETASI,
  KONTROL,
  PEMILIK,
} from "@/lib/model";

export const metadata = { title: "Tata kelola" };

const OUTPUT_RAPAT = [
  "Ringkasan satu halaman: saldo, komitmen, cadangan, dan posisi setelah cadangan.",
  "Grafik saldo 12 bulan untuk dasar dan tekanan.",
  "Tabel 13 minggu untuk kebutuhan kas jangka pendek.",
  "Daftar asumsi paling sensitif dan buktinya.",
  "Keputusan yang diminta serta alternatif.",
  "Tindakan, pemilik, dan tanggal.",
  "Perubahan terhadap versi sebelumnya.",
];

export default function TataKelolaPage() {
  return (
    <Shell
      aktif="/tata-kelola"
      judul="Tata kelola model"
      subjudul="Pemilik, kontrol, pemeriksaan mutu, dan panduan interpretasi"
      tindakan={<Label varian="netral">Versi 1.0</Label>}
    >
      <div className="kisi kisi-2">
        <section className="kartu" aria-labelledby="judul-pemilik">
          <div className="kartu-kepala">
            <h2 id="judul-pemilik">Pemilik model</h2>
            <p>docs/07 bagian 9</p>
          </div>
          <div className="kartu-badan">
            <ul className="daftar-peran">
              {PEMILIK.map((item) => (
                <li key={item.peran}>
                  <strong>{item.peran}</strong>
                  <span>{item.tanggungJawab}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="kartu" aria-labelledby="judul-kontrol">
          <div className="kartu-kepala">
            <h2 id="judul-kontrol">Kontrol</h2>
            <p>Yang harus berlaku pada setiap pemakaian</p>
          </div>
          <div className="kartu-badan">
            <ul className="daftar">
              {KONTROL.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </section>
      </div>

      <section className="kartu" aria-labelledby="judul-mutu">
        <div className="kartu-kepala">
          <h2 id="judul-mutu">Pemeriksaan kualitas</h2>
          <p>Harus dicentang oleh pemeriksa yang tidak memasukkan seluruh asumsi</p>
        </div>
        <div className="kartu-badan">
          <ul className="daftar">
            {CHECKLIST_MUTU.map((item) => (
              <li key={item}>
                <span className="kotak" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="kartu" aria-labelledby="judul-interpretasi">
        <div className="kartu-kepala">
          <h2 id="judul-interpretasi">Panduan interpretasi</h2>
          <p>docs/07 bagian 7 — arti awal, bukan kesimpulan akhir</p>
        </div>
        <div className="kartu-badan rapat tabel-bungkus">
          <table className="tabel">
            <thead>
              <tr>
                <th scope="col">Kondisi</th>
                <th scope="col">Makna awal</th>
                <th scope="col">Tindakan</th>
              </tr>
            </thead>
            <tbody>
              {INTERPRETASI.map((item) => (
                <tr key={item.kondisi}>
                  <td style={{ fontWeight: 600 }}>{item.kondisi}</td>
                  <td style={{ textAlign: "left" }}>{item.makna}</td>
                  <td style={{ textAlign: "left" }}>{item.tindakan}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <div className="kisi kisi-2">
        <section className="kartu" aria-labelledby="judul-output">
          <div className="kartu-kepala">
            <h2 id="judul-output">Output untuk rapat</h2>
            <p>docs/07 bagian 10</p>
          </div>
          <div className="kartu-badan">
            <ul className="daftar">
              {OUTPUT_RAPAT.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="kartu" aria-labelledby="judul-log">
          <div className="kartu-kepala">
            <h2 id="judul-log">Log perubahan</h2>
            <p>Versi disetujui tidak diedit langsung; buat versi baru</p>
          </div>
          <div className="kartu-badan rapat tabel-bungkus">
            <table className="tabel">
              <thead>
                <tr>
                  <th scope="col">Versi</th>
                  <th scope="col">Tanggal</th>
                  <th scope="col">Perubahan</th>
                  <th scope="col">Status</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>1.0</td>
                  <td>26 Des 2026</td>
                  <td style={{ textAlign: "left" }}>
                    Model awal: asumsi A01–A07, dua skenario, rumus inti
                  </td>
                  <td style={{ textAlign: "left" }}>
                    <Label varian="waspada">Belum disetujui</Label>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </Shell>
  );
}
