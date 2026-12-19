#!/usr/bin/env python3
"""Kausivahti: viikoittainen kevyt tarkistus kohteille, joilla on juuri nyt jotain tarkistettavaa.

Kausitarkistus (season-check.py) käy neljästi vuodessa läpi kaikki kohteet 10 viikon ikkunalla. Kausivahti katsoo
maanantaisin vain nämä:
1. Aikataululliset tapahtumat (sched: Ursan tähtinäytökset): kauden aikana ja kaksi viikkoa ennen sitä haetaan kohteen
   sivu ja etsitään poikkeukset (ei näytöstä, peruttu, tauko, joulu), tulevat päivämäärät, jotka eivät ole aikataulussa
   (dates-lista tai viikonpäivät), ja hinnat, jotka eivät vastaa fee-kenttää. Menneet dates-listat ilmoitetaan aina.
2. Kausirajat kahden viikon sisällä: kausi alkaa tai päättyy, sulku alkaa tai päättyy. Kohteen sivulta etsitään
   tulevan kauden merkki samoin kuin kausitarkistuksessa. Huomiot (notes.until), jotka vanhenevat itsestään, eivät
   vaadi toimia eikä niitä raportoida; jo vanhentuneet huomiot listataan yhdellä rivillä poistettaviksi.
3. Kauden alussa (elokuun 10.–31. ja tammikuun 1.–21.): leikkipuistojen viikko-ohjelmalinkit (weekly) vastaavat ja
   mainitsevat kuluvan kauden. Toukokuussa: kesälounaan (LUNCH) päivät ovat kuluvalta vuodelta.
4. Tammikuun ensimmäisellä viikolla: hinnat, joiden tarkistuspäivä (fee.checked, "tarkistettu p.k.vvvv") on edelliseltä
   vuodelta tai vanhempi, sekä kohteet, joiden checked-päivä on yli vuoden vanha.

Sivuhaut noudattavat robots.txt:tä, yksi pyyntö sekunnissa (season-check.py:n Fetcher). Skripti EI muuta kohteita.
Tulos on Markdown-tarkistuslista GitHub-issueen; tyhjä tiedosto = ei uutta. --seen: aiempien issueiden teksti, jonka
rivit jätetään raportoimatta uudelleen.

Käyttö:
    python3 tools/season-watch.py                       # tulostaa löydökset
    python3 tools/season-watch.py --out issue.md --seen aiemmat.txt
    python3 tools/season-watch.py --date 2027-01-04 --no-fetch
"""
import argparse, datetime, importlib.util, json, os, re, sys

import site_src

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
_spec = importlib.util.spec_from_file_location("season_check", os.path.join(ROOT, "tools", "season-check.py"))
season_check = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(season_check)
season_check.UA = "Mozilla/5.0 (compatible; season-watch/1.0)"  # yleinen tunniste ilman projektin tietoja

SOON = 14  # päivää: kausiraja tai huomio tämän sisällä
AHEAD = 60  # päivää: sivulta poimittavat tulevat päivämäärät
EXCEPTION = re.compile(r"(?i)ei näytöstä|ei näytöksiä|peruttu|peruutettu|tauolla|joulutauko|kesätauko|talvitauko|suljettu|poikkeuksellisesti (ei|suljettu)|joulun aikaan|inställd|cancelled")


def js_str(block, key):
    m = re.search(r'\b' + key + r': "((?:[^"\\]|\\.)*)"', block)
    return json.loads('"' + m.group(1) + '"') if m else None


def read_blocks():
    """ITEMS-kohteet lohkoina: alkaa rivillä '{ id: "...", ', jatkuu kahdeksalla välilyönnillä sisennetyillä riveillä."""
    out, cur = [], None
    for line in site_src.read(site_src.DATA["items"]).split("\n"):
        m = re.match(r'\s*\{ id: "([^"]+)", ', line)
        if m:
            if cur:
                out.append(cur)
            cur = {"id": m.group(1), "block": line}
        elif cur is not None:
            if re.match(r'\s*\];', line) or not line.startswith("        "):
                out.append(cur); cur = None
            else:
                cur["block"] += "\n" + line
    if cur:
        out.append(cur)
    return out


def parse_sched(block):
    m = re.search(r'\bsched: \{', block)
    if not m:
        return None
    seg = block[m.end():m.end() + 400]
    lst = lambda key: re.search(r'\b' + key + r': \[([^\]]*)\]', seg)
    days = lst("days")
    seasons = re.findall(r'\["(\d\d-\d\d)", "(\d\d-\d\d)"\]', seg)
    dates = lst("dates")
    skip = lst("skip")
    return {
        "days": [int(x) for x in re.findall(r"\d+", days.group(1))] if days else None,
        "seasons": seasons, "dates": re.findall(r'"(\d{4}-\d{2}-\d{2})"', dates.group(1)) if dates else None,
        "skip": re.findall(r'"(\d\d-\d\d)"', skip.group(1)) if skip else [],
    }


def fmt(d):
    return f"{d.day}.{d.month}.{d.year}"


