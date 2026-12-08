#!/usr/bin/env python3
"""Kirjoittaa data/config.js:n SITE_URL-vakion index.html:n jakotageihin (og:url ja og:image).

Jakopalvelut (WhatsApp, Facebook, Slack, Teams) eivät aja JavaScriptiä, joten osoitteiden on oltava
HTML:ssä valmiina. Täytä ensin data/config.js:n vakio, esim.

    const SITE_URL = "https://esimerkki.fi/lapset/";

ja aja sitten projektikansiossa:

    python3 tools/set-site-url.py

Jos SITE_URL on tyhjä, og:url tyhjennetään ja og:image palautetaan suhteelliseksi (icons/og-image.png).
Skripti tarvitsee vain Python 3:n.
"""
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
HTML = ROOT / "index.html"
CONFIG = ROOT / "data" / "config.js"


def main():
    text = HTML.read_text(encoding="utf-8")
    m = re.search(r'^\s*const SITE_URL = "([^"]*)";', CONFIG.read_text(encoding="utf-8"), re.M)
    if not m:
        sys.exit("SITE_URL-vakiota ei löytynyt data/config.js:stä.")
    site = m.group(1).strip()
    if site and not re.match(r"^https?://", site):
        sys.exit(f"SITE_URL:n pitää alkaa https:// tai http:// (nyt: {site!r}).")
    if site and not site.endswith("/"):
        sys.exit(f"SITE_URL:n pitää päättyä kauttaviivaan (nyt: {site!r}).")
    image = f"{site}icons/og-image.png" if site else "icons/og-image.png"
    new, n1 = re.subn(r'<meta property="og:url" content="[^"]*">', f'<meta property="og:url" content="{site}">', text)
    new, n2 = re.subn(r'<meta property="og:image" content="[^"]*">', f'<meta property="og:image" content="{image}">', new)
    if n1 != 1 or n2 != 1:
        sys.exit(f"og:url- tai og:image-tagia ei löytynyt yksiselitteisesti (og:url {n1}, og:image {n2}).")
    if new == text:
        print("Ei muutoksia: tagit ovat jo ajan tasalla.")
        return
    HTML.write_text(new, encoding="utf-8")
    print(f"og:url = {site or '(tyhjä)'}\nog:image = {image}")


if __name__ == "__main__":
    main()
