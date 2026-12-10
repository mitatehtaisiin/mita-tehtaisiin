# Sivun rakenne: mikä tieto on missä tiedostossa (8.12.2026)

Sovellus on yhä yksi sivu ilman build-vaihetta. index.html lataa tiedostot tavallisina `<script>`-tageina tässä järjestyksessä: ensin data, sitten logiikka. Datatiedostot määrittelevät globaalit vakiot (`const`) samoilla nimillä kuin ennen pilkkomista, ja `js/app.js` käyttää niitä suoraan. ES-moduuleja ja bundleria ei ole.

| Tiedosto | Rivejä | Sisältö |
|---|---|---|
| `index.html` | 223 | HTML-runko: head (meta, Open Graph, manifest, kuvakkeet, teema ennen piirtoa), näkymien ja modaalien HTML sekä css- ja script-tagit `?v=`-versioineen |
| `css/app.css` | 719 | Kaikki tyylit (teemamuuttujat, kortit, sheetit, kartta, lomasivu, try-guide …) |
| `data/config.js` | 163 | Asetukset: `FEEDBACK_URL`, `SITE_URL`, `GOATCOUNTER_CODE`; kategoriat `CATS`/`CAT`, pikasuodattimet `QUICK`; alalajit `EVENT_KINDS`, `POOL_KINDS`, `NATURE_KINDS`, `SPORT_KINDS`, `ANIMAL_KINDS`, `MUSEUM_KINDS`, `FUN_KINDS`, `PLAY_KINDS`, `SUBKINDS`, `IDEA_CATS`; `BUDGETS`, ikäryhmät `AGE_GROUPS`, `AGE_TEEN`, `HEIGHT_AGE` ja oletustaulukko `FIT_DEFAULTS`, `AGE_WORDS` (tapahtuman ikä nimestä); kaupungit ja lähtöpaikat `CITIES`, `RADII`, `REACH`, `LANGS` |
| `data/sources.js` | 601 | `SOURCES`-objekti ja kaikki `SOURCES.avain = [nimi, url]` -lisäykset; tapahtumarajapinnat `EVENT_APIS`, `EVENT_PLACES`; Vantaan tapahtumien tilannekuva `VANTAA_SNAPSHOT`, `VANTAA_EVENTS` |
| `data/places.js` | 31 | Listakortin paikannimi: Paavo-postinumeroalueet `PAAVO`, korjaukset `PLACE_FIX` (id → nimi, "" = pelkkä matka), `PAAVO_CLEAN`, `PLACE_PREF`, `ZIP_CITY`, `PLACE_NAMES_EXTRA`, `PLACE_STEM_SKIP`. Säännöt (paavoPlace, placeOf, nameHasPlace) ovat js/app.js:ssä. |
| `data/i18n.js` | 319 | Englanti: käyttöliittymän sanasto `EN`, `EN_RE`, `WHEN_EN`; lisätiedot `EXTRAS_EN`, `EXTRAS_KW`; huomiot `NOTES_EN`, `NOTE_RULES`, `HOURS_FI`; kuukaudet ja viikonpäivät `MON_EN`, `MONTH_EN`, `WD_EN`, `WD_FI_EN`, `SEASON_EN`. Funktiot `lx`, `trPhrase`, `noteEN` ym. ovat js/app.js:ssä. |
| `data/items.js` | 480 | Kohteet `ITEMS` (kaikki kiinteät kohteet kenttineen: district, subdistrict, zip, unitId, notes, extras …); ohjattujen puistojen tekstit `STAFFED_INFO`; kesälounas `LUNCH`; lisätietojen kaudet `EXTRA_SEASONS`; välinevuokraamot `RENTALS` |
| `data/ideas.js` | 362 | Tekemisen ideat `IDEAS` (myös Kokeile uutta lajia: pumptrack, frisbeegolf, skatepark), ohjekortit `IDEA_GUIDES` ja `IDEA_GUIDES_EN`, ohjekorttien lähteet `S_` |
| `data/culture.js` | 210 | Koululomat `HOLIDAYS` (lomakalenteri), lomaohjelmien järjestäjät `HOLIDAY_ORGS`, kulttuurikohteet `CULTURE` ja niiden lähteet `CULT_SRC` |
| `js/app.js` | 3686 | Kaikki sovelluslogiikka: tila `S`, haku ja suodatus, aukiolot, sää, tapahtumat ja live-haut, kortit ja tietonäkymä, kartta, lomasivu, käännösfunktiot, GoatCounter-lataus (`GC_ON`, `track`), käynnistys |

Muut datatiedostot: `data/hours.json` (aukiolot, päivittyy yöllä), `data/source-check.json` (kohdetietojen vertailupohja), `tools/data/postinumerot.json` (Paavo-lähde).

## Mihin muutos tehdään

- Uusi kohde, kohteen tieto, huomio (`notes`) tai kausi → `data/items.js`. Kohteen ikäryhmät: `fit` (ja tarvittaessa `minAge`, `minHeight`, `childish13`, `min13`), ks. `tools/reports/ikaryhmat.md`. Lähde samaan aikaan → `data/sources.js`.
- Idea, Kokeile-laji tai ohjekortti → `data/ideas.js`.
- Loma-ajat, lomaohjelmat, kulttuurikohteet → `data/culture.js`.
- Paikannimen korjaus listakorttiin → `data/places.js` (`PLACE_FIX`).
- Englanninkielinen käännös → `data/i18n.js`.
- Kategoriat, alalajit, iät, kaupungit, sivuston osoite tai GoatCounter → `data/config.js`.
- Ulkoasu → `css/app.css`. Toiminta tai laskenta → `js/app.js`. HTML-runko ja head → `index.html`.
- Aja lopuksi `python3 tools/bump-version.py`, jotta `index.html`:n `?v=`-versiot vastaavat muuttuneita tiedostoja.

## Työkalut

`tools/site_src.py` kertoo työkaluille tiedostojen polut. Kirjoittavat työkalut (`fill-area.py`, `resolve-area.py`, `split-district.py`) muokkaavat `data/items.js`:ää. `set-site-url.py` lukee `SITE_URL`:n `data/config.js`:stä ja kirjoittaa `index.html`:n og-tagit. Lukevat työkalut: `update-sources.py` ja `update-hours.py` lukevat `data/items.js`:ää, `holiday-watch.py` lukee `data/culture.js`:ää (ja tunnetut linkit kaikista tiedostoista), `event-watch.py` lukee `data/sources.js`:n `EVENT_APIS`- ja `VANTAA_EVENTS`-lohkot ja kirjoittaa Vantaan tilannekuvan (`--write`), `season-watch.py` lukee `data/items.js`:ää (sched, season, notes, weekly, fee, checked, LUNCH) season-check.py:n apufunktioilla, ja `season-check.py` lukee kaikkia tiedostoja kuten ennen pilkkomista. `split-district.py`:n kaupunginosapoikkeukset (`EXCEPT`) ovat yhä työkalussa itsessään, koska sovellus ei käytä niitä.

Havainto: `season-check.py` lukee ennen pilkkomista ja edelleen myös ideat, joilla on season-kenttä (wade, ice, snow, feeder, lights, forage), ja ne tulevat kausitarkistukseen kohteiden tapaan. Rajaus pelkkään `data/items.js`:ään poistaisi ne, mutta se on toiminnallinen muutos, joten se on jätetty erilliseksi päätökseksi.
