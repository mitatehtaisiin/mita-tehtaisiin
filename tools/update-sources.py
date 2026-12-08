#!/usr/bin/env python3
"""Kohdetietojen tarkistus avoimista lähteistä.

Lukee data/items.js:n kohteet, joilla on tunniste (unitId = pääkaupunkiseudun palvelukartta,
osmId = OpenStreetMap), hakee lähteistä tuoreet osoite-, nettisivu-, sijainti- ja aukiolotiedot
ja tulostaa erot raporttina. Skripti EI muokkaa sivun tiedostoja: muutokset tehdään käsin.

Käyttö:
    python3 tools/update-sources.py               # raportti (Markdown) näytölle
    python3 tools/update-sources.py --json out.json  # lisäksi koneluettava raportti
    python3 tools/update-sources.py --only p1,x2  # vain nämä kohteet
    python3 tools/update-sources.py --baseline data/source-check.json --pr-md pr.md
        # vertaa edelliseen tarkistukseen: uudet tai muuttuneet erot taulukkona pr.md:hen (tiedostoa ei
        # synny, jos muutoksia ei ole) ja päivittää baseline-tiedoston. Käytössä update-sources.yml-ajossa.

Lähteet: palvelukartta (api.hel.fi/servicemap/v2, CC BY 4.0) ja OpenStreetMap Nominatim
(ODbL, käyttöehdot: enintään 1 pyyntö sekunnissa). Vain Pythonin vakiokirjasto.
"""
import argparse, json, math, os, re, sys, time, unicodedata, urllib.parse, urllib.request

import site_src  # sivun tiedostojen polut (index.html pilkottu data/*.js- ja js/app.js-tiedostoihin)

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
INDEX = site_src.DATA["items"]  # kohteet (ITEMS); nimi INDEX säilyy, koska update-hours.py käyttää tätä moduulia
UA = "kids-activity-prototype/1.0 (source check script)"
SERVICEMAP = "https://api.hel.fi/servicemap/v2/unit/{}/"
NOMINATIM = "https://nominatim.openstreetmap.org/lookup?"
MAX_DIST = 150  # metriä: tätä suurempi sijaintiero raportoidaan


def get(url):
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    for attempt in range(3):
        try:
            with urllib.request.urlopen(req, timeout=30) as r:
                return json.load(r)
        except Exception as error:  # verkkovirhe: kaksi uutta yritystä
            if attempt == 2:
                raise error
            time.sleep(2 + attempt * 3)


def js_str(line, key):
    m = re.search(r'\b' + key + r': "((?:[^"\\]|\\.)*)"', line)
    return json.loads('"' + m.group(1) + '"') if m else None


def js_num(line, key):
    m = re.search(r'\b' + key + r': (-?[\d.]+)', line)
    return float(m.group(1)) if m else None


def read_items():
    """Kohteet riveittäin: jokainen ITEMS-kohde alkaa rivillä '{ id: "...", '."""
    items = []
    for line in open(INDEX, encoding="utf-8"):
        m = re.match(r'\s*\{ id: "([^"]+)", ', line)
        if not m:
            continue
        unit = re.search(r'\bunitId: (\d+)', line)
        osm = re.search(r'\bosmId: "((?:node|way|relation)/\d+)"', line)
        if not unit and not osm:
            continue
        items.append({
            "id": m.group(1), "name": js_str(line, "name"), "area": js_str(line, "area") or "",
            "web": js_str(line, "web"), "hours": js_str(line, "hours"),
            "lat": js_num(line, "lat"), "lon": js_num(line, "lon"),
            "unitId": int(unit.group(1)) if unit else None, "osmId": osm.group(1) if osm else None,
        })
    return items


def norm(text):
    text = unicodedata.normalize("NFC", (text or "").lower())
    return " ".join(re.sub(r"[^\w]+", " ", text).split())


def norm_url(url):
    url = (url or "").strip().lower()
    return re.sub(r"^www\.", "", re.sub(r"^https?://", "", url)).rstrip("/")


def dist(a, b, c, d):
    p = math.pi / 180
    h = math.sin((c - a) * p / 2) ** 2 + math.cos(a * p) * math.cos(c * p) * math.sin((d - b) * p / 2) ** 2
    return 2 * 6371000 * math.asin(math.sqrt(h))


