#!/usr/bin/env python3
"""Tapahtumavahti: tarkistaa tapahtumalähteet kerran viikossa.

1. Helsingin ja Espoon Linked Events -rajapinnat (EVENT_APIS, data/sources.js): hakeeko kumpikin yhä
   lapsiperheiden tapahtumia tulevalle viikolle. Sivu hakee nämä tapahtumat itse joka latauksella, joten
   tässä vain varmistetaan, että haku toimii. Virhe tai nolla tapahtumaa raportoidaan (--health-md).
2. Vantaan tapahtumakalenteri (tapahtumat.vantaa.fi, Localhub-alusta): kalenteri ei ole Linked Eventsissä,
   joten sen lasten ja perheiden tapahtumat ovat sivulla tilannekuvana (VANTAA_EVENTS, data/sources.js).
   Vahti hakee kalenterin omasta hakuosoitteesta (sama haku, jonka kalenterin sivu tekee selaimessa)
   seuraavien 90 päivän tapahtumat, muodostaa tilannekuvan samassa muodossa ja vertaa sitä nykyiseen.
   --write kirjoittaa uuden tilannekuvan data/sources.js:ään; --pr-md kirjoittaa muutokset Markdown-
   yhteenvetona pull requestia varten (tiedostoa ei synny, jos tilannekuva ei muutu).

Vantaan valintasäännöt (samat kuin käsin tehdyssä tilannekuvassa 6.12.2026):
- kohderyhmänä "Lapset ja lapsiperheet" (age-2) tai "Vantaan kulttuurilapset" (age-8), mutta enintään
  kolme kohderyhmää: kaikille merkityt (aikuiset, seniorit, nuoret, …) eivät ole lastentapahtumia;
- yksittäisiä päivämääriä (individual-dates), ei viikko-ohjelmaa (schedule = viikoittaiset perhekahvilat ja kerhot);
  kuukausittaiset sarjat (perhesunnuntai, kerran kuussa kokoontuva perhekahvila) ovat yksittäisiä päivämääriä ja mukana;
- paikka kartalla (ei virtuaalitapahtumia), ei peruttu, vähintään yksi kerta tulevien 90 päivän sisällä;
- nimen perusteella pois: vanhemmille suunnatut infot ja vertaistuki, lounaat ja brunssit, leirit, kaudet,
  kurssit ja kerhot sekä koulu- ja päiväkotiryhmien tilaukset.
Toistuvista näytetään seuraava kerta, kertojen määrä ikkunassa ja viimeinen päivä. Ajat Suomen aikaan.
Rivin kaksi viimeistä kenttää: kalenterin oma lyhyt kuvaus (descriptionShort) sellaisenaan, enintään 240 merkkiä, ja
osoitteesta poimittu postinumero (listakortin kaupunginosa Paavo-aineistosta).
Kalenterin haku palauttaa vain ikkunaan osuvat kerrat, joten sarjan koko pituutta ei tiedetä.

Käyttö:
    python3 tools/event-watch.py                      # raportti näytölle, ei muutoksia
    python3 tools/event-watch.py --write --pr-md pr.md --health-md health.md   # event-watch.yml
Vain Pythonin vakiokirjasto.
"""
import argparse, datetime, json, os, re, sys, time, urllib.parse, urllib.request, zoneinfo

import site_src  # sivun tiedostojen polut

SOURCES = site_src.DATA["sources"]
UA = "Mozilla/5.0 (compatible; event-watch/1.0)"  # yleinen tunniste ilman projektin tietoja
TZ = zoneinfo.ZoneInfo("Europe/Helsinki")
VANTAA_SITE = "5c9cc56fe33d397bc570285c"  # Vantaan tapahtumakalenterin sivustotunnus (bubsterGlobals.site._id)
VANTAA_API = "https://tapahtumat.vantaa.fi/api/collection/{}/content/general-search"
VANTAA_PAGE = "https://tapahtumat.vantaa.fi/fi-FI/page/{}"
WINDOW_DAYS = 90  # tilannekuvan ikkuna
FAMILY_AGES = {"age-2", "age-8"}
MAX_AGES = 3
SKIP_NAME = re.compile(r"\binfo|vertaistuki|vanhemm|lounas|brunssi|leiri|kausi\b|kauden|kurssi|kerho|kouluille|päiväko[dt]i|kouluryhm|varhaiskasvatu|luokkalais", re.I)


