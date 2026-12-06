#!/usr/bin/env python3
"""Kohdetietojen tarkistus avoimista lähteistä.

Lukee index.html:n kohteet, joilla on tunniste (unitId = pääkaupunkiseudun palvelukartta,
osmId = OpenStreetMap), hakee lähteistä tuoreet osoite-, nettisivu-, sijainti- ja aukiolotiedot
ja tulostaa erot raporttina. Skripti EI muokkaa index.html:ää: muutokset tehdään käsin.

Käyttö:
    python3 tools/update-sources.py               # raportti (Markdown) näytölle
    python3 tools/update-sources.py --json out.json  # lisäksi koneluettava raportti
    python3 tools/update-sources.py --only p1,x2  # vain nämä kohteet

Lähteet: palvelukartta (api.hel.fi/servicemap/v2, CC BY 4.0) ja OpenStreetMap Nominatim
(ODbL, käyttöehdot: enintään 1 pyyntö sekunnissa). Vain Pythonin vakiokirjasto.
"""
import argparse, json, math, os, re, sys, time, unicodedata, urllib.parse, urllib.request

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
INDEX = os.path.join(ROOT, "index.html")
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


if __name__ == "__main__":
    main()
