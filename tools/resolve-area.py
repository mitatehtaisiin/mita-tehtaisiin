#!/usr/bin/env python3
"""Ratkaisee alueet.md:n monitulkintaiset kaupunginosat (useita Nominatim-ehdokkaita).

Sääntö: valitaan ehdokas, joka vastaa Palvelukartan osa-aluetta (sub_district) tai
kaupunginosaa (neighborhood) kohteen koordinaateissa. Jos mikään ei vastaa, valitaan
Nominatimin pienin alue (neighbourhood < quarter < suburb < city_district).
Pk-seudun ulkopuoliset (muni-kenttä) ohitetaan: niillä näytetään kunnan nimi.

Päivittää data/items.js:n district-kentät ja tools/reports/alueet.md:n rivit.
Enintään 1 pyyntö/s Nominatimiin. --dry-run: vain tulostus, ei kirjoitusta.
"""
import json
import os
import re
import sys
import time
import urllib.parse
import urllib.request

import site_src  # sivun tiedostojen polut (index.html pilkottu data/*.js- ja js/app.js-tiedostoihin)

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
INDEX = site_src.DATA["items"]  # kohteet (ITEMS)
REPORT = os.path.join(ROOT, "tools", "reports", "alueet.md")
UA = {"User-Agent": "MitaTehtaisiin-alueet/1.0 (kertaluonteinen kaupunginosahaku, 1 pyynto/s)"}
COARSE = re.compile(r"suurpiiri|suuralue|^Suur-", re.I)
ORDER = ("neighbourhood", "quarter", "suburb", "city_district")
LAST = [0.0]


def get(url, polite=False):
    if polite:
        wait = 1.05 - (time.time() - LAST[0])
        if wait > 0:
            time.sleep(wait)
        LAST[0] = time.time()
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
    by = {r["type"]: r["name"].get("fi") for r in (d or {}).get("results", []) if r.get("name")}
    return [(k, by[k]) for k in ("sub_district", "neighborhood") if by.get(k)]


def nominatim(lat, lon):
    d = get(f"https://nominatim.openstreetmap.org/reverse?lat={lat}&lon={lon}&zoom=15&format=jsonv2&accept-language=fi", polite=True)
    a = (d or {}).get("address", {})
    return [(k, a[k]) for k in ORDER if a.get(k) and not COARSE.search(a[k])]


def main():
    html = open(INDEX, encoding="utf-8").read()
    report = open(REPORT, encoding="utf-8").read().split("\n")
    changed = 0
    for i, row in enumerate(report):
        if not row.startswith("| ") or "useita ehdokkaita" not in row or "pk-seudun ulkopuolella" in row:
            continue
        cols = [c.strip() for c in row.strip("|").split("|")]
        iid, name, old, kunta, src, note = cols[:6]
        cands = [c.strip() for c in note.split("useita ehdokkaita:")[1].split(";")[0].split("/")]
        m = re.search(r'\{ id: "' + re.escape(iid) + r'",[^\n]*?lat: ([\d.]+), lon: ([\d.]+)', html)
        if not m:
            print("ei koordinaatteja", iid, file=sys.stderr)
            continue
        lat, lon = m.group(1), m.group(2)
        low = {c.lower(): c for c in cands}
        pick, why = None, None
        for kind, n in servicemap(lat, lon):
            if n.lower() in low:
                pick = low[n.lower()]
                why = "Palvelukartan osa-alue" if kind == "sub_district" else "Palvelukartan kaupunginosa"
                break
        if not pick:
            for kind, n in nominatim(lat, lon):
                if n.lower() in low:
                    pick, why = low[n.lower()], f"pienempi alue (OSM {kind})"
                    break
        if not pick:
            pick, why = old, "ei ratkaistu, pidetty ennallaan"
        line_re = re.compile(r'(\{ id: "' + re.escape(iid) + r'",[^\n]*?district: ")([^"]*)(")')
        if pick != old:
            html, n = line_re.subn(lambda mm: mm.group(1) + pick + mm.group(3), html, count=1)
            if n != 1:
                print("district-kenttää ei löytynyt", iid, file=sys.stderr)
                continue
            changed += 1
        report[i] = f"| {iid} | {name} | {pick} | {kunta} | {src} | ratkaistu: {why}{'' if pick == old else f' (oli {old})'}; ehdokkaat: {' / '.join(cands)} |"
        print(iid, old, "->", pick, "|", why)
    if "--dry-run" in sys.argv:
        print("--dry-run: ei kirjoitettu")
    else:
        open(INDEX, "w", encoding="utf-8").write(html)
        open(REPORT, "w", encoding="utf-8").write("\n".join(report))
    print("muutettu", changed)


if __name__ == "__main__":
    main()
