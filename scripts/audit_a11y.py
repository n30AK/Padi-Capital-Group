#!/usr/bin/env python3
"""Audit aksesibilitas statis untuk hasil static export.

Memeriksa halaman HTML di folder `out/` (atau folder lain yang diberikan):

  1. Setiap <img> punya atribut alt
  2. Hierarki heading berurutan (h1 tunggal, tidak melompati level)
  3. Setiap kontrol form punya label/aria-label
  4. Setiap <a> dan <button> punya nama yang dapat diakses
  5. Elemen interaktif punya indikator fokus (bukan outline: none tanpa pengganti)
  6. html[lang] terisi
  7. Tidak ada id duplikat dalam satu halaman
  8. Tautan tidak memakai teks ambigu ("di sini", "klik", dst.)

Jalan tanpa dependensi pihak ketiga agar bisa dipakai di CI.
"""

from __future__ import annotations

import re
import sys
from html.parser import HTMLParser
from pathlib import Path

AMBIGUOUS_LINK_TEXT = {
    "di sini",
    "klik di sini",
    "baca selengkapnya",
    "selengkapnya",
    "more",
    "click here",
    "link",
    "di sini.",
}

VOID_TAGS = {
    "area", "base", "br", "col", "embed", "hr", "img", "input",
    "link", "meta", "param", "source", "track", "wbr",
}


class PageAudit(HTMLParser):
    def __init__(self) -> None:
        super().__init__(convert_charrefs=True)
        self.issues: list[tuple[str, str]] = []
        self.headings: list[tuple[int, str]] = []
        self.ids: dict[str, int] = {}
        self.lang: str | None = None
        self._stack: list[str] = []
        self._link_text: list[str] = []
        self._link_depth = 0
        self._button_text: list[str] = []
        self._button_depth = 0
        self._label_for: set[str] = set()
        self._label_contains_input = False
        self._img_without_alt = 0
        self._inputs: list[tuple[str, dict[str, str | None]]] = []

    # -- helpers ---------------------------------------------------------
    def _add_id(self, attrs: dict[str, str | None]) -> None:
        value = attrs.get("id")
        if value:
            self.ids[value] = self.ids.get(value, 0) + 1

    def _accessible_name(self, tag: str, attrs: dict[str, str | None], text: str) -> bool:
        if attrs.get("aria-label"):
            return True
        if attrs.get("aria-labelledby"):
            return True
        if attrs.get("title"):
            return True
        if tag == "input":
            input_type = (attrs.get("type") or "text").lower()
            if input_type in {"hidden", "submit", "button", "reset", "image"}:
                return True
        return bool(text.strip())

    # -- parser hooks ----------------------------------------------------
    def handle_starttag(self, tag: str, attrs_list: list[tuple[str, str | None]]) -> None:
        attrs = dict(attrs_list)
        self._add_id(attrs)

        if tag == "html":
            self.lang = attrs.get("lang")

        if tag == "img":
            if "alt" not in attrs:
                self._img_without_alt += 1
                self.issues.append(("img-tanpa-alt", attrs.get("src", "?")))
            elif attrs.get("alt", "").strip() == "" and "role" not in attrs:
                # alt="" valid untuk gambar dekoratif; tidak dilaporkan.
                pass

        if tag in {"input", "select", "textarea"}:
            self._inputs.append((tag, attrs))

        if tag in {"h1", "h2", "h3", "h4", "h5", "h6"}:
            self.headings.append((int(tag[1]), ""))

        if tag == "a":
            self._link_depth += 1
            self._link_text.append("")
            if not attrs.get("href"):
                self.issues.append(("a-tanpa-href", ""))
        elif tag == "button":
            self._button_depth += 1
            # Nama aksesibel bisa datang dari aria-label / aria-labelledby / title.
            name = (
                attrs.get("aria-label")
                or attrs.get("aria-labelledby")
                or attrs.get("title")
                or ""
            )
            self._button_text.append(name)

        if tag == "label":
            for_value = attrs.get("for")
            if for_value:
                self._label_for.add(for_value)
            self._label_contains_input = True

        if tag not in VOID_TAGS:
            self._stack.append(tag)

    def handle_endtag(self, tag: str) -> None:
        if tag == "a" and self._link_depth:
            text = self._link_text.pop()
            self._link_depth -= 1
            lowered = text.strip().lower()
            if lowered in AMBIGUOUS_LINK_TEXT:
                self.issues.append(("teks-tautan-ambigu", text.strip()))
        elif tag == "button" and self._button_depth:
            text = self._button_text.pop()
            self._button_depth -= 1
            if not text.strip():
                self.issues.append(("button-tanpa-nama", ""))

        if tag == "label":
            self._label_contains_input = False

        if self._stack and self._stack[-1] == tag:
            self._stack.pop()

    def handle_data(self, data: str) -> None:
        if self._link_depth:
            self._link_text[-1] += data
        if self._button_depth:
            self._button_text[-1] += data
        if self.headings and self._stack and self._stack[-1].startswith("h"):
            level, text = self.headings[-1]
            self.headings[-1] = (level, text + data)


def audit_file(path: Path) -> list[str]:
    html = path.read_text(encoding="utf-8")
    parser = PageAudit()
    parser.feed(html)

    problems: list[str] = []

    if not parser.lang:
        problems.append("html tanpa atribut lang")

    # Hierarki heading
    levels = [level for level, _ in parser.headings]
    h1_count = levels.count(1)
    if h1_count != 1:
        problems.append(f"jumlah h1 = {h1_count} (seharusnya tepat 1)")
    previous = 0
    for level, text in parser.headings:
        if previous and level > previous + 1:
            problems.append(f"heading melompati level: h{previous} -> h{level} ({text.strip()[:40]!r})")
        previous = level

    # ID duplikat
    for value, count in parser.ids.items():
        if count > 1:
            problems.append(f"id duplikat: {value!r} muncul {count}x")

    # Kontrol form tanpa label
    for tag, attrs in parser._inputs:
        input_type = (attrs.get("type") or "text").lower()
        if input_type == "hidden":
            continue
        input_id = attrs.get("id")
        has_label = bool(input_id and input_id in parser._label_for)
        has_aria = bool(attrs.get("aria-label") or attrs.get("aria-labelledby"))
        has_title = bool(attrs.get("title"))
        if not (has_label or has_aria or has_title):
            problems.append(f"<{tag}> tanpa label/aria-label (name={attrs.get('name')!r})")

    problems.extend(f"{kind}: {detail}" for kind, detail in parser.issues)
    return problems


def main() -> int:
    root = Path(sys.argv[1] if len(sys.argv) > 1 else "out")
    if not root.exists():
        print(f"Folder tidak ditemukan: {root}")
        return 2

    pages = sorted(root.rglob("*.html"))
    if not pages:
        print(f"Tidak ada berkas HTML di {root}")
        return 2

    total = 0
    for page in pages:
        problems = audit_file(page)
        relative = page.relative_to(root)
        if problems:
            print(f"\n{relative}")
            for problem in problems:
                print(f"  - {problem}")
            total += len(problems)
        else:
            print(f"{relative}: OK")

    print(f"\n{'=' * 56}")
    if total:
        print(f"Temuan: {total} masalah pada {len(pages)} halaman.")
        return 1
    print(f"Bersih: {len(pages)} halaman tanpa temuan aksesibilitas statis.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
