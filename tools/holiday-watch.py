#!/usr/bin/env python3
"""Lomavahti: etsii uusia lasten lomaohjelmia, joita lomasivun vinkeissä (HOLIDAY_ORGS) ei vielä ole.

Lähteet:
- WATCH-lista alla: uutissyötteet (rss) ja uutislistat (list), joista katsotaan viimeisten 60 päivän uutiset,
  sekä lomasivut (page),
- kaikki HOLIDAY_ORGS-vinkkien linkkisivut (page), PDF:t pois lukien.

Linkki raportoidaan, kun sen otsikko tai osoite viittaa lomaohjelmaan (esim. "talviloma", "lomatekemistä",
"päiväleiri", tai loma-/joulusana ja lapsi-/perhesana). Sivujen linkeiltä vaaditaan lisäksi kuluva tai seuraava
vuosi, koska sivujen valikot ovat täynnä pysyviä linkkejä. Pois jätetään linkit, jotka ovat jo sivun tiedostoissa (index.html, data/*.js, js/app.js) tai
aiemmissa lomavahti-issueissa (--seen).

Skripti EI muuta sivun tiedostoja. Tulos on Markdown-tarkistuslista GitHub-issueen; tyhjä tiedosto = ei uutta.
Tunnetut aukot: Helsingin seurakuntien sekä Tampereen ja Turun kaupunkien uutislistat latautuvat vain
JavaScriptillä, joten niitä ei voi vahtia (Tampereen ja Turun lomasivut ovat mukana HOLIDAY_ORGS-linkkeinä).

Käyttö:
    python3 tools/holiday-watch.py                         # tulostaa löydökset
    python3 tools/holiday-watch.py --out issue.md --seen aiemmat.txt
"""
import argparse, datetime, email.utils, html, importlib.util, json, os, re, sys, urllib.parse

import site_src  # sivun tiedostojen polut (index.html pilkottu data/*.js- ja js/app.js-tiedostoihin)

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CULTURE = site_src.DATA["culture"]
_spec = importlib.util.spec_from_file_location("season_check", os.path.join(ROOT, "tools", "season-check.py"))
season_check = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(season_check)
season_check.UA = "Mozilla/5.0 (compatible; holiday-watch/1.0)"  # yleinen tunniste: hel.fi vastasi projektinimiselle 403

# (kaupunki, nimi, osoite, tyyppi, linkkipolun ehto listoille)
WATCH = [
    ("helsinki", "Helsingin kaupungin uutiset", "https://www.hel.fi/fi/uutiset/rss", "rss", None),
    ("espoo", "Espoon kaupungin uutiset", "https://www.espoo.fi/fi/uutiset", "list", r"/fi/uutiset/20\d\d/\d\d/"),
    ("espoo", "Espoo: lomatekemistä", "https://www.espoo.fi/fi/lomatekemista", "page", None),
    ("tampere", "Tampereen seurakuntien uutiset", "https://tampereenseurakunnat.fi/feed/", "rss", None),
]
DAYS = 60
STRONG = re.compile(r"(?i)lomatekem|lomapuuh|lomaohjelm|lomaviik|lomaleiri|päiväleiri|leirit|(syys|talvi|hiihto|joulu|pääsiäis|kesä)loma"
                    r"|holiday[- ]activit|day camp|(winter|autumn|christmas|easter|summer) (holiday|break)")
HOLIDAY = re.compile(r"(?i)loma(?!ke)|joulu|pääsiäi|leiri|holiday|christmas|easter|camp")
CHILD = re.compile(r"(?i)lapsi|lapse|lasten|lapsille|perhe|nuor|koululai|junnu|kids|child|famil|youth|young")
NOISE = re.compile(r"(?i)kokous|esityslista|päätöstiedote|ennakkotiedote|lautakun|jaosto|avustu|budjet|rekrytoi|työpaik|meeting|agenda")


def relevant(text):
    if NOISE.search(text):
        return False
    return bool(STRONG.search(text) or (HOLIDAY.search(text) and CHILD.search(text)))


def norm(url):
    u = html.unescape(url).strip()
    parts = urllib.parse.urlsplit(u)
    return urllib.parse.urlunsplit((parts.scheme, parts.netloc.lower().removeprefix("www."), parts.path.rstrip("/"), parts.query, ""))


def org_pages():
    """HOLIDAY_ORGS-vinkkien linkit: [(kaupunki, vinkin nimi, osoite)]."""
    src = site_src.read(CULTURE)
    start = src.index("const HOLIDAY_ORGS = {")
    block = src[start:src.index("\n    };", start)]
    out, city = [], None
    for line in block.split("\n"):
        m = re.match(r"\s{6}(\w+): \[", line)
        if m:
            city = m.group(1)
            continue
        m = re.match(r'\s{8}\["((?:[^"\\]|\\.)*)"', line)
        if m:
            for url in re.findall(r'\["(?:[^"\\]|\\.)*", "(https?://[^"]+)"\]', line):
                if not url.lower().endswith(".pdf"):
                    out.append((city, json.loads('"' + m.group(1) + '"'), url))
    return out