def get_json(url, params=None):
    if params:
        url += ("&" if "?" in url else "?") + urllib.parse.urlencode(params)
    req = urllib.request.Request(url, headers={"User-Agent": UA, "Accept": "application/json"})
    for attempt in range(3):
        try:
            with urllib.request.urlopen(req, timeout=60) as r:
                return json.load(r)
        except Exception as error:  # verkkovirhe: kaksi uutta yritystä
            if attempt == 2:
                raise error
            time.sleep(3 + attempt * 5)


def local(iso):
    return datetime.datetime.fromisoformat(iso.replace("Z", "+00:00")).astimezone(TZ)


# ---------- Linked Events -terveystarkistus ----------
def read_event_apis(src):
    return re.findall(r'\{ base: "([^"]+)", kw: "([^"]+)"', src)


def check_apis(src, today):
    """Palauttaa [(base, count tai None, virheteksti)]."""
    out = []
    for base, kw in read_event_apis(src):
        url = f"{base}/event/?{kw}&start={today}&end={today + datetime.timedelta(days=7)}&super_event_type=none&page_size=1"
        try:
            data = get_json(url)
            count = (data.get("meta") or {}).get("count")
            if count is None:
                count = len(data.get("data") or [])
            out.append((base, count, "" if count else "nolla tapahtumaa tulevalle viikolle"))
        except Exception as error:
            out.append((base, None, f"haku epäonnistui: {error}"))
    return out


# ---------- Vantaa ----------
def price_of(page):
    p = page.get("price") or {}
    lo, hi = p.get("min"), p.get("max")
    if not page.get("hasPrice") or lo is None:
        return "0"
    fmt = lambda x: str(int(x)) if float(x).is_integer() else str(x)
    return fmt(lo) if hi is None or hi == lo else f"{fmt(lo)}-{fmt(hi)}"


def desc_of(page, limit=240):
    """Kalenterin lyhyt kuvaus sivun omin sanoin, tiivistettynä yhdelle riville ja katkaistuna virkkeen tai sanan rajalta."""
    text = re.sub(r"\s+", " ", page.get("descriptionShort") or "").strip()
    if len(text) <= limit:
        return text
    cut = text[:limit]
    end = max(cut.rfind(". "), cut.rfind("! "), cut.rfind("? "))
    return cut[:end + 1] if end > limit // 2 else cut[:cut.rfind(" ")] + "…"


def zip_of(loc):
    m = re.search(r"\b(0[0-9]{4})\b", loc.get("address") or "")
    return m.group(1) if m else ""


def place_of(loc):
    if loc.get("name"):
        return loc["name"].strip()
    return (loc.get("address") or "").split(",")[0].strip()


