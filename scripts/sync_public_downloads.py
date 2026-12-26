#!/usr/bin/env python3
"""Salin dokumen Markdown ke folder public/downloads agar dapat diunduh sebagai berkas statis.

GitHub Pages hanya menyajikan berkas statis, sehingga route handler dinamis
`/dokumen/[slug]/unduh` tidak dapat dipakai pada hasil `next build` dengan
`output: "export"`. Berkas unduhan disiapkan di sini dan ditautkan langsung
dari halaman pustaka dokumen.

Jalankan otomatis melalui npm script `predev` dan `prebuild`.
"""

from pathlib import Path
import shutil

ROOT = Path(__file__).resolve().parent.parent
SOURCE = ROOT / "docs"
TARGET = ROOT / "public" / "downloads"

# Daftar slug harus konsisten dengan lib/documents.ts.
SLUGS = [
    "01-blueprint-induk",
    "02-enterprise-system-management",
    "03-brand-dan-website",
    "04-paket-aksi-90-hari",
    "05-template-tata-kelola-dan-investasi",
    "06-enterprise-implementation-backlog",
    "07-model-perencanaan-modal-dan-keuangan",
    "08-analisis-ui-ux-temper",
]


def main() -> None:
    TARGET.mkdir(parents=True, exist_ok=True)
    copied = 0
    for slug in SLUGS:
        source_file = SOURCE / f"{slug}.md"
        if not source_file.exists():
            raise SystemExit(f"Dokumen sumber tidak ditemukan: {source_file}")
        shutil.copyfile(source_file, TARGET / f"{slug}.md")
        copied += 1

    # Bersihkan berkas unduhan yang bukan bagian dari pustaka saat ini.
    expected = {f"{slug}.md" for slug in SLUGS}
    for existing in TARGET.glob("*.md"):
        if existing.name not in expected:
            existing.unlink()

    print(f"Menyiapkan {copied} berkas unduhan di {TARGET.relative_to(ROOT)}")


if __name__ == "__main__":
    main()
