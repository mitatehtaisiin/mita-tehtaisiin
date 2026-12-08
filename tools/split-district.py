#!/usr/bin/env python3
"""Kaupunginosataso: district = virallinen kaupunginosa, subdistrict = osa-alue.

Palvelukartan aluejaosta (api.hel.fi/servicemap, administrative_division) kohteen koordinaateissa:
neighborhood = virallinen kaupunginosa (ocd kaupunginosa:NNN) Helsingissä, Espoossa ja Vantaalla,
sub_district = osa-alue. Listakortti näyttää districtin, avattu kortti "{subdistrict}, {district}, {kaupunki}".

Poikkeukset (EXCEPT): osa-alue on tunnetumpi kuin kaupunginosa, joten se jää districtiksi eikä subdistrictiä tule.
Kohteet ilman pk-seudun aluejakoa (Tampere, Turku, muni-kunnat) jäävät ennalleen.
Kirjoittaa data/items.js:n ja tools/reports/kaupunginosataso.md:n (--dry-run: vain tulostus).
"""
import json
import os
import re
import sys
import time
import urllib.request

import site_src  # sivun tiedostojen polut (index.html pilkottu data/*.js- ja js/app.js-tiedostoihin)

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
INDEX = site_src.DATA["items"]  # kohteet (ITEMS)
REPORT = os.path.join(ROOT, "tools", "reports", "kaupunginosataso.md")
UA = {"User-Agent": "MitaTehtaisiin-alueet/1.0 (kertaluonteinen kaupunginosahaku)"}
EXCEPT = {"Haltiala", "Paloheinä", "Pirkkola", "Kalasatama", "Jätkäsaari", "Keilaniemi", "Otaniemi"}


def divisions(lat, lon):
    url = f"https://api.hel.fi/servicemap/v2/administrative_division/?lat={lat}&lon={lon}&type=neighborhood,sub_district&geometry=false&format=json"
    for attempt in range(4):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=30) as r:
                d = json.load(r)
            return {x["type"]: x["name"].get("fi") for x in d.get("results", []) if x.get("name")}
        except Exception as e:  # noqa: BLE001
            if attempt == 3:
                print("  virhe", lat, lon, e, file=sys.stderr)
                return None
            time.sleep(2 + attempt * 2)


def main():
    html = open(INDEX, encoding="utf-8").read()
    lines = html.split("\n")
    changed, rows, kept = [], [], []
    for n, line in enumerate(lines):
        if not line.startswith("      { id: \"") or "district: \"" not in line:
            continue
        iid = re.search(r'id: "([^"]+)"', line)[1]
        name = (re.search(r'name: "([^"]*)"', line) or [None, ""])[1]
        old = re.search(r'district: "([^"]*)"', line)[1]
        city = (re.search(r'city: "([^"]+)"', line) or [None, "helsinki"])[1]
        if city not in ("helsinki", "espoo") or "muni: \"" in line and "muni: \"Vantaa\"" not in line:
            continue
        m = re.search(r'lat: ([\d.]+), lon: ([\d.]+)', line)
        if not m:
            continue
        div = divisions(*m.groups())
        time.sleep(0.3)
        if not div or not div.get("neighborhood"):
            kept.append((iid, name, old, "ei Palvelukartan kaupunginosaa"))
            continue
        nb, sub = div["neighborhood"], div.get("sub_district")
        if sub in EXCEPT:
            new, newsub = sub, None
        else:
            new, newsub = nb, (sub if sub and sub != nb else None)
        line2 = re.sub(r'district: "[^"]*"', f'district: "{new}"' + (f', subdistrict: "{newsub}"' if newsub else ""), line, count=1)
        line2 = re.sub(r', subdistrict: "[^"]*"(, subdistrict: "[^"]*")', r'\1', line2)
        lines[n] = line2
        rows.append((iid, name, old, new, newsub or "", "poikkeus" if sub in EXCEPT else ""))
        if new != old:
            changed.append(iid)
        print(iid, old, "->", new, "/", newsub or "-")
    dry = "--dry-run" in sys.argv  # vain tulostus, ei kirjoitusta
    if not dry:
        open(INDEX, "w", encoding="utf-8").write("\n".join(lines))
    out = ["# Kaupunginosataso (district / subdistrict)", "",
           f"Tehty tools/split-district.py:llä. Listakortin taso on virallinen kaupunginosa (Palvelukartan neighborhood, ocd kaupunginosa:NNN) "
           f"Helsingissä, Espoossa ja Vantaalla. Osa-alue on kentässä subdistrict, ja se näkyy vain avatussa kortissa muodossa "
           f"\"{{subdistrict}}, {{district}}, {{kaupunki}}\". Poikkeukset, joissa osa-alue jää listakorttiin: {', '.join(sorted(EXCEPT))}.", "",
           f"Kohteita {len(rows)}, listakortti muuttui {len(changed)} kohteella. Ennallaan (ei Palvelukartan kaupunginosaa): {len(kept)}.", "",
           "| id | Kohde | Oli | district | subdistrict | Huom. |", "|---|---|---|---|---|---|"]
    out += [f"| {r[0]} | {r[1]} | {r[2]} | {r[3]} | {r[4]} | {r[5] or ('muuttui' if r[2] != r[3] else '')} |" for r in rows]
    if kept:
        out += ["", "## Ennallaan", ""] + [f"- {k[0]} {k[1]}: {k[2]} ({k[3]})" for k in kept]
    if not dry:
        open(REPORT, "w", encoding="utf-8").write("\n".join(out) + "\n")
    print("muuttui", len(changed), "/", len(rows))


if __name__ == "__main__":
    main()