def from_servicemap(unit_id):
    u = get(SERVICEMAP.format(unit_id))
    lon, lat = (u.get("location") or {}).get("coordinates", [None, None])
    hours = [((c.get("name") or {}).get("fi") or "").strip() for c in u.get("connections", []) if c.get("section_type") == "OPENING_HOURS"]
    return {"name": (u.get("name") or {}).get("fi"), "addr": (u.get("street_address") or {}).get("fi"),
            "web": (u.get("www") or {}).get("fi"), "lat": lat, "lon": lon, "hours": " / ".join(h for h in hours if h) or None}


def from_osm(osm_ids):
    """Nominatim lookup, enintään 50 tunnistetta kerrallaan ja 1 pyyntö sekunnissa."""
    out = {}
    letter = {"node": "N", "way": "W", "relation": "R"}
    for i in range(0, len(osm_ids), 50):
        chunk = osm_ids[i:i + 50]
        ids = ",".join(letter[x.split("/")[0]] + x.split("/")[1] for x in chunk)
        for r in get(NOMINATIM + urllib.parse.urlencode({"osm_ids": ids, "format": "jsonv2", "extratags": 1, "addressdetails": 1})):
            a, x = r.get("address") or {}, r.get("extratags") or {}
            road = a.get("road") or a.get("pedestrian") or a.get("footway")
            out[f'{r["osm_type"]}/{r["osm_id"]}'] = {
                "name": r.get("name"), "addr": f'{road} {a["house_number"]}' if road and a.get("house_number") else None,
                "web": x.get("website") or x.get("contact:website"), "lat": float(r["lat"]), "lon": float(r["lon"]),
                "hours": x.get("opening_hours")}
        time.sleep(1.1)
    return out


def compare(item, src):
    changes = []
    if src.get("addr") and norm(src["addr"]) not in norm(item["area"]):
        changes.append(("osoite", item["area"], src["addr"]))
    if src.get("lat") is not None and item["lat"] is not None:
        d = dist(item["lat"], item["lon"], src["lat"], src["lon"])
        if d > MAX_DIST:
            changes.append(("sijainti", f'{item["lat"]}, {item["lon"]}', f'{src["lat"]:.4f}, {src["lon"]:.4f} ({round(d)} m)'))
    if src.get("web") and norm_url(src["web"]) != norm_url(item["web"]):
        changes.append(("nettisivu", item["web"] or "(puuttuu)", src["web"]))
    if src.get("hours"):
        changes.append(("aukiolo lähteessä", item["hours"] or "(ei aukioloa)", src["hours"]))
    return changes


