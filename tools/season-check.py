#!/usr/bin/env python3
"""Kausitarkistus: kohteet, joiden kausi alkaa tai päättyy pian, ja vanhenevat huomiot.

Lukee data/items.js:n kohteet ja listaa ne, joiden
- kausi (season: [alkukuukausi, loppukuukausi], opens: "KK-PP") alkaa tai päättyy seuraavien 10 viikon aikana,
- sulku päättyy (closedUntil) tai alkaa (closedFrom) 10 viikon sisällä tai on jo mennyt,
- open-teksti mainitsee kuukauden tai vuodenajan, joka alkaa 10 viikon sisällä,
- notes-huomion until on mennyt tai menee 10 viikon sisällä,
- REMINDERS-muistion päivä on mennyt tai osuu 10 viikon sisään.

Jokaisen kohteen web-sivu haetaan (robots.txt:tä noudattaen, enintään yksi pyyntö sekunnissa) ja siitä etsitään
tulevan kauden merkkejä: tuleva vuosi, päivämäärät tulevilta kausikuukausilta tai sanat kuten "avautuu" ja
"kausi alkaa". Löydetty tekstinpätkä näytetään (enintään 200 merkkiä). Skripti EI muuta kohteita.

Huhtikuussa (tai valinnalla --holidays) tarkistetaan lisäksi HOLIDAYS-lähteistä, onko seuraavan lukuvuoden
loma-ajat julkaistu.

Tulos on Markdown-tarkistuslista GitHub-issueen. Vain Pythonin vakiokirjasto.

Käyttö:
    python3 tools/season-check.py                       # tulostaa listan
    python3 tools/season-check.py --out issue.md --title-out title.txt
    python3 tools/season-check.py --date 2027-04-01      # muu tarkistuspäivä (testaus); huhtikuu → myös loma-ajat
    python3 tools/season-check.py --no-fetch            # vain lista, ei sivuhakuja
"""
import argparse, datetime, html, json, os, re, sys, time, urllib.parse, urllib.request, urllib.robotparser

