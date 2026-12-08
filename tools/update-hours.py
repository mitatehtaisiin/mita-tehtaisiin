#!/usr/bin/env python3
"""Kohteiden aukioloajat tiedostoon data/hours.json.

Lähteet:
- Hauki (hauki.api.hel.fi, Helsingin kaupunki, CC BY 4.0): päivämääräkohtaiset aukiolot seuraaville
  14 päivälle kohteille, joilla on palvelukartan unitId. Hauki-resurssin tunniste on "tprek:<unitId>".
  Rajapinta hyväksyy usean resurssin pilkulla erotettuna (parametri resource), joten haetaan
  50 kohdetta kerrallaan ja seurataan sivutusta (next).
- OpenStreetMap (Nominatim lookup, ODbL): opening_hours-merkintä kohteille, joilla on osmId ja joille
  Haukista ei saatu aikoja. Merkintä muunnetaan viikkoaikatauluksi vain, jos se on yksiselitteinen
  (esim. "Mo-Fr 09:00-17:00; Sa 10:00-15:00; PH off"). Muut jätetään pois ja raportoidaan.

Skripti EI muokkaa sivun koodi- eikä datatiedostoja (vain data/hours.json). Vain Pythonin vakiokirjasto.

Käyttö:
    python3 tools/update-hours.py                 # kirjoittaa data/hours.json ja raportin näytölle
    python3 tools/update-hours.py --days 14       # montako päivää haetaan Haukista (oletus 14)
    python3 tools/update-hours.py --out muu.json  # toinen tulostiedosto
    python3 tools/update-hours.py --start 2026-12-20 --out /tmp/joulu.json  # muu jakso (testaus)
"""
import argparse, datetime, importlib.util, json, os, re, sys, time, urllib.parse

HERE = os.path.dirname(os.path.abspath(__file__))
spec = importlib.util.spec_from_file_location("update_sources", os.path.join(HERE, "update-sources.py"))
src = importlib.util.module_from_spec(spec)
spec.loader.exec_module(src)

ROOT = src.ROOT
OUT = os.path.join(ROOT, "data", "hours.json")
HAUKI = "https://hauki.api.hel.fi/v1/opening_hours/?"
BATCH = 50
# Hauki-tilat, joiden aikana kohteeseen pääsee ilman varausta. Muut tilat (esim. with_reservation,
# by_appointment, unknown) eivät ole varmasti auki: päivä merkitään epävarmaksi (null).
OPEN_STATES = {"open", "self_service", "with_key", "enter_only", "weather_permitting"}
CLOSED_STATES = {"closed", "not_in_use", "maintenance", "temp_closed"}

src.UA = "kids-activity-prototype/1.0 (opening hours script)"


def hhmm(t):
    return t[:5] if t else None


def hauki_day(times):
    """Päivän ajat: lista [alku, loppu] -pareja (tyhjä = kiinni) tai None (tila epäselvä)."""
    ranges, unclear = [], False
    for t in times:
        state = t.get("resource_state")
        if state in CLOSED_STATES:
            continue
        if state not in OPEN_STATES:
            unclear = True
            continue
        if t.get("full_day") or not t.get("start_time"):
            ranges.append(["00:00", "24:00"])
            continue
        end = "24:00" if t.get("end_time_on_next_day") or not t.get("end_time") else hhmm(t["end_time"])
        ranges.append([hhmm(t["start_time"]), end])
    if unclear and not ranges:
        return None
    return sorted(ranges)


def fetch_hauki(unit_ids, start, end, states):
    out = {}
    for i in range(0, len(unit_ids), BATCH):
        chunk = unit_ids[i:i + BATCH]
        url = HAUKI + urllib.parse.urlencode({
            "resource": ",".join(f"tprek:{u}" for u in chunk), "start_date": start, "end_date": end, "page_size": 100})
        while url:
            data = src.get(url)
            for r in data["results"]:
                tprek = [o["origin_id"] for o in r["resource"].get("origins", []) if o["data_source"]["id"] == "tprek"]
                days = {}
                for d in r["opening_hours"]:
                    for t in d["times"]:
                        states[t.get("resource_state")] = states.get(t.get("resource_state"), 0) + 1
                    days[d["date"]] = hauki_day(d["times"])
                # Kohde, jolla ei ole yhtään aukiolomerkintää jaksolla, ei kelpaa (Haukissa ei aikoja).
                if days and any(v for v in days.values()):
                    for origin in tprek:
                        out[int(origin)] = {"days": days, "resource": r["resource"]["id"]}
            url = data.get("next")
            time.sleep(0.3)
        print(f"  Hauki {min(i + BATCH, len(unit_ids))}/{len(unit_ids)}", file=sys.stderr)
    return out


