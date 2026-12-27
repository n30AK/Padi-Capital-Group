import Link from "next/link";
import { Shell } from "@/components/shell";

export const metadata = { title: "Tidak ditemukan" };

export default function NotFound() {
  return (
    <Shell aktif="" judul="Halaman tidak ditemukan" subjudul="Alamat yang Anda buka tidak ada pada cockpit ini">
      <section className="kartu">
        <div className="kartu-badan">
          <p className="teks-tenang" style={{ marginBottom: 16 }}>
            Periksa kembali alamatnya, atau kembali ke ringkasan.
          </p>
          <Link href="/" className="label label-skenario" style={{ textDecoration: "none" }}>
            Kembali ke ringkasan
          </Link>
        </div>
      </section>
    </Shell>
  );
}
