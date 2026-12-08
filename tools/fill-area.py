#!/usr/bin/env python3
"""Kertaluonteinen täyttö: kaupunginosa (district) pääkaupunkiseudun kohteille data/items.js:n ITEMS-dataan.

Kenttä on nimeltään district, koska area on jo käytössä osoitteelle ("Rajasaarentie 7, Töölö").

- unitId:lliset kohteet: Palvelukartan aluejako kohteen koordinaateista
  (api.hel.fi/servicemap/v2/administrative_division, osa-alue ennen kaupunginosaa).
- muut: Nominatim reverse (zoom 15; suburb, neighbourhood, quarter, city_district), enintään 1 pyyntö/s.
- pk-seudun ulkopuoliset (esim. Kirkkonummi): district jää pois ja kunta kirjataan kenttään muni.
- Turku ja Tampere ohitetaan: niissä kortti näyttää kaupungin.

Kirjoittaa tuloksen suoraan data/items.js:ään ja raportin tools/reports/alueet.md. Ajonaikaista hakua ei ole.

    python3 tools/fill-area.py            # hae ja kirjoita
    python3 tools/fill-area.py --dry-run  # vain raportti
"""
import json, os, re, sys, time, urllib.parse, urllib.request

import site_src  # sivun tiedostojen polut (index.html pilkottu data/*.js- ja js/app.js-tiedostoihin)

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
INDEX = site_src.DATA["items"]  # kohteet (ITEMS)
REPORT = os.path.join(ROOT, "tools", "reports", "alueet.md")
UA = {"User-Agent": "MitaTehtaisiin-alueet/1.0 (kertaluonteinen kaupunginosahaku, 1 pyynto/s)"}
PKS = {"Helsinki", "Espoo", "Vantaa", "Kauniainen"}
COARSE = re.compile(r"suurpiiri|suuralue|^Suur-", re.I)


def get(url):
    for attempt in range(3):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=30) as r:
                return json.load(r)
        except Exception as e:  # noqa: BLE001
            if attempt == 2:
                print("  virhe", url[:90], e, file=sys.stderr)
                return None
            time.sleep(3)


def servicemap(lat, lon):
    d = get(f"https://api.hel.fi/servicemap/v2/administrative_division/?lat={lat}&lon={lon}&type=neighborhood,sub_district&geometry=false&format=json")
    rows = (d or {}).get("results", [])
    by = {r["type"]: r["name"].get("fi") for r in rows if r.get("name")}
    muni = next((r.get("municipality") for r in rows if r.get("municipality")), None)
    # Listakortin taso on virallinen kaupunginosa (neighborhood); osa-alue vain poikkeuksissa (ks. split-district.py).
    except_ = {"Haltiala", "Paloheinä", "Pirkkola", "Kalasatama", "Jätkäsaari", "Keilaniemi", "Otaniemi"}
    sub = by.get("sub_district")
    names = [n for n in ((sub, by.get("neighborhood")) if sub in except_ else (by.get("neighborhood"), sub)) if n]
    return (names[0] if names else ""), sorted(set(names)), (muni or "").capitalize()


LAST = [0.0]


def nominatim(lat, lon):
    wait = 1.05 - (time.time() - LAST[0])
    if wait > 0:
        time.sleep(wait)
    LAST[0] = time.time()
    d = get(f"https://nominatim.openstreetmap.org/reverse?lat={lat}&lon={lon}&zoom=15&format=jsonv2&accept-language=fi")
    a = (d or {}).get("address", {})
    cands = [a.get(k) for k in ("suburb", "neighbourhood", "quarter", "city_district") if a.get(k) and not COARSE.search(a.get(k))]
    muni = a.get("city") or a.get("town") or a.get("municipality") or a.get("village") or ""
    return (cands[0] if cands else ""), sorted(set(cands)), muni


def main():
    dry = "--dry-run" in sys.argv
    s = open(INDEX, encoding="utf-8").read()
    rows, new = [], s
    for m in re.finditer(r'^      \{ id: "([^"]+)"([^\n]*)$', s, re.M):
        iid, body = m.group(1), m.group(2)
        if "district:" in body or "liveEvent" in body:
            continue
        city = (re.search(r'\bcity: "(\w+)"', body) or [None, "helsinki"])[1]
        if city not in ("helsinki", "espoo"):
            continue
        ll = re.search(r'\blat: ([\d.]+), lon: ([\d.]+)', body)
        name = re.search(r'\bname: "((?:[^"\\]|\\.)*)"', body)
        if not ll or not name:
            continue
        lat, lon = ll.groups()
        uid = re.search(r'\bunitId: (\d+)', body)
        if uid:
            dist, cands, muni = servicemap(lat, lon)
            src = "Palvelukartta"
            if not dist:
                dist, cands, muni = nominatim(lat, lon)
                src = "Nominatim (Palvelukartta tyhjä)"
        else:
            dist, cands, muni = nominatim(lat, lon)
            src = "Nominatim"
        flags = []
        if muni and muni not in PKS:
            flags.append(f"pk-seudun ulkopuolella ({muni}): kunta kenttään muni")
            dist = ""
        elif not dist:
            flags.append("tyhjä tulos")
        elif dist in PKS or dist == muni:
            flags.append("sama kuin kaupunki")
            dist = ""
        if len(cands) > 1:
            flags.append("useita ehdokkaita: " + " / ".join(cands))
        rows.append((iid, name.group(1), dist, muni, src, flags))
        print(f"{iid:10} {dist or '-':22} {src} {'; '.join(flags)}", flush=True)
        line = m.group(0)
        if dist:
            add = f'district: {json.dumps(dist, ensure_ascii=False)}, '
        elif muni and muni not in PKS and "muni:" not in body:
            add = f'muni: {json.dumps(muni, ensure_ascii=False)}, '
        else:
            continue
        new = new.replace(line, line.replace(f'{{ id: "{iid}", ', f'{{ id: "{iid}", {add}', 1), 1)
    if not dry:
        open(INDEX, "w", encoding="utf-8").write(new)
    unsure = [r for r in rows if r[5]]
    out = ["# Kaupunginosat (district)", "",
           f"Täytetty tools/fill-area.py:llä. Kohteita {len(rows)}, epävarmoja {len(unsure)}. Lähteet: Palvelukartan aluejako "
           "(api.hel.fi/servicemap, osa-alue ennen kaupunginosaa) unit-id:llisille ja Nominatim (© OpenStreetMap-tekijät) muille.", "",
           "Epävarma = tyhjä tulos, tulos sama kuin kaupunki tai useita ehdokkaita. Helsingissä osa-alue ja kaupunginosa eroavat usein "
           "(esim. Haltiala / Tuomarinkylä); valittu on osa-alue.", "",
           "| id | Kohde | district | Kunta | Lähde | Epävarma |", "|---|---|---|---|---|---|"]
    for iid, nm, dist, muni, src, flags in sorted(rows, key=lambda r: (not r[5], r[0])):
        out.append(f"| {iid} | {nm} | {dist} | {muni} | {src} | {'; '.join(flags)} |")
    open(REPORT, "w", encoding="utf-8").write("\n".join(out) + "\n")
    print(f"\n{len(rows)} kohdetta, epävarmoja {len(unsure)}{' (dry run)' if dry else ''}")


if __name__ == "__main__":
    main()