import site_src  # sivun tiedostojen polut (index.html pilkottu data/*.js- ja js/app.js-tiedostoihin)

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CULTURE_JS = site_src.DATA["culture"]  # HOLIDAYS ja HOLIDAY_ORGS
UA = "MitaTehtaisiin-kausitarkistus/1.0 (lasten tekemisen prototyyppi; kerran kuussa ajettava tarkistus)"
WEEKS = 10
FI_MONTHS = ["tammikuu", "helmikuu", "maaliskuu", "huhtikuu", "toukokuu", "kesäkuu", "heinäkuu", "elokuu", "syyskuu", "lokakuu", "marraskuu", "joulukuu"]
FI_MONTH_STEMS = ["tammi", "helmi", "maalis", "huhti", "touko", "kesä", "heinä", "elo", "syys", "loka", "marras", "joulu"]
SEASON_WORDS = {"keväällä": [3, 4, 5], "kesällä": [6, 7, 8], "syksyllä": [9, 10, 11], "talvella": [12, 1, 2]}
# Muistiot: tarkistettava asia, joka ei näy kohteen kaudesta tai huomioista. Näkyy issuessa, kun päivä on
# tarkistusjaksolla tai jo mennyt. Poista rivi, kun asia on tarkistettu.
REMINDERS = [
    ("2027-05-01", "Leikkipuistojen kesäruokailu (Helsinki ja Espoo)",
     "Tarkista leikkipuistoruokailun päivämäärät (Helsinki) ja Espoon puistolounaan puistot ja ajankohta. Päivitä notes.until ja "
     "lunch-kentät: data/items.js:n LUNCH-taulukon from/until, ohjattujen puistojen lunch sekä lunchFrom/lunchUntil puistoille, jotka "
     "ovat kesällä auki vain osan aikaa (Helsingin kesäaukiolot). Kesä 2026: Helsinki 1.6.–7.8. klo 12, Espoo 1.–31.7. klo 11.30.",
     "https://www.hel.fi/fi/uutiset/kahluualtaita-ja-kavereita-leikkipuistoissa-nautitaan-kesasta"),
    ("2027-08-01", "Lasten liikennekaupunki (Laakso, `h-lk1`)",
     "Sivun mukaan \"Lasten liikennekaupunki pois käytöstä lukuvuosina 2025–2027\" (leipätekstissä \"suljettu lukuvuoden 2026-2027\"), ja toiminnan on tarkoitus jatkua Laaksossa vuoden 2028 aikana. Tarkista tilanne ja päivitä kohde.",
     "https://nuorten.hel.fi/nuorisotalot/lasten-liikennekaupunki/"),
    ("2027-04-01", "Lasten liikennekaupunki Rastilassa (Vuosaari)",
     "Rastilan leirintäalue, kulku Karavaanikujan päästä. Väliaikainen liikennekaupunki Laakson (`h-lk1`) tilalle; avautumisen "
     "piti olla viimeistään syksyllä 2026. Tarkista, onko auki, osoite, aukiolot ja onko vapaa käyttö omilla pyörillä. Lisää "
     "kohteeksi, jos auki.",
     "https://www.hel.fi/fi/uutiset/uusi-lasten-liikennekaupunki-vuosaareen-2026"),
    ("2027-04-01", "Suomen kansallismuseo, Mannerheimintie 34, Helsinki",
     "Avautuu huhtikuussa 2027 peruskorjauksen ja uudisosan jälkeen. Tarkista avautumispäivä, aukiolot, hinta (aiemmin alle "
     "18-vuotiaat ilmaiseksi) ja onko museossa lasten tila Vintin tapaan tai perhepajoja. Lisää kohteeksi Museot ja tiede "
     "-kategoriaan, best 4–12.",
     "https://www.sttinfo.fi/tiedote/72119040/"),
    ("2027-01-15", "HALO, Hosantie 2, Vantaa",
     "Nuorten katukulttuurikeskus, avautuminen marras–joulukuu 2026. Tarkista avoimet vuorot, ikärajat ja hinta. Jos skuuttaus- "
     "tai koripallovuoroja on avoinna alle 13-vuotiaille, lisää kohteeksi (sport/try).",
     "https://www.vantaa.fi/en/service-group/youth-services"),
    ("2027-02-01", "Malmin jäähallin sisäskeittipuisto, Helsinki",
     "Avautuu vaiheittain tammikuussa 2027, avoimet vuorot kaikille, toiminta kevääseen 2028. Tarkista osoite, aukiolot ja hinta "
     "nuorten.hel.fi-sivulta ja lisää kohteeksi Luupin (`h-n3`) tapaan.",
     "https://www.hel.fi/en/news/new-indoor-skatepark-and-recreation-hall-in-malmi"),
    ("2027-02-01", "Gräsa taitojen talo, Luomanportti 6, Espoo (palvelukartta 20037)",
     "Tarkista, onko perheille tai alle 12-vuotiaille avoimia kädentaitopajoja.",
     "https://palvelukartta.hel.fi/fi/unit/20037"),
    ("2027-02-01", "Laskiainen ja talviloma (CULTURE `shrove`, past)",
     "Tarkista laskiaisen ja talviloman tapahtumat (Winter Bash, Backas, nuorten.hel.fi/talviloma) ja päivitä shrove-teksti.",
     "https://liikunta.hel.fi/en/pages/target-groups/children-and-families/helsinki-winter-bash"),
    ("2027-03-01", "Pääsiäinen (CULTURE `easter`, past ja hours)",
     "Tarkista Seurasaaren pääsiäiskokon ja Fallkullan pääsiäisaukiolon tiedot sekä Via Crucis, Teurastamon markkinat ja "
     "museoiden ja kirjastojen pyhäaukiolot. Pääsiäinen 2027 on 28.3., palmusunnuntai 21.3.",
     "https://www.hel.fi/fi/uutiset/helsingin-parhaat-paasiaisvinkit-iloista-tekemista-koko-perheelle"),
    ("2027-06-01", "Juhannustapahtumat (CULTURE `midsummer`, past)",
     "Tarkista juhannustapahtumien päivät ja kellonajat: leikkipuistot, Mustasaari, Pyhän Laurin kirkkopuisto, Kivenlahti, "
     "Pentala, Villa Salmela, Marjaniemi, Seurasaaren juhannusvalkeat (25.6.2027) ja Kaivopuisto. Päivitä lista, jos jokin on "
     "muuttunut tai jäänyt pois.",
     "https://www.juhannusvalkeat.fi/"),
]
MONTH_NAMES = ["tammikuu", "helmikuu", "maaliskuu", "huhtikuu", "toukokuu", "kesäkuu", "heinäkuu", "elokuu", "syyskuu", "lokakuu", "marraskuu", "joulukuu"]


