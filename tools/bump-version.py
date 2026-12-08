#!/usr/bin/env python3
"""Päivittää index.html:n css- ja script-tagien versioparametrin (?v=…), jotta selaimet hakevat muuttuneen tiedoston.

Versio on tiedoston sisällön lyhyt tiiviste (8 merkkiä): se muuttuu vain, kun tiedosto muuttuu, joten muuttumattomat
tiedostot pysyvät selaimen välimuistissa. Aja ennen jokaista committia, joka muuttaa css/-, data/*.js- tai js/-tiedostoja:

    python3 tools/bump-version.py           # kirjoita index.html
    python3 tools/bump-version.py --check   # vain tarkistus: exit 1, jos jokin versio on vanha
"""
import hashlib
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
INDEX = os.path.join(ROOT, "index.html")
TAG = re.compile(r'((?:src|href)=")((?:css|data|js)/[\w.-]+\.(?:js|css))\?v=([\w]*)(")')


def main():
    check = "--check" in sys.argv
    html = open(INDEX, encoding="utf-8").read()
    stale, missing = [], []

    def repl(m):
        path = os.path.join(ROOT, m.group(2))
        if not os.path.exists(path):
            missing.append(m.group(2))
            return m.group(0)
        v = hashlib.sha1(open(path, "rb").read()).hexdigest()[:8]
        if v != m.group(3):
            stale.append(f"{m.group(2)}: {m.group(3) or '-'} → {v}")
        return f"{m.group(1)}{m.group(2)}?v={v}{m.group(4)}"

    new, n = TAG.subn(repl, html)
    if missing:
        sys.exit("Tiedostoa ei löydy: " + ", ".join(missing))
    if n == 0:
        sys.exit("index.html:stä ei löytynyt yhtään ?v=-tagia.")
    if not stale:
        print(f"Versiot ajan tasalla ({n} tagia).")
        return
    print("\n".join(stale))
    if check:
        sys.exit(f"{len(stale)} versiota vanhoja: aja python3 tools/bump-version.py")
    open(INDEX, "w", encoding="utf-8").write(new)
    print(f"Päivitetty {len(stale)}/{n} tagia.")


if __name__ == "__main__":
    main()