def in_season(sched, day):
    """Onko päivä jonkin kauden (KK-PP–KK-PP) sisällä ±SOON päivää."""
    if not sched["seasons"]:
        return False
    for a, b in sched["seasons"]:
        for year in (day.year - 1, day.year, day.year + 1):
            try:
                start = datetime.date(year, int(a[:2]), int(a[3:]))
            except ValueError:
                continue
            end = datetime.date(year + (1 if b < a else 0), int(b[:2]), int(b[3:]))
            if start - datetime.timedelta(days=SOON) <= day <= end + datetime.timedelta(days=SOON):
                return True
    return False


def page_dates(text, today, ahead=AHEAD):
    """Sivun päivämäärät (p.k. tai p.k.vvvv) seuraavien ahead päivän ajalta: [(date, pätkä)]."""
    out = []
    for m in re.finditer(r"(?<!\d)(\d{1,2})\.(\d{1,2})\.(?:\s?(20\d\d))?(?!\d)", text):
        day, mon, year = int(m.group(1)), int(m.group(2)), m.group(3)
        if not (1 <= day <= 31 and 1 <= mon <= 12):
            continue
        try:
            d = datetime.date(int(year) if year else today.year + (mon < today.month), mon, day)
        except ValueError:
            continue
        if today <= d <= today + datetime.timedelta(days=ahead):
            out.append((d, season_check.snippet(text, m, 120)))
    return out


def page_prices(text):
    return sorted({float(x.replace(",", ".")) for x in re.findall(r"(\d{1,3}(?:[,.]\d{1,2})?)\s?(?:€|euroa|e\b)", text)})


def check_sched(items, today, fetch, f):
    out = []
    for it in items:
        s = parse_sched(it["block"])
        if not s:
            continue
        name, web = js_str(it["block"], "name") or it["id"], js_str(it["block"], "web")
        lines = []
        if s["dates"]:
            future = [d for d in s["dates"] if datetime.date.fromisoformat(d) >= today]
            if not future:
                lines.append(f"aikataulun kaikki päivät ({', '.join(fmt(datetime.date.fromisoformat(d)) for d in s['dates'])}) ovat menneet: lisää uudet näytökset tai poista kohde kaudeksi")
            elif datetime.date.fromisoformat(future[-1]) > today + datetime.timedelta(days=AHEAD):
                continue  # seuraava päivä on kaukana: ei haeta sivua joka viikko
        elif not in_season(s, today):
            continue
        if fetch and web:
            text, err = f.text(web)
            if err:
                lines.append(f"sivua ei voitu tarkistaa: {err}")
            else:
                m = EXCEPTION.search(text)
                if m:
                    lines.append(f"poikkeussana sivulla: \"{season_check.snippet(text, m, 160)}\"")
                known = set(s["dates"] or [])
                for d, snip in page_dates(text, today):
                    key = d.isoformat()
                    if s["dates"] is not None:
                        if key not in known:
                            lines.append(f"sivulla päivä {fmt(d)}, jota ei ole aikataulussa: \"{snip}\"")
                    elif s["days"] is not None and (d.weekday() + 1) % 7 not in s["days"] and d.strftime("%m-%d") not in s["skip"]:
                        lines.append(f"sivulla päivä {fmt(d)} ({['ma', 'ti', 'ke', 'to', 'pe', 'la', 'su'][d.weekday()]}), joka ei ole aikataulun viikonpäivä: \"{snip}\"")
                fee = re.search(r"\bfee: \{[^}]*\ba: (\d+(?:\.\d+)?)", it["block"])
                if fee:
                    prices = page_prices(text)
                    if prices and float(fee.group(1)) not in prices:
                        lines.append(f"aikuisen hinta {fee.group(1)} € ei näy sivun hinnoissa ({', '.join(str(p).rstrip('0').rstrip('.') for p in prices[:8])} €)")
        if lines:
            out.append((it["id"], name, web, sorted(set(lines))))
    return out


def check_boundaries(today, fetch, f, item_ids):
    out, stale = [], []
    limit = today + datetime.timedelta(days=SOON)
    for item in season_check.read_items():
        found = season_check.findings(item, today, limit)
        if any(desc.startswith("huomio vanheni") for desc, _ in found):
            stale.append(item["id"])
        # Vanhenevat huomiot poistuvat itsestään. Jo alkanut sulku (closedFrom mennyt) on tila, ei toimenpide.
        found = [(desc, ms) for desc, ms in found if not desc.startswith("huomio ") and not (desc.startswith("sulku alkaa") and "(mennyt)" in desc)]
        if item["id"] not in item_ids:
            continue  # season-check lukee myös ideat (IDEAS); niiden kaudet eivät ole kohteiden tarkistettavia
        if not found:
            continue
        lines = [desc for desc, _ in found]
        months = sorted({m for _, ms in found for m in ms})
        if fetch and item["web"]:
            text, err = f.text(item["web"])
            if err:
                lines.append(f"sivua ei voitu tarkistaa: {err}")
            else:
                sig = season_check.page_signals(text, today, months)
                lines.append(f"sivulta: {sig[0]}: \"{sig[1]}\"" if sig else "sivulta ei löytynyt tulevan kauden tietoa")
        out.append((item["id"], item["name"], item["web"], lines))
    if stale:
        out.append(("notes", "Vanhentuneet huomiot", None, [f"voi poistaa datasta ({len(stale)}): {', '.join(stale)}"]))
    return out


