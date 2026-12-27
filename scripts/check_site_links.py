"""Crawl internal links and assets on the local Padi Capital Group website.

Usage: python scripts/check_site_links.py [BASE_URL]
The crawler follows internal href values, ignores fragments and external URLs,
and fails on any internal destination that does not return HTTP 200.

Selain tautan halaman, aset yang dirujuk juga diperiksa: `img[src]`,
`img[srcset]`, `source[srcset]`, `link[href]`, dan `script[src]`. Ini menangkap
kasus seperti varian gambar yang belum dihasilkan saat build.
"""

from html.parser import HTMLParser
from urllib.error import HTTPError, URLError
from urllib.parse import urldefrag, urljoin, urlsplit
from urllib.request import Request, urlopen
import sys

BASE = (sys.argv[1] if len(sys.argv) > 1 else "http://127.0.0.1:3000").rstrip("/")
START = BASE + "/"
MAX_PAGES = 100


ASSET_TAGS = {
    "img": ("src", "srcset"),
    "source": ("src", "srcset"),
    "link": ("href",),
    "script": ("src",),
}


def split_srcset(value: str) -> list[str]:
    """Urai nilai srcset menjadi daftar URL (buang deskriptor lebar/kepadatan)."""
    urls = []
    for candidate in value.split(","):
        parts = candidate.strip().split()
        if parts:
            urls.append(parts[0])
    return urls


class LinkParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.hrefs = []
        self.assets = []

    def handle_starttag(self, tag, attrs):
        values = dict(attrs)

        if tag == "a":
            href = values.get("href")
            if href:
                self.hrefs.append(href)
            return

        for attribute in ASSET_TAGS.get(tag, ()):
            value = values.get(attribute)
            if not value:
                continue
            if attribute == "srcset":
                self.assets.extend(split_srcset(value))
            else:
                self.assets.append(value)


def is_internal(url):
    parts = urlsplit(url)
    return not parts.scheme or parts.scheme in {"http", "https"}


def normalize(url):
    without_fragment, _ = urldefrag(url)
    return without_fragment


def get(url):
    request = Request(url, headers={"User-Agent": "PadiCapital-LinkCheck/1.0"})
    with urlopen(request, timeout=20) as response:
        content_type = response.headers.get("Content-Type", "")
        body = response.read() if "text/html" in content_type else response.read(1)
        return response.status, content_type, body


queue = [START]
visited = set()
checked = []
broken = []
asset_checked = set()
asset_results = []

while queue and len(visited) < MAX_PAGES:
    url = normalize(queue.pop(0))
    if url in visited:
        continue
    visited.add(url)
    try:
        status, content_type, body = get(url)
    except HTTPError as error:
        broken.append((url, f"HTTP {error.code}"))
        continue
    except (URLError, TimeoutError) as error:
        broken.append((url, str(error)))
        continue

    checked.append((url, status, content_type))
    if status != 200:
        broken.append((url, f"HTTP {status}"))
        continue
    if "text/html" not in content_type:
        continue

    parser = LinkParser()
    parser.feed(body.decode("utf-8", errors="replace"))

    for asset in parser.assets:
        if asset.startswith(("data:", "mailto:", "tel:", "javascript:", "#")):
            continue
        absolute = normalize(urljoin(url, asset))
        if not is_internal(absolute):
            continue
        if urlsplit(absolute).netloc != urlsplit(BASE).netloc:
            continue
        if absolute in asset_checked:
            continue
        asset_checked.add(absolute)
        try:
            status, _content_type, _body = get(absolute)
        except HTTPError as error:
            broken.append((absolute, f"HTTP {error.code}"))
            continue
        except (URLError, TimeoutError) as error:
            broken.append((absolute, str(error)))
            continue
        asset_results.append((absolute, status))
        if status != 200:
            broken.append((absolute, f"HTTP {status}"))

    for href in parser.hrefs:
        if href.startswith(("mailto:", "tel:", "javascript:")):
            continue
        absolute = normalize(urljoin(url, href))
        if not is_internal(absolute):
            continue
        if urlsplit(absolute).netloc != urlsplit(BASE).netloc:
            continue
        if absolute.startswith(BASE + "/_next/"):
            continue
        if absolute not in visited:
            queue.append(absolute)

print(f"Checked {len(checked)} unique internal destinations across {len(visited)} URLs.")
for url, status, content_type in checked:
    print(f"{status} {content_type.split(';')[0]:28} {url}")

print(f"\nChecked {len(asset_results)} referenced assets.")
for url, status in asset_results:
    print(f"{status} asset  {url}")

if broken:
    print("\nBroken links:")
    for url, reason in broken:
        print(f"{reason}: {url}")
    raise SystemExit(1)

print("\nAll internal links returned HTTP 200.")
