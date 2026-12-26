#!/usr/bin/env python3
"""Sajikan hasil static export (folder out/) di bawah prefix proyek.

GitHub Pages menyajikan situs proyek di bawah /<nama-repo>/, sehingga tautan
absolut harus memakai prefix tersebut. Skrip ini memungkinkan pemeriksaan tautan
pada hasil build statis yang sebenarnya sebelum publikasi.

Pemakaian:
    npm run build:static
    python3 scripts/serve_static.py
    python3 scripts/check_site_links.py http://127.0.0.1:4321/Padi-Capital-Group
"""

import os
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import unquote, urlsplit

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "out"
PREFIX = os.environ.get("PREVIEW_PREFIX", "/Padi-Capital-Group").strip("/")
PORT = int(os.environ.get("PORT", "4321"))


class PrefixedHandler(SimpleHTTPRequestHandler):
    def translate_path(self, path: str) -> str:
        clean = unquote(urlsplit(path).path)
        prefix = f"/{PREFIX}/"
        if clean.startswith(prefix):
            clean = clean[len(prefix):]
        elif clean == f"/{PREFIX}":
            clean = "/"

        # Meniru perilaku GitHub Pages: /profil dilayani dari profil.html.
        relative = clean.lstrip("/")
        candidate = OUT / relative
        if candidate.is_dir():
            candidate = candidate / "index.html"
        if not candidate.exists() and relative and not relative.endswith("/"):
            html_candidate = OUT / f"{relative}.html"
            if html_candidate.exists():
                candidate = html_candidate
        return str(candidate)

    def do_GET(self) -> None:  # noqa: N802 - nama method bawaan BaseHTTPRequestHandler
        clean = urlsplit(self.path).path
        if clean in ("", "/", f"/{PREFIX}"):
            self.send_response(301)
            self.send_header("Location", f"/{PREFIX}/")
            self.end_headers()
            return
        super().do_GET()

    def end_headers(self) -> None:
        self.send_header("Cache-Control", "no-store")
        super().end_headers()


def main() -> None:
    if not OUT.is_dir():
        raise SystemExit("Folder out/ belum ada. Jalankan `npm run build:static` terlebih dahulu.")
    handler = partial(PrefixedHandler, directory=str(OUT))
    server = ThreadingHTTPServer(("0.0.0.0", PORT), handler)
    print(f"Static preview: http://127.0.0.1:{PORT}/{PREFIX}/", flush=True)
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass
    finally:
        server.server_close()


if __name__ == "__main__":
    main()