def vantaa_rows(pages, today):
    """Tilannekuvan rivit kalenterin sivuista. Palauttaa (rivit, ohitetut syineen)."""
    start, end = today, today + datetime.timedelta(days=WINDOW_DAYS)
    rows, skipped = [], {}

    def skip(reason):
        skipped[reason] = skipped.get(reason, 0) + 1

    for p in pages:
        ev, ages = p.get("event") or {}, set(p.get("ages") or [])
        if p.get("pageType") != "event" or p.get("privacy") != "public" or ev.get("isCancelled") or ev.get("deleted"):
            skip("ei julkinen tai peruttu"); continue
        if not (ages & FAMILY_AGES):
            skip("ei lasten kohderyhmää"); continue
        if len(ages) > MAX_AGES:
            skip("kaikille merkitty (yli 3 kohderyhmää)"); continue
        if ev.get("datesType") != "individual-dates":
            skip("viikko-ohjelma (jatkuva toiminta)"); continue
        locs = [l for l in (p.get("locations") or []) if l.get("lat") and l.get("lng")]
        if ev.get("locationsType") == "pure-virtual-event" or not locs:
            skip("ei paikkaa kartalla"); continue
        if SKIP_NAME.search(p.get("name") or ""):
            skip("nimi: info, vertaistuki, lounas, leiri, kausi, kurssi, kerho tai ryhmätilaus"); continue
        dates = [d for d in (ev.get("dates") or []) if d.get("start") and not d.get("isCancelled")]
        dates = [d for d in dates if start <= local(d["start"]).date() <= end]
        if not dates:
            skip("ei kertoja 90 päivän sisällä"); continue
        dates.sort(key=lambda d: d["start"])
        first = local(dates[0]["start"])
        end_hm = local(dates[0]["end"]).strftime("%H:%M") if dates[0].get("end") else ""
        loc = locs[0]
        rows.append([p["_id"], (p.get("name") or "").strip(), first.strftime("%Y-%m-%dT%H:%M"), end_hm, place_of(loc),
                     round(float(loc["lat"]), 5), round(float(loc["lng"]), 5), price_of(p), len(dates),
                     local(dates[-1]["start"]).strftime("%Y-%m-%d"), desc_of(p), zip_of(loc)])
    rows.sort(key=lambda r: (r[2], r[1]))
    return rows, skipped


def fetch_vantaa(today):
    data = get_json(VANTAA_API.format(VANTAA_SITE), {"lang": "fi", "country": "FI", "mode": "event", "sort": "startDate",
                                                      "start": str(today), "end": str(today + datetime.timedelta(days=WINDOW_DAYS))})
    return data.get("pages") or []


def read_snapshot(src):
    m = re.search(r'const VANTAA_SNAPSHOT = "([^"]*)";\n    const VANTAA_EVENTS = \[\n(.*?)\n    \];', src, re.S)
    if not m:
        sys.exit("VANTAA_EVENTS-lohkoa ei löydy data/sources.js:stä")
    rows = [json.loads(line.strip().rstrip(",")) for line in m.group(2).split("\n") if line.strip().startswith("[")]
    return m.group(1), rows, m


def js_row(r):
    return "      " + json.dumps(r, ensure_ascii=False) + ","


def write_snapshot(src, m, rows, today):
    body = "\n".join(js_row(r) for r in rows).rstrip(",")
    new = f'const VANTAA_SNAPSHOT = "{today.day}.{today.month}.{today.year}";\n    const VANTAA_EVENTS = [\n{body}\n    ];'
    return src[:m.start()] + new + src[m.end():]