# --- Kohteet (data/items.js; myös ideat, joilla on season) -------------------------------------------------------------------
def js_str(block, key):
    m = re.search(r'\b' + key + r': "((?:[^"\\]|\\.)*)"', block)
    return json.loads('"' + m.group(1) + '"') if m else None


def read_items():
    """Kohteet alkavat rivillä '{ id: "..."' ja jatkuvat seuraavan kohteen tai listan loppuun asti (myös monirivinen)."""
    # Kaikki tiedostot kuten ennen pilkkomista: mukaan tulevat myös ideat, joilla on season-kenttä (IDEAS, data/ideas.js).
    lines = site_src.read_all().split("\n")
    items, cur = [], None
    for line in lines:
        m = re.match(r'\s*\{ id: "([^"]+)", ', line)
        if m:
            if cur:
                items.append(cur)
            cur = {"id": m.group(1), "block": line}
        elif cur is not None:
            if re.match(r'\s*\];', line) or not line.startswith("        "):
                items.append(cur)
                cur = None
            else:
                cur["block"] += "\n" + line
    if cur:
        items.append(cur)
    out = []
    for it in items:
        b = it["block"]
        season = re.search(r'\bseason: \[(\d+), (\d+)\]', b)
        opentext = re.search(r'\bopen: \{[^}]*?text: "((?:[^"\\]|\\.)*)"', b)
        notes = [{"text": json.loads('"' + t + '"'), "until": u} for t, u in re.findall(r'\{ text: "((?:[^"\\]|\\.)*)", until: "(\d{4}-\d{2}-\d{2})" \}', b)]
        out.append({
            "id": it["id"], "name": js_str(b, "name") or it["id"], "web": js_str(b, "web"),
            "season": [int(season.group(1)), int(season.group(2))] if season else None,
            "opens": js_str(b, "opens"), "closedUntil": js_str(b, "closedUntil"), "closedFrom": js_str(b, "closedFrom"),
            "open": json.loads('"' + opentext.group(1) + '"') if opentext else None, "notes": notes,
        })
    return out


def read_holiday_orgs():
    """Lomasivun vinkit (HOLIDAY_ORGS): rivit ["Otsikko", "kuvaus", ["linkki", "url"], { notes: [...], until: "..." }]."""
    src = site_src.read(CULTURE_JS)
    start = src.index("const HOLIDAY_ORGS = {")
    block = src[start:src.index("\n    };", start)]
    out, city = [], None
    for line in block.split("\n"):
        m = re.match(r"\s{6}(\w+): \[", line)
        if m:
            city = m.group(1)
            continue
        m = re.match(r'\s{8}\["((?:[^"\\]|\\.)*)", "(?:[^"\\]|\\.)*", \["(?:[^"\\]|\\.)*", "([^"]+)"\]', line)
        if not m:
            continue
        notes = [{"text": json.loads('"' + t + '"'), "until": u} for t, u in re.findall(r'\{ text: "((?:[^"\\]|\\.)*)", until: "(\d{4}-\d{2}-\d{2})" \}', line)]
        whole = re.search(r'\{ (?:[^{}]*, )?until: "(\d{4}-\d{2}-\d{2})"[^{}]*\}\]\s*,?\s*$', line)
        if whole:
            notes.append({"text": "koko vinkki piilotetaan tämän jälkeen", "until": whole.group(1)})
        name = json.loads('"' + m.group(1) + '"')
        out.append({"id": f"lomavinkki/{city}", "name": f"{name} (lomasivu, {city})", "web": m.group(2), "season": None,
                    "opens": None, "closedUntil": None, "closedFrom": None, "open": None, "notes": notes})
    return out