def check_term(items, today, fetch, f):
    """Kauden alussa leikkipuistojen viikko-ohjelmat, toukokuussa kesälounas."""
    out = []
    term = "syksy" if today.month == 8 and today.day >= 10 else "kevät" if today.month == 1 and today.day <= 21 else None
    if term:
        year = today.year
        for it in items:
            weekly = js_str(it["block"], "weekly")
            if not weekly or not fetch:
                continue
            text, err = f.text(weekly)
            name = js_str(it["block"], "name") or it["id"]
            if err:
                out.append((it["id"], name, weekly, [f"viikko-ohjelman sivu ei vastaa: {err}"]))
            elif not re.search(rf"(?i){term}\w*\s?{year}|{year}", text):
                out.append((it["id"], name, weekly, [f"viikko-ohjelman sivu ei mainitse kautta {term} {year}: tarkista, onko ohjelma päivitetty"]))
    if today.month == 5:
        src = site_src.read(site_src.DATA["items"])
        for city, frm in re.findall(r'\n      (\w+): \{ from: "(\d{4})-', src[src.index("const LUNCH = {"):]):
            if int(frm) < today.year:
                out.append(("LUNCH", f"Kesälounas ({city})", None, [f"LUNCH.{city}.from on vuodelta {frm}: päivitä kesän {today.year} päivät, kun kaupunki julkaisee ne"]))
    return out


def check_prices(items, today):
    if not (today.month == 1 and today.day <= 7):
        return []
    out = []
    for it in items:
        b = it["block"]
        name = js_str(b, "name") or it["id"]
        lines = []
        m = re.search(r'\bfee: \{[^}]*checked: "[^"]*tarkistettu (\d{1,2})\.(\d{1,2})\.(\d{4})', b)
        if m and int(m.group(3)) < today.year:
            lines.append(f"hinta tarkistettu {m.group(1)}.{m.group(2)}.{m.group(3)}: tarkista vuoden {today.year} hinnasto")
        c = js_str(b, "checked")
        if c and re.match(r"\d{4}-\d{2}-\d{2}$", c) and datetime.date.fromisoformat(c) < today - datetime.timedelta(days=365):
            lines.append(f"kohdetiedot tarkistettu {c}: yli vuosi sitten")
        if lines:
            out.append((it["id"], name, js_str(b, "web"), lines))
    return out


def main():
    ap = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    ap.add_argument("--out", help="Markdown-tiedosto issueta varten (ei synny, jos ei löydöksiä)")
    ap.add_argument("--seen", help="aiempien issueiden teksti: jo raportoidut rivit ohitetaan")
    ap.add_argument("--date", help="tarkistuspäivä YYYY-MM-DD (testaus)")
    ap.add_argument("--no-fetch", action="store_true", help="ei sivuhakuja")
    args = ap.parse_args()
    today = datetime.date.fromisoformat(args.date) if args.date else datetime.date.today()
    seen = open(args.seen, encoding="utf-8").read() if args.seen and os.path.exists(args.seen) else ""
    fetch, f = not args.no_fetch, season_check.Fetcher()
    items = read_blocks()
    sections = [
        ("Aikataululliset tapahtumat (Ursa)", check_sched(items, today, fetch, f)),
        (f"Kausirajat {SOON} päivän sisällä", check_boundaries(today, fetch, f, {it["id"] for it in items})),
        ("Kauden alku: viikko-ohjelmat ja kesälounas", check_term(items, today, fetch, f)),
        ("Vuoden alku: hinnat ja vanhat tarkistukset", check_prices(items, today)),
    ]
    L, n = [f"Kausivahti {fmt(today)}", ""], 0
    for title, rows in sections:
        rows = [(i, name, web, [l for l in lines if l not in seen]) for i, name, web, lines in rows]
        rows = [r for r in rows if r[3]]
        if not rows:
            continue
        L.append(f"## {title}"); L.append("")
        for i, name, web, lines in rows:
            L.append(f"- [ ] **{name}** (`{i}`)" + (f" · [sivu]({web})" if web else ""))
            L += [f"  - {l}" for l in lines]; n += len(lines)
        L.append("")
    if not n:
        print(f"Kausivahti {fmt(today)}: ei uutta.")
        return
    L.append("Korjaukset käsin tai agentilla: data/items.js (sched, season, opens, closedUntil, notes, fee) ja LUNCH. Skripti ei muuta kohteita.")
    md = "\n".join(L) + "\n"
    print(md)
    if args.out:
        with open(args.out, "w", encoding="utf-8") as fh:
            fh.write(md)


if __name__ == "__main__":
    main()
