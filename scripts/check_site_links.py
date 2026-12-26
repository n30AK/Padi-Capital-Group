"""Crawl internal links on the local Padi Capital Group website.

Usage: python scripts/check_site_links.py [BASE_URL]
The crawler follows internal href values, ignores fragments and external URLs,
and fails on any internal destination that does not return HTTP 200.
"""

from html.parser import HTMLParser
from urllib.error import HTTPError, URLError
from urllib.parse import urldefrag, urljoin, urlsplit
from urllib.request import Request, urlopen
import sys

BASE = (sys.argv[1] if len(sys.argv) > 1 else "http://127.0.0.1:3000").rstrip("/")
START = BASE + "/"
MAX_PAGES = 100


class LinkParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.hrefs = []

    def handle_starttag(self, tag, attrs):
        if tag != "a":
            return
        values = dict(attrs)
        href = values.get("href")
        if href:
            self.hrefs.append(href)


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

if broken:
    print("\nBroken links:")
    for url, reason in broken:
        print(f"{reason}: {url}")
    raise SystemExit(1)

print("\nAll internal links returned HTTP 200.")