# --- Ajankohdat --------------------------------------------------------------------------------
def next_date(today, month, day=1):
    """Seuraava (tai tämänpäiväinen) päivämäärä month/day."""
    d = datetime.date(today.year, month, day)
    return d if d >= today else datetime.date(today.year + 1, month, day)


def month_end(year, month):
    return (datetime.date(year + (month == 12), month % 12 + 1, 1) - datetime.timedelta(days=1))


def fmt(d):
    return f"{d.day}.{d.month}.{d.year}"


def findings(item, today, limit):
    """Syyt, miksi kohde on listalla: [(kuvaus, tulevan kauden kuukaudet)]."""
    out = []
    if item["season"]:
        a, b = item["season"]
        if item["opens"]:
            mm, dd = map(int, item["opens"].split("-"))
            start = next_date(today, mm, dd)
        else:
            start = next_date(today, a)
        end_month = month_end(today.year, b)
        end = end_month if end_month >= today else month_end(today.year + 1, b)
        months = list(range(a, b + 1)) if a <= b else list(range(a, 13)) + list(range(1, b + 1))
        if start <= limit:
            out.append((f"kausi alkaa {fmt(start)} (season {a}–{b}{', opens ' + item['opens'] if item['opens'] else ''})", months))
        if end <= limit:
            out.append((f"kausi päättyy {fmt(end)} (season {a}–{b})", months))
    for key, label in (("closedUntil", "sulku päättyy"), ("closedFrom", "sulku alkaa")):
        if item[key]:
            d = datetime.date.fromisoformat(item[key][:10])
            if d <= limit:
                out.append((f"{label} {fmt(d)}{' (mennyt)' if d < today else ''} ({key})", [d.month]))
    if item["open"]:
        text = item["open"].lower()
        months = [i + 1 for i, stem in enumerate(FI_MONTH_STEMS) if re.search(rf"(?<![a-zåäö]){stem}(kuu|kuussa|kuun)", text)]
        for word, ms in SEASON_WORDS.items():
            if word in text:
                months += ms
        soon = [m for m in months if next_date(today, m) <= limit]
        if soon:
            out.append((f"open-teksti: \"{item['open']}\"", months))
    for n in item["notes"]:
        d = datetime.date.fromisoformat(n["until"])
        if d <= limit:
            out.append((f"huomio {'vanheni' if d < today else 'vanhenee'} {fmt(d)}: \"{n['text']}\"", [d.month, d.month % 12 + 1]))
    return out


# --- Sivujen haku ------------------------------------------------------------------------------
class Fetcher:
    """Yksi pyyntö sekunnissa kaikkiin sivustoihin yhteensä; robots.txt luetaan kerran per sivusto."""

    def __init__(self):
        self.last = 0.0
        self.robots = {}

    def _wait(self):
        delay = 1.0 - (time.time() - self.last)
        if delay > 0:
            time.sleep(delay)
        self.last = time.time()

    def _raw(self, url):
        self._wait()
        req = urllib.request.Request(url, headers={"User-Agent": UA, "Accept-Language": "fi,en;q=0.5"})
        with urllib.request.urlopen(req, timeout=25) as r:
            ctype = r.headers.get("Content-Type", "")
            data = r.read(2_000_000)
            charset = re.search(r"charset=([\w-]+)", ctype)
            return ctype, data.decode(charset.group(1) if charset else "utf-8", errors="replace")

    def allowed(self, url):
        parts = urllib.parse.urlsplit(url)
        base = f"{parts.scheme}://{parts.netloc}"
        if base not in self.robots:
            rp = urllib.robotparser.RobotFileParser()
            try:
                _, text = self._raw(base + "/robots.txt")
                rp.parse(text.splitlines())
            except urllib.error.HTTPError as error:
                rp.parse([] if error.code in (404, 410) else ["User-agent: *", "Disallow: /"])  # 401/403 → ei lupaa
            except Exception:
                rp.parse([])  # robots.txt ei vastaa: ei rajoituksia
            self.robots[base] = rp
        return self.robots[base].can_fetch(UA, url)

    def text(self, url):
        if not self.allowed(url):
            return None, "robots.txt kieltää haun"
        try:
            ctype, body = self._raw(url)
        except Exception as error:
            return None, f"haku epäonnistui ({error})"
        if "pdf" in ctype:
            return None, "PDF-tiedosto, tarkista käsin"
        body = re.sub(r"(?is)<(script|style|noscript)\b.*?</\1>", " ", body)
        return html.unescape(re.sub(r"\s+", " ", re.sub(r"<[^>]+>", " ", body))).strip(), None


