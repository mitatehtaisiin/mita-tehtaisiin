"""Sivuston lähdetiedostot työkaluille (index.html pilkottu data- ja kooditiedostoihin, ks. tools/reports/rakenne.md).

Työkalut lukevat ja kirjoittavat oikeaa tiedostoa näiden polkujen kautta:
    from site_src import DATA, read, read_all
    items = read(DATA["items"])
Lukevat tarkistukset voivat käyttää read_all():ia, joka yhdistää index.html:n ja kaikki skriptit latausjärjestyksessä.
"""
import os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
INDEX = os.path.join(ROOT, "index.html")
CSS = os.path.join(ROOT, "css", "app.css")
# Latausjärjestys index.html:ssä: data ensin, sovelluslogiikka viimeisenä.
DATA_ORDER = ("config", "sources", "places", "i18n", "items", "ideas", "culture")
DATA = {name: os.path.join(ROOT, "data", f"{name}.js") for name in DATA_ORDER}
APP = os.path.join(ROOT, "js", "app.js")
SCRIPTS = [DATA[n] for n in DATA_ORDER] + [APP]


def read(path):
    with open(path, encoding="utf-8") as f:
        return f.read()


def write(path, text):
    with open(path, "w", encoding="utf-8") as f:
        f.write(text)


def read_all():
    """index.html + data/*.js + js/app.js yhtenä tekstinä (lukeville tarkistuksille)."""
    return "\n".join(read(p) for p in [INDEX] + SCRIPTS)