def main():
    ap = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    ap.add_argument("--json", help="kirjoita raportti myös JSON-tiedostoon")
    ap.add_argument("--only", help="pilkulla erotetut kohde-id:t")
    ap.add_argument("--baseline", help="edellisen tarkistuksen erot (JSON); päivitetään ajon lopuksi")
    ap.add_argument("--pr-md", help="uudet tai muuttuneet erot Markdown-taulukkona (vain jos niitä on)")
    args = ap.parse_args()
    items = read_items()
    if args.only:
        wanted = set(args.only.split(","))
        items = [i for i in items if i["id"] in wanted]
    print(f"Tarkistetaan {len(items)} kohdetta ({sum(1 for i in items if i['unitId'])} palvelukartasta, "
          f"{sum(1 for i in items if i['osmId'] and not i['unitId'])} OpenStreetMapista)…", file=sys.stderr)
    osm = from_osm([i["osmId"] for i in items if i["osmId"] and not i["unitId"]])
    report, failed = [], []
    for n, item in enumerate(items, 1):
        try:
            src = from_servicemap(item["unitId"]) if item["unitId"] else osm.get(item["osmId"])
            if item["unitId"]:
                time.sleep(0.15)
        except Exception as error:
            failed.append((item["id"], str(error))); continue
        if not src:
            failed.append((item["id"], "tunnistetta ei löytynyt lähteestä (poistettu tai yhdistetty?)")); continue
        changes = compare(item, src)
        if changes:
            report.append({"id": item["id"], "name": item["name"], "source": "palvelukartta" if item["unitId"] else "OpenStreetMap",
                           "changes": [{"field": f, "current": c, "source": s} for f, c, s in changes]})
        if n % 25 == 0:
            print(f"  {n}/{len(items)}", file=sys.stderr)
    print(f"# Kohdetietojen tarkistus {time.strftime('%d.%m.%Y')}\n")
    print(f"Tarkistettu {len(items)} kohdetta, eroja {len(report)} kohteessa, epäonnistui {len(failed)}.\n")
    for entry in report:
        print(f"## {entry['name']} (`{entry['id']}`, {entry['source']})")
        for c in entry["changes"]:
            print(f"- **{c['field']}**: nyt `{c['current']}` → lähteessä `{c['source']}`")
        print()
    if failed:
        print("## Epäonnistuneet\n")
        for iid, why in failed:
            print(f"- `{iid}`: {why}")
    if args.json:
        json.dump({"report": report, "failed": failed}, open(args.json, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    if items and len(failed) == len(items):
        sys.exit("Virhe: yhtäkään kohdetta ei saatu tarkistettua. Baseline-tiedostoa ei päivitetty.")
    if args.baseline:
        update_baseline(args.baseline, report, failed, args.pr_md)


def update_baseline(path, report, failed, pr_md):
    """Baseline = edellisen tarkistuksen erot avaimella "id|kenttä". Uusi tai muuttunut ero (lähteen arvo eri kuin viimeksi)
    päätyy pull requestin taulukkoon. Epäonnistuneiden kohteiden vanhat erot säilytetään, jotta ne eivät näy ensi kerralla uusina."""
    try:
        old = json.load(open(path, encoding="utf-8")).get("rows", {})
    except (OSError, ValueError):
        old = {}
    rows = {}
    for entry in report:
        for c in entry["changes"]:
            rows[f'{entry["id"]}|{c["field"]}'] = {"id": entry["id"], "name": entry["name"], "field": c["field"], "current": c["current"], "source": c["source"]}
    failed_ids = {iid for iid, _ in failed}
    rows.update({k: v for k, v in old.items() if v["id"] in failed_ids and k not in rows})
    changed = [r for k, r in rows.items() if k not in old or old[k]["source"] != r["source"] or old[k]["current"] != r["current"]]
    gone = [r for k, r in old.items() if k not in rows]
    cell = lambda t: str(t).replace("|", "\\|").replace("\n", " ")
    if pr_md and (changed or gone):
        with open(pr_md, "w", encoding="utf-8") as f:
            f.write(f"Kuukausittainen kohdetietojen tarkistus {time.strftime('%d.%m.%Y')} (tools/update-sources.py). "
                    "Vanha arvo = data/items.js, uusi arvo = lähde (palvelukartta tai OpenStreetMap). Korjaa data/items.js käsin tähän "
                    "haaraan tai jätä ero huomiotta; yhdistäminen päivittää data/source-check.json-tiedoston, jota seuraava "
                    "tarkistus vertaa.\n\n")
            if changed:
                f.write("| Kohde | Kenttä | Vanha arvo | Uusi arvo |\n|---|---|---|---|\n")
                for r in sorted(changed, key=lambda r: (r["name"] or "", r["field"])):
                    f.write(f'| {cell(r["name"] or "(nimi eri rivillä)")} (`{r["id"]}`) | {cell(r["field"])} | {cell(r["current"])} | {cell(r["source"])} |\n')
            if gone:
                f.write(f"\nPoistuneet erot (korjattu tai lähde muuttunut): {len(gone)}\n\n| Kohde | Kenttä |\n|---|---|\n")
                for r in gone:
                    f.write(f'| {cell(r["name"])} (`{r["id"]}`) | {cell(r["field"])} |\n')
            if failed:
                f.write(f"\nEpäonnistui {len(failed)} kohdetta: " + ", ".join(f"`{iid}`" for iid, _ in failed) + "\n")
    os.makedirs(os.path.dirname(os.path.abspath(path)), exist_ok=True)
    with open(path, "w", encoding="utf-8") as f:
        json.dump({"checked": time.strftime("%Y-%m-%d"), "rows": dict(sorted(rows.items()))}, f, ensure_ascii=False, indent=1)
        f.write("\n")
    print(f"Uusia tai muuttuneita eroja {len(changed)}, poistuneita {len(gone)}.", file=sys.stderr)


if __name__ == "__main__":
    main()