def snippet(text, m, width=200):
    a = max(0, m.start() - 80)
    s = text[a:a + width].strip()
    return ("…" if a > 0 else "") + s + ("…" if a + width < len(text) else "")


def page_signals(text, today, months):
    """Tulevan kauden merkki sivulta: (kuvaus, pätkä) tai None. Tarkimmat ensin: päivämäärä kausikuukaudelta,
    tuleva vuosi, sitten avainsanat."""
    nxt = today.year + 1
    for m in re.finditer(r"\b(\d{1,2})\.\s?(\d{1,2})\.(\s?(20\d\d))?", text):
        day, mon, year = int(m.group(1)), int(m.group(2)), m.group(4)
        if not (1 <= day <= 31 and 1 <= mon <= 12 and mon in months):
            continue
        try:  # vuodeton päivä: tämän vuoden, jos kuukausi ei ole vielä mennyt, muuten ensi vuoden
            d = datetime.date(int(year) if year else today.year + (mon < today.month), mon, day)
        except ValueError:
            continue
        if today <= d <= today + datetime.timedelta(days=400):
            return "päivämäärä tulevalta kaudelta", snippet(text, m)
    m = re.search(rf"\b{nxt}\b", text)
    if m:
        return f"vuosi {nxt}", snippet(text, m)
    m = re.search(r"(?i)avautuu(?! uu(teen|dessa) (välilehte|ikkuna))|aukeaa|kausi alkaa|kauden avaus|season opens|opens on|avoinna (jälleen|taas)", text)
    if m:
        return "avainsana", snippet(text, m)
    return None


# --- Loma-ajat (huhtikuu) ----------------------------------------------------------------------
def holiday_sources():
    src = site_src.read(CULTURE_JS)
    start = src.index("const HOLIDAYS = {")
    block = src[start:src.index("\n    };", start)]
    cities = re.findall(r'\n      (\w+): \{\s*\n?\s*src: (\[\[.*?\]\]),', block, re.S)
    out = []
    for city, srcs in cities:
        years = re.findall(r'\["(\d{4})–(\d{4})", \[', block[block.index(f"{city}: {{"):])[:6]
        out.append((city, json.loads(srcs), {y for y, _ in years}))
    return out


def check_holidays(f, today, fetch):
    y = today.year  # huhtikuussa tarkistetaan lukuvuosi y–(y+1)
    patterns = [f"{y}–{y + 1}", f"{y}-{y + 1}", f"{y}–{str(y + 1)[2:]}", f"{y}-{str(y + 1)[2:]}", f"{y} – {y + 1}", f"{y} - {y + 1}"]
    rows = []
    for city, srcs, have in holiday_sources():
        if str(y) in have:
            rows.append(f"- [x] **{city}**: lukuvuosi {y}–{y + 1} on jo HOLIDAYS-listassa.")
            continue
        found = None
        for label, url in srcs:
            if not fetch:
                break
            text, err = f.text(url)
            if text is None:
                rows.append(f"- [ ] **{city}** · {label}: {err} · [linkki]({url})")
                continue
            for p in patterns:
                i = text.find(p)
                if i >= 0:
                    found = (label, url, text[max(0, i - 80):i + 120])
                    break
            if found:
                break
        if found:
            rows.append(f"- [ ] **{city}**: lukuvuoden {y}–{y + 1} loma-ajat löytyvät lähteestä {found[0]}: \"{found[2].strip()}\" · [linkki]({found[1]})")
        elif fetch:
            rows.append(f"- [ ] **{city}**: lukuvuoden {y}–{y + 1} loma-aikoja ei löytynyt lähteistä ({', '.join(f'[{l}]({u})' for l, u in srcs)}). Tarkista käsin.")
    return rows