# --- OpenStreetMap opening_hours ---------------------------------------------------------------
OSM_DAYS = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"]
FI_DAYS = ["ma", "ti", "ke", "to", "pe", "la", "su"]
TIME = r"(?:[01]\d|2[0-4]):[0-5]\d"
TIMES_RE = re.compile(rf"^{TIME}-{TIME}(?:,{TIME}-{TIME})*$")
DAYS_RE = re.compile(r"^(?:Mo|Tu|We|Th|Fr|Sa|Su)(?:-(?:Mo|Tu|We|Th|Fr|Sa|Su))?(?:,(?:Mo|Tu|We|Th|Fr|Sa|Su)(?:-(?:Mo|Tu|We|Th|Fr|Sa|Su))?)*$")


def osm_days(spec_):
    days = []
    for part in spec_.split(","):
        a, _, b = part.partition("-")
        i, j = OSM_DAYS.index(a), OSM_DAYS.index(b or a)
        if j < i:  # esim. Sa-Mo
            days += list(range(i, 7)) + list(range(0, j + 1))
        else:
            days += list(range(i, j + 1))
    return days


MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
OFF_RE = re.compile(r"^(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (\d{1,2}(?:-\d{1,2})?(?:,\d{1,2}(?:-\d{1,2})?)*) off$")


def off_days(m):
    """"Dec 24-25 off" -> ["12-24", "12-25"] (joka vuosi toistuvat suljetut päivät)."""
    month, out = MONTHS.index(m.group(1)) + 1, []
    for part in m.group(2).split(","):
        a, _, b = part.partition("-")
        a, b = int(a), int(b or a)
        if not 1 <= a <= b <= 31:
            return None
        out += [f"{month:02d}-{d:02d}" for d in range(a, b + 1)]
    return out


def split_rules(value):
    """Säännöt erotetaan puolipisteellä. Pilkku erottaa myös viikkosääntöjä, kun sitä seuraa uusi
    viikonpäivämerkintä kellonajan jälkeen: "Mo,Tu 14:00-19:00, We,Fr 10:00-14:00"."""
    out = []
    for rule in value.split(";"):
        out += re.split(r"(?<=\d),\s*(?=(?:Mo|Tu|We|Th|Fr|Sa|Su)\b)", rule)
    return [r.strip() for r in out if r.strip()]


def parse_osm(value):
    """Palauttaa (tulos, None) tai (None, syy). tulos = {"week": {"ma": [["09:00", "17:00"]], ...}} ja tarvittaessa
    "ph": "off" (merkintä "PH off": pyhinä kiinni; muuten pyhinä "Tarkista aukiolo") ja
    "off": ["12-24", ...] (merkintä "Dec 24-25 off": nämä päivät kiinni joka vuosi). Puuttuva viikonpäivä = kiinni."""
    value = value.strip()
    if value == "24/7":
        return {"week": {d: [["00:00", "24:00"]] for d in FI_DAYS}}, None
    week, seen, ph, off = {}, set(), None, []
    for rule in split_rules(value):
        if rule == "PH off":
            ph = "off"
            continue
        m = OFF_RE.match(rule)
        if m:
            days = off_days(m)
            if days is None:
                return None, f"päivämäärä ei kelpaa: \"{rule}\""
            off += days
            continue
        rule = re.sub(r"\b(Mo|Tu|We|Th|Fr|Sa|Su),\s+(?=(?:Mo|Tu|We|Th|Fr|Sa|Su)\b)", r"\1,", rule)  # "Mo-We, Fr" = "Mo-We,Fr"
        m = re.match(r"^(\S+)\s+(\S+)$", rule)
        if not m:
            return None, f"sääntöä ei tunnistettu: \"{rule}\""
        days_, times_ = m.groups()
        if not DAYS_RE.match(days_):
            return None, f"päivämerkintä ei ole pelkkä viikonpäivä: \"{rule}\""
        idx = osm_days(days_)
        if seen.intersection(idx):  # päällekkäinen sääntö: OSM:ssä myöhempi korvaa, mutta tulkinta ei ole selvä
            return None, f"päällekkäisiä sääntöjä: \"{rule}\""
        seen.update(idx)
        if times_ == "off":
            continue
        if not TIMES_RE.match(times_):
            return None, f"aikamerkintä ei ole muotoa HH:MM-HH:MM: \"{rule}\""
        ranges = [r.split("-") for r in times_.split(",")]
        if any(a >= b for a, b in ranges):
            return None, f"aika ylittää keskiyön tai on nurinpäin: \"{rule}\""
        for d in idx:
            week[FI_DAYS[d]] = ranges
    if not week:
        return None, "ei yhtään aukiolosääntöä"
    result = {"week": week}
    if ph:
        result["ph"] = ph
    if off:
        result["off"] = sorted(set(off))
    return result, None