def raw(f, url):
    """Sivu sellaisenaan (HTML/XML) tai (None, virhe)."""
    if not f.allowed(url):
        return None, "robots.txt kieltää haun"
    try:
        return f._raw(url)[1], None
    except Exception as error:
        return None, f"haku epäonnistui ({error})"


def strip(s):
    return re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", " ", html.unescape(s)))).strip()


def rss_items(body, since):
    for item in re.findall(r"(?is)<item\b.*?</item>", body):
        title = strip(re.sub(r"(?s)<!\[CDATA\[(.*?)\]\]>", r"\1", (re.search(r"(?is)<title>(.*?)</title>", item) or [None, ""])[1]))
        link = strip((re.search(r"(?is)<link>(.*?)</link>", item) or [None, ""])[1])
        date = re.search(r"(?is)<pubDate>(.*?)</pubDate>", item)
        try:
            d = email.utils.parsedate_to_datetime(date.group(1).strip()).date() if date else None
        except (TypeError, ValueError):
            d = None
        if link and (d is None or d >= since):
            yield title, link


def page_links(body, base):
    for href, text in re.findall(r'(?is)<a\b[^>]*?href="([^"#]+)"[^>]*>(.*?)</a>', body):
        href = html.unescape(href)
        if href.startswith(("mailto:", "tel:", "javascript:")):
            continue
        yield strip(text), urllib.parse.urljoin(base, href)


def main():
    ap = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    ap.add_argument("--out", help="kirjoita Markdown tiedostoon (tyhjä, jos uutta ei löytynyt)")
    ap.add_argument("--seen", help="tekstitiedosto, jonka osoitteet on jo raportoitu (esim. aiemmat issuet)")
    ap.add_argument("--date", help="tarkistuspäivä YYYY-MM-DD (oletus tänään)")
    args = ap.parse_args()
    today = datetime.date.fromisoformat(args.date) if args.date else datetime.date.today()
    since = today - datetime.timedelta(days=DAYS)
    years = (str(today.year), str(today.year + 1))

    known = site_src.read_all()
    if args.seen and os.path.exists(args.seen):
        known += open(args.seen, encoding="utf-8").read()
    known_urls = {norm(u) for u in re.findall(r'https?://[^\s"\'<>)\]]+', known)}

    sources = [(c, n, u, k, p) for c, n, u, k, p in WATCH]
    watched = {norm(u) for _, _, u, _, _ in WATCH}
    for city, name, url in org_pages():
        if norm(url) not in watched:
            watched.add(norm(url))
            sources.append((city, f"vinkin \"{name}\" sivu", url, "page", None))

    f = season_check.Fetcher()
    found, errors, seen_now = {}, [], set()
    for n, (city, name, url, kind, pathre) in enumerate(sources, 1):
        print(f"  {n}/{len(sources)} {name}", file=sys.stderr)
        body, err = raw(f, url)
        if body is None:
            errors.append(f"- {name}: {err} · [linkki]({url})")
            continue
        if kind == "rss":
            cands = list(rss_items(body, since))
        else:
            cands = list(page_links(body, url))
        for title, link in cands:
            key = norm(link)
            if key in known_urls or key in seen_now or key == norm(url):
                continue
            text = f"{title} {urllib.parse.unquote(link)}"
            if not relevant(text):
                continue
            if kind == "list":
                if not re.search(pathre, link):
                    continue
                m = re.search(r"/(20\d\d)/(\d\d)/", link)
                if m and datetime.date(int(m.group(1)), int(m.group(2)), 28) < since:
                    continue
            if kind == "page" and not any(y in text for y in years):
                continue
            seen_now.add(key)
            title = title if len(title) <= 120 else title[:117].rsplit(" ", 1)[0] + "…"
            found.setdefault(city, []).append(f"- [ ] [{title or link}]({link}) · lähde: [{name}]({url})")

    lines = []
    if found:
        lines += [f"Lomavahti {today.day}.{today.month}.{today.year} löysi uusia mahdollisia lomaohjelmia. Skripti "
                  "`tools/holiday-watch.py` ei muuta sivua: lisää tai päivitä HOLIDAY_ORGS-vinkit käsin tai agentilla "
                  "(ks. README, Päivitysrytmi). Ruksi käsitellyt; turhat voi vain ruksia.", ""]
        for city in sorted(found):
            lines += [f"## {city}", ""] + found[city] + [""]
        if errors:
            lines += ["<details><summary>Lähteet, joita ei saatu haettua</summary>", ""] + errors + ["", "</details>", ""]
    print(f"{sum(map(len, found.values()))} uutta linkkiä, {len(errors)} hakuvirhettä, {len(sources)} lähdettä", file=sys.stderr)
    body = "\n".join(lines)
    if args.out:
        open(args.out, "w", encoding="utf-8").write(body)
    elif body:
        print(body)


if __name__ == "__main__":
    main()