# --- Pääohjelma --------------------------------------------------------------------------------
def main():
    ap = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    ap.add_argument("--date", help="tarkistuspäivä YYYY-MM-DD (oletus tänään)")
    ap.add_argument("--out", help="kirjoita Markdown tiedostoon")
    ap.add_argument("--title-out", help="kirjoita issuen otsikko tiedostoon")
    ap.add_argument("--holidays", action="store_true", help="tarkista loma-ajat myös muulloin kuin huhtikuussa")
    ap.add_argument("--no-fetch", action="store_true", help="älä hae sivuja")
    args = ap.parse_args()
    today = datetime.date.fromisoformat(args.date) if args.date else datetime.date.today()
    limit = today + datetime.timedelta(weeks=WEEKS)
    title = f"Kausitarkistus {MONTH_NAMES[today.month - 1]} {today.year}"
    items = read_items() + read_holiday_orgs()
    hits = [(it, fs) for it in items for fs in [findings(it, today, limit)] if fs]
    print(f"{len(items)} kohdetta, listalle {len(hits)} (tarkistusjakso {fmt(today)}–{fmt(limit)})", file=sys.stderr)
    f = Fetcher()
    lines = [f"Tarkistusjakso {fmt(today)}–{fmt(limit)} ({WEEKS} viikkoa). Skripti `tools/season-check.py` ei muuta kohteita: "
             "päivitä data/items.js käsin tai anna tämä lista agentille (ks. README, Päivitysrytmi).", ""]
    if hits:
        lines += [f"## Kohteet ({len(hits)})", ""]
    for n, (it, fs) in enumerate(sorted(hits, key=lambda h: h[0]["name"]), 1):
        months = sorted({m for _, ms in fs for m in ms})
        page = "ei verkkosivua kohteessa"
        if it["web"] and not args.no_fetch:
            text, err = f.text(it["web"])
            if text is None:
                page = err
            else:
                sig = page_signals(text, today, months)
                page = f"{sig[0]}: \"{sig[1]}\"" if sig else "sivulta ei löytynyt tulevan kauden tietoa"
        elif args.no_fetch:
            page = "ei haettu (--no-fetch)"
        link = f" · [sivu]({it['web']})" if it["web"] else ""
        lines.append(f"- [ ] **{it['name']}** (`{it['id']}`)")
        for desc, _ in fs:
            lines.append(f"  - Nyt: {desc}")
        lines.append(f"  - Sivulta: {page}{link}")
        print(f"  {n}/{len(hits)} {it['name']}", file=sys.stderr)
    if not hits:
        lines.append("Ei kohteita, joiden kausi alkaa tai päättyy tarkistusjaksolla.")
    due = [r for r in REMINDERS if datetime.date.fromisoformat(r[0]) <= limit]
    if due:
        lines += ["", f"## Muistiot ({len(due)})", ""]
        lines += [f"- [ ] **{name}** ({fmt(datetime.date.fromisoformat(d))}): {text} · [sivu]({url})" for d, name, text, url in due]
    if today.month == 4 or args.holidays:
        lines += ["", "## Seuraavan lukuvuoden loma-ajat", ""] + check_holidays(f, today, not args.no_fetch)
    body = "\n".join(lines) + "\n"
    if args.out:
        open(args.out, "w", encoding="utf-8").write(body)
    else:
        print(body)
    if args.title_out:
        open(args.title_out, "w", encoding="utf-8").write(title)
    print(title, file=sys.stderr)


if __name__ == "__main__":
    main()