def main():
    ap = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    ap.add_argument("--days", type=int, default=14)
    ap.add_argument("--out", default=OUT)
    ap.add_argument("--start", help="alkupäivä YYYY-MM-DD (oletus tänään), esim. testausta varten")
    args = ap.parse_args()
    today = datetime.date.fromisoformat(args.start) if args.start else datetime.date.today()
    start, end = today.isoformat(), (today + datetime.timedelta(days=args.days - 1)).isoformat()
    items = src.read_items()
    units = sorted({i["unitId"] for i in items if i["unitId"]})
    print(f"Haetaan Haukista {len(units)} palvelukartan yksikköä ({start}–{end})…", file=sys.stderr)
    states = {}
    hauki = fetch_hauki(units, start, end, states)
    result, report_osm, rejected = {}, [], []
    for item in items:
        h = hauki.get(item["unitId"]) if item["unitId"] else None
        if h:
            result[item["id"]] = {"src": "hauki", "resource": h["resource"], "days": h["days"]}
    osm_ids = [i["osmId"] for i in items if i["osmId"] and i["id"] not in result]
    print(f"Haetaan OpenStreetMapista {len(osm_ids)} kohdetta…", file=sys.stderr)
    osm = src.from_osm(osm_ids) if osm_ids else {}
    for item in items:
        if item["id"] in result or not item["osmId"]:
            continue
        raw = (osm.get(item["osmId"]) or {}).get("hours")
        if not raw:
            continue
        parsed, why = parse_osm(raw)
        if parsed is None:
            rejected.append({"id": item["id"], "name": item["name"], "osmId": item["osmId"], "opening_hours": raw, "reason": why})
            continue
        result[item["id"]] = {"src": "osm", "osmId": item["osmId"], "raw": raw, **parsed}
        report_osm.append(item["id"])
    out = {
        "fetched": datetime.datetime.now(datetime.timezone.utc).replace(microsecond=0).isoformat(),
        "range": [start, end],
        "sources": {
            "hauki": "Hauki, Helsingin kaupunki (CC BY 4.0), https://hauki.api.hel.fi/",
            "osm": "OpenStreetMap opening_hours (© OpenStreetMapin tekijät, ODbL), https://www.openstreetmap.org/copyright",
        },
        "note": "days: päivä → lista [alku, loppu] -pareja, [] = kiinni, null = tila epäselvä. "
                "week: viikonpäivä → ajat, puuttuva päivä = kiinni. ph: \"off\" = pyhinä kiinni. "
                "off: [\"KK-PP\", ...] = kiinni joka vuosi näinä päivinä.",
        "items": dict(sorted(result.items())),
        "rejected": rejected,
    }
    n_h = sum(1 for v in result.values() if v["src"] == "hauki")
    # Tyhjää tai selvästi vajaata hakua ei tallenneta: vanha tiedosto jää voimaan ja ajo päättyy virheeseen.
    # Raja: Haukista vähintään puolet edellisen tiedoston määrästä (ja ainakin yksi kohde).
    try:
        prev = json.load(open(args.out, encoding="utf-8"))
        prev_h = sum(1 for v in prev.get("items", {}).values() if v.get("src") == "hauki")
    except (OSError, ValueError):
        prev_h = 0
    if n_h == 0 or n_h < prev_h / 2:
        sys.exit(f"Virhe: Haukista saatiin vain {n_h} kohdetta (edellisessä tiedostossa {prev_h}). Tiedostoa ei kirjoitettu.")
    os.makedirs(os.path.dirname(args.out), exist_ok=True)
    tmp = args.out + ".tmp"  # kirjoitetaan ensin väliaikaiseen tiedostoon, jotta keskeytynyt ajo ei jätä rikkinäistä tiedostoa
    with open(tmp, "w", encoding="utf-8") as f:
        json.dump(out, f, ensure_ascii=False, indent=1, sort_keys=False)
        f.write("\n")
    json.load(open(tmp, encoding="utf-8"))  # tarkistus: tiedosto on ehjää JSONia
    os.replace(tmp, args.out)
    print(f"# Aukiolot {today.strftime('%d.%m.%Y')}\n")
    print(f"- Haukista: {n_h} kohdetta ({len(units)} yksiköstä)")
    print(f"- OpenStreetMapista: {len(report_osm)} kohdetta")
    print(f"- Hauki-tilat jaksolla: {', '.join(f'{k} {v}' for k, v in sorted(states.items(), key=lambda kv: -kv[1]))}")
    if rejected:
        print(f"\n## OpenStreetMap-merkinnät, joita ei muunnettu ({len(rejected)})\n")
        for r in rejected:
            print(f"- {r['name']} (`{r['id']}`, {r['osmId']}): `{r['opening_hours']}` — {r['reason']}")
    print(f"\nKirjoitettu {os.path.relpath(args.out, ROOT)}", file=sys.stderr)


if __name__ == "__main__":
    main()