def diff_md(old_rows, new_rows, today, skipped):
    old, new = {r[0]: r for r in old_rows}, {r[0]: r for r in new_rows}
    added = [r for r in new_rows if r[0] not in old]
    gone = [r for r in old_rows if r[0] not in new]
    past = [r for r in gone if r[9] < str(today)]
    dropped = [r for r in gone if r[9] >= str(today)]
    changed = [(old[i], new[i]) for i in new if i in old and old[i][1:] != new[i][1:]]
    fmt_day = lambda s: f"{int(s[8:10])}.{int(s[5:7])}."
    row = lambda r: f"| [{r[1]}]({VANTAA_PAGE.format(r[0])}) | {fmt_day(r[2])} klo {r[2][11:]} | {r[4]} | {'maksuton' if r[7] == '0' else r[7].replace('.', ',').replace('-', '–') + ' €'} | {r[8]} |"
    L = [f"Vantaan tapahtumakalenterin tilannekuva {today.day}.{today.month}.{today.year}: {len(new_rows)} lasten ja perheiden tapahtumaa seuraaville 90 päivälle (edellinen tilannekuva: {len(old_rows)}).", ""]
    if added:
        L += [f"### Uudet ({len(added)})", "", "| Tapahtuma | Seuraava kerta | Paikka | Hinta | Kertoja |", "|---|---|---|---|---:|"] + [row(r) for r in added] + [""]
    if dropped:
        L += [f"### Poistuneet kalenterista tai ehdoista ({len(dropped)})", ""] + [f"- {r[1]} ({fmt_day(r[2])}, {r[4]})" for r in dropped] + [""]
    if past:
        L += [f"Menneitä tapahtumia poistui {len(past)}.", ""]
    if changed:
        L += [f"### Muuttuneet ({len(changed)})", ""] + [f"- {n[1]}: {o[2]} {o[3]} ×{o[8]} → {n[2]} {n[3]} ×{n[8]}" + (f", hinta {o[7]} → {n[7]}" if o[7] != n[7] else "") + (f", paikka {o[4]} → {n[4]}" if o[4] != n[4] else "") for o, n in changed] + [""]
    L += ["Ohitetut kalenterin tapahtumat syineen: " + ", ".join(f"{k} {v}" for k, v in sorted(skipped.items(), key=lambda x: -x[1])) + ".", "",
          "Tarkista uudet tapahtumat ennen yhdistämistä: valinta on sääntöpohjainen (kohderyhmä, päivämäärät, paikka, nimi), ei käsin katsottu."]
    return "\n".join(L) + "\n"


def main():
    ap = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    ap.add_argument("--write", action="store_true", help="kirjoita uusi Vantaan tilannekuva data/sources.js:ään")
    ap.add_argument("--pr-md", help="Vantaan muutokset Markdown-yhteenvetona (vain jos tilannekuva muuttui)")
    ap.add_argument("--health-md", help="rajapintojen ongelmat Markdown-listana (vain jos niitä on)")
    ap.add_argument("--today", help="päivä muodossa YYYY-MM-DD (testaus)")
    args = ap.parse_args()
    today = datetime.date.fromisoformat(args.today) if args.today else datetime.datetime.now(TZ).date()
    src = open(SOURCES, encoding="utf-8").read()

    problems = []
    for base, count, error in check_apis(src, today):
        print(f"{base}: {error or f'{count} lapsiperheiden tapahtumaa tulevalla viikolla'}")
        if error:
            problems.append(f"- {base}: {error}")
    snapshot, old_rows, m = read_snapshot(src)
    try:
        pages = fetch_vantaa(today)
        new_rows, skipped = vantaa_rows(pages, today)
        print(f"Vantaa: kalenterissa {len(pages)} tapahtumaa, tilannekuvaan {len(new_rows)} (edellinen {snapshot}: {len(old_rows)})")
        for k, v in sorted(skipped.items(), key=lambda x: -x[1]):
            print(f"  ohitettu: {k} {v}")
    except Exception as error:
        print(f"Vantaa: haku epäonnistui: {error}")
        problems.append(f"- tapahtumat.vantaa.fi: haku epäonnistui: {error}")
        new_rows = None
    if args.health_md and problems:
        with open(args.health_md, "w", encoding="utf-8") as f:
            f.write("Tapahtumavahti ei saanut tapahtumia:\n\n" + "\n".join(problems) + "\n\nSivu hakee Helsingin ja Espoon tapahtumat itse; jos rajapinta on muuttunut, tarkista EVENT_APIS (data/sources.js) ja loadEvents (js/app.js).\n")
    if new_rows is None:
        return
    changed = new_rows != old_rows
    print("Tilannekuva " + ("muuttui" if changed else "ei muuttunut"))
    if changed:
        md = diff_md(old_rows, new_rows, today, skipped)
        if args.pr_md:
            with open(args.pr_md, "w", encoding="utf-8") as f:
                f.write(md)
        else:
            print("\n" + md)
        if args.write:
            with open(SOURCES, "w", encoding="utf-8") as f:
                f.write(write_snapshot(src, m, new_rows, today))
            print(f"Kirjoitettu {os.path.relpath(SOURCES)}")


if __name__ == "__main__":
    main()
