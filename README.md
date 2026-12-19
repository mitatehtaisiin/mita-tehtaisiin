# Lasten tapahtumat ja perheen paikat

## Projektitiedostot
- `index.html` — nykyinen mobiiliprototyyppi: neljä välilehteä, haku, poistettavat suodatinchipit, Lista/Kartta-toggle, vedettävä alapaneeli, tiedot sheetinä (reitti ja liput kolmantena tasona) sekä Profiilin alasivut. Itse tiedosto on HTML-runko: tyylit ovat `css/app.css`:ssä, data `data/*.js`:ssä ja sovelluslogiikka `js/app.js`:ssä. Mikä tieto on missäkin tiedostossa: [tools/reports/rakenne.md](tools/reports/rakenne.md).
- **Commit-rutiini:** kun muutat `css/`-, `data/*.js`- tai `js/`-tiedostoa, aja ennen committia `python3 tools/bump-version.py`. Se päivittää `index.html`:n `?v=`-versiot tiedostojen sisällön mukaan, jotta selaimet hakevat uuden tiedoston puskun jälkeen. `python3 tools/bump-version.py --check` kertoo, onko jokin versio jäänyt vanhaksi. Automaattisesti: asenna pre-commit-hook kerran per kloonaus komennolla `git config core.hooksPath tools/hooks`. Hook (`tools/hooks/pre-commit`) ajaa bump-version.py:n ja lisää `index.html`:n committiin aina, kun committiin tulee `css/`-, `data/*.js`- tai `js/`-tiedosto. Se keskeyttää commitin, jos näissä tiedostoissa tai `index.html`:ssä on lisäämättömiä muutoksia, koska versio lasketaan työhakemiston tiedostoista. Ohitus: `git commit --no-verify`.
- `NAVIGATION.md` — navigaatiokaavio, perustelut, vaatimusten toteutus ja neljä käyttäjätestitehtävää.
- `BRIEF.md` — tavoite, käyttäjätarve ja prototyyppipolku.
- `DESIGN.md` — nykyinen visuaalinen suunta.
- Aiemmat prototyyppiversiot ja rautalankamallit on poistettu julkaisusta; ne löytyvät git-historiasta.

## Avaaminen
Avaa `index.html` suoraan selaimessa (esimerkiksi kaksoisnapsauttamalla tiedostoa). Paketteja, build-vaihetta tai verkkopalvelinta ei tarvita: skriptit ovat tavallisia `<script>`-tiedostoja, jotka latautuvat myös levyltä. Mobiilinäkymä on suunniteltu 390 px:n leveydelle; työpöydällä se näkyy puhelinkehyksessä.

Prototyyppi alkaa oletuksena haulla "lähellä minua" ja ajalla "Nyt". Kohteen tiedoissa lähdelinkit avautuvat oikeille verkkosivuille uuteen välilehteen. Kaupungiksi voi valita Helsingin tai Espoon (sijaintisheetistä tai Profiilista; Vantaa ja Kauniainen kuuluvat niiden alle). Tampere ja Turku poistettiin 19.12.2026; ne löytyvät git-historiasta ennen sitä; valinta muistetaan. Kaaviokartat, etäisyydet (demo-lähtöpaikat kussakin kaupungissa), ajat, Google-arviot ja lähdevertailu ovat esimerkkisisältöä, ja reittitoiminto on simuloitu. Tallennetut, lasten iät ja valittu kaupunki säilyvät vain tässä selaimessa. Muiden kaupunkien tallennetut näkyvät Tallennetuissa kaupungin nimellä.

**Luonto ja retket, ideat, uimapaikkojen tyypit ja perheen hinta.** Löydä-näkymän Ideoita tekemiseen -rivi (esim. 🌭 Makkaranpaisto) suodattaa sopivat kohteet. Uimahallit ja kylpylät -kategoriassa voi rajata lastenaltaisiin, liukumäkiin, kylpylöihin tai maauimaloihin. Profiili → Perhe ja budjetti laskee koko perheen hinnan (perheliput huomioiden) ja lisää budjettisuodattimen. ⛴️ Saaret ja veneily -kategoria kertoo lautoista ja vesibusseista (lähtösatama, kausi ja liput). 🚗 Profiilin "Minulla on auto" -valinta painottaa ehdotukset 20 km:n säteelle (ilman autoa 10 km). 🌦️ Aikavalinnat ovat Nyt, Tänään, Huomenna ja Viikonloppu. Jokaisessa näkyy Open-Meteon sääennuste, ja sade tai kylmä nostaa sisäpaikat järjestyksessä ylemmäs. 📅 Helsingin, Vantaan ja Espoon tapahtumat haetaan livenä kaupunkien Linked Events -rajapinnoista (tämä päivä ja viikonloppu); Tampereella ja Turussa tapahtumat ovat vielä esimerkkejä. ⛸️ Liikunta-kategorian luistelukenttien ja latujen kunto haetaan livenä ulkoliikunta.fi:n lähteestä (Helsinki, Espoo, Vantaa). 🌐 EN/FI-painike vaihtaa käyttöliittymän englanniksi. 🇫🇮 Profiili → Juhlat ja perinteet kertoo suomalaisista juhlista. 🎒 Profiili → Lomat ja juhlapyhät näyttää kaupungin koululomat kahdelta lukuvuodelta ja lomaohjelmien järjestäjät. 🔭 Tähtien katselu näyttää Ursan tähtinäytökset, ja seuraava näytös lasketaan laitteen kellosta. Kohteiden hinnat, osoitteet, sijainnit ja aukiolot tarkistettiin verkkolähteistä 21.11.2026, ja aiemmat keksityt esimerkkikohteet korvattiin oikeilla paikoilla. Hinnat, joiden lähde on tarkistettu, näkyvät perheen hintalaskurissa tarkistuspäivän kanssa. Osa tiedoista on yhä varmistamatta. Aukioloajat tulevat Hauki-rajapinnasta ja OpenStreetMapista (katso Aukioloajat alla).

## Kohdetietojen tarkistus avoimista lähteistä

Kohteilla on tunniste, jolla niiden tiedot voi tarkistaa lähteestä:
- `unitId`: pääkaupunkiseudun palvelukartan yksikkö (api.hel.fi/servicemap, CC BY 4.0).
- `osmId`: OpenStreetMap-kohde, esim. `"way/158757914"` (© OpenStreetMapin tekijät, ODbL). Käytössä kohteissa, joille palvelukartasta ei löytynyt varmaa vastinetta.
- `checked`: päivä, jolloin osoite ja sijainti täsmäsivät lähteeseen. Tietonäkymässä näkyy "Tiedot tarkistettu" ja linkki lähteeseen.

Tunnisteet haettiin 6.12.2026: vastine hyväksyttiin vain, jos nimi täsmäsi ja etäisyys nykyisiin koordinaatteihin oli alle 300 m. Kohteet ilman varmaa vastinetta jäivät ilman tunnistetta.

Tuoreet tiedot haetaan skriptillä, joka tulostaa erot raporttina eikä muokkaa sivun tiedostoja:

```sh
python3 tools/update-sources.py                    # Markdown-raportti näytölle
python3 tools/update-sources.py > raportti.md      # raportti tiedostoon (edistyminen näkyy näytöllä)
python3 tools/update-sources.py --json erot.json   # lisäksi koneluettava raportti
python3 tools/update-sources.py --only p1,es-k1    # vain valitut kohteet
```

Skripti tarvitsee vain Python 3:n (ei paketteja) ja verkkoyhteyden. Se vertaa osoitetta, sijaintia (raja 150 m) ja nettisivua sekä näyttää lähteen aukiolotiedon käsin verrattavaksi. OpenStreetMap-haut tehdään Nominatimin käyttöehtojen mukaisesti enintään kerran sekunnissa, joten koko ajo kestää muutaman minuutin. Muutokset viedään `data/items.js`:ään käsin, ja `checked`-päivä päivitetään samalla.

## Lähteet-sivu

Lähteet-sivua ei ylläpidetä käsin. Se kootaan sivua avattaessa:

- Kunkin kaupungin lista on `CITIES[id].sources` (yleiset inspiraatiolähteet) yhdistettynä kaupungin kohteiden `src`-avaimiin. Uuden kohteen lähde tulee sivulle automaattisesti, kun se on kohteen `src`-kentässä ja määritelty `SOURCES`-objektissa.
- Jokainen osoite näkyy sivulla kerran. Kiinteät osiot (tunnisteet, aukioloajat, tapahtumat, koululomat, veden lämpötila, kartta) menevät ensin. Usean kaupungin yhteiset lähteet näkyvät omassa osiossaan, ja vasta sitten tulevat kaupungit.
- Lisää uusi lähde näin: `SOURCES.avain = ["Nimi", "https://…"]` ja avain kohteen `src`-listaan. Jos samalle osoitteelle on jo avain, käytä sitä.

## Jakaminen ja kotinäytölle lisääminen

- `index.html`:n `<head>` sisältää kuvauksen ja Open Graph -tagit (otsikko, kuvaus, esikatselukuva ja osoite). `manifest.webmanifest` ja kansio `icons/` mahdollistavat lisäämisen puhelimen kotinäytölle. Service workeria ei ole, joten sovellus ei toimi ilman verkkoa.
- Täytä julkinen osoite yhteen paikkaan: `const SITE_URL = "https://…/";` tiedostossa `data/config.js`. Aja sitten `python3 tools/set-site-url.py`, joka kirjoittaa osoitteen `og:url`- ja `og:image`-tageihin. Jakopalvelut eivät aja JavaScriptiä, joten tagien osoitteiden on oltava HTML:ssä valmiina. Sovellus käyttää samaa vakiota kohteiden jakolinkeissä.
- Kuvakkeet ja esikatselukuva on piirretty sovelluksen väreillä SVG:nä (`icons/*.svg`). PNG-versiot (192, 512, maskable 512, apple-touch 180 ja 1200×630) on renderöity niistä selaimella. Jos muutat SVG:tä, renderöi PNG:t uudelleen.

## Käyttötilastot (GoatCounter)

Käyttöä voi laskea [GoatCounterilla](https://www.goatcounter.com/) ilman evästeitä ja henkilötietoja.

1. Luo tili osoitteessa https://www.goatcounter.com/signup ja valitse sivuston koodi (esim. `mitatehtaisiin` → tilastot osoitteessa `https://mitatehtaisiin.goatcounter.com`).
2. Kirjoita koodi tiedostoon `data/config.js`: `const GOATCOUNTER_CODE = "mitatehtaisiin";`. Tyhjä arvo = seurantaa ei ladata lainkaan, ja Tietosuoja-sivu kertoo, ettei analytiikkaa ole. Kun koodi on asetettu, Tietosuoja-sivu kertoo laskennasta ja listaa GoatCounterin palveluissa.
3. Tilastot näkyvät kirjautumalla osoitteeseen `https://<koodi>.goatcounter.com`: sivulataukset (Pages) ja toiminnot (Events, polut kuten `kategoria/sport`, `idea/skate`, `kohde/p1`, `reitti`).

Seurantaa ei ladata `file://`- eikä localhost-osoitteista. Kaikki kutsut kulkevat `track(polku)`-funktion kautta: se ei tee mitään, jos GoatCounter ei latautunut (esim. mainosesto), ja lähettää saman polun enintään kerran 10 sekunnissa. Polkuihin ei laiteta hakusanoja, koordinaatteja, perheen tietoja eikä lasten tarkkoja ikiä (ikäsuodattimesta vain ryhmä, esim. `ika/3-5`; tapahtumista vain `kohde/tapahtuma`).

## Aukioloajat (data/hours.json)

Sovellus lataa käynnistyessään oikeat aukioloajat tiedostosta `data/hours.json`. Tiedosto tehdään skriptillä:

```sh
python3 tools/update-hours.py                  # kirjoittaa data/hours.json ja raportin näytölle
python3 tools/update-hours.py --start 2026-12-20 --out /tmp/joulu.json   # muu jakso testausta varten
```

- **Hauki** (hauki.api.hel.fi, Helsingin kaupunki, CC BY 4.0): päiväkohtaiset ajat seuraaville 14 päivälle kohteille, joilla on `unitId`. Näin pyhät ja poikkeukset tulevat mukaan. Rajapinta hyväksyy usean resurssin kerralla (`resource=tprek:1,tprek:2,…`), joten haku tehdään 50 kohteen erissä.
- **OpenStreetMap** (`opening_hours`, ODbL): kohteille, joilla on `osmId` ja joille Haukista ei saatu aikoja. Merkintä muunnetaan viikkoaikatauluksi vain, jos se on yksiselitteinen (viikonpäivät ja kellonajat; säännöt voi erottaa puolipisteellä tai pilkulla; lisäksi `PH off` = pyhinä kiinni ja esim. `Dec 24-25 off` = kiinni näinä päivinä joka vuosi). Muut merkinnät jätetään pois, ja skripti listaa ne raportissa.

Tilan päättely sovelluksessa:
- Ensin käsin merkityt poikkeuspäivät (`except`), sitten Haukin päiväkohtaiset ajat, sitten käsin merkitty `week` ja lopuksi OpenStreetMapin viikkoaikataulu.
- Pyhäpäivänä tila on "Tarkista aukiolo", ellei lähteessä ole pyhälle omaa aikaa. Jos Haukin aika on sama kuin saman viikonpäivän arkena, poikkeusta ei luultavasti ole kirjattu.
- Leikkipuistoissa ja muissa aina auki olevissa kohteissa tila on "Aina auki". Haukin aika näytetään tietonäkymässä ohjatun toiminnan aikana.
- Jos tiedostoa ei saada ladattua tai se on yli 10 päivää vanha, sitä ei käytetä, ja kohteet näyttävät "Tarkista aukiolo".

### Savutesti

`node tools/smoke-test.js` tarkistaa alle sekunnissa datan eheyden (tunnukset, kategoriat, ikäryhmät, lähdeavaimet, Vantaan rivit) ja sen, että koodi jäsentyy. Pre-commit-hook ajaa sen ennen jokaista committia. `node tools/smoke-test.js --browser` avaa lisäksi sivun selaimessa (390 px, suomi ja englanti) ja tarkistaa, että konsoli on puhdas, kortit näkyvät heti ja päänäkymät aukeavat; se tarvitsee `playwright-core`-paketin (`npm i --no-save playwright-core`) ja estää GoatCounter-pyynnöt.

### Automaattiset päivitykset (GitHub Actions)

Kuusi ajoa, kaikki ilman salaisuuksia tai API-avaimia (ne käyttävät vain ajon omaa `GITHUB_TOKEN`-tunnistetta):

- **Päivitä aukiolot** (`.github/workflows/update-hours.yml`): joka yö 0.17 UTC (3.17 Suomen kesäaikaa, 2.17 talviaikaa). Ajaa `tools/update-hours.py`:n ja commitoi `data/hours.json`:n suoraan, jos se muuttui. Samalla `tools/bump-version.py` korjaa `index.html`:n `?v=`-versiot, jos ne ovat jääneet vanhoiksi. Pelkkä hakuaika ei ole muutos, ellei tiedosto ole jo kaksi päivää vanha (sivu näyttää Lähteet-sivulla huomautuksen yli 3 päivää vanhasta ja hylkää yli 10 päivää vanhan). Jos haku epäonnistuu tai Haukista tulee alle puolet edellisen tiedoston kohteista, ajo päättyy virheeseen eikä tiedostoa kirjoiteta: vanha jää voimaan. Oikeudet: `contents: write`.
- **Tarkista kohdetiedot** (`.github/workflows/update-sources.yml`): kuun 1. päivänä 1.23 UTC (4.23 kesäaikaa, 3.23 talviaikaa). Ajaa `tools/update-sources.py`:n ja vertaa tulosta edelliseen tarkistukseen (`data/source-check.json`). Jos uusia tai muuttuneita eroja on, ajo avaa pull requestin haarasta `kohdetiedot-VVVV-KK`; kuvauksessa on taulukko (kohde, kenttä, vanha arvo = data/items.js, uusi arvo = lähde). Skripti ei muuta sivun tiedostoja: korjaukset tehdään käsin PR:n haaraan, ja yhdistäminen päivittää vertailutiedoston. Ei eroja → ei pull requestia. Oikeudet: `contents: write`, `pull-requests: write`.
- **Kausitarkistus** (`.github/workflows/season-check.yml`): 1.2., 1.4., 1.8. ja 1.10. klo 2.11 UTC (5.11 kesäaikaa, 4.11 talviaikaa). Ajaa `tools/season-check.py`:n, joka listaa kohteet, joiden kausi (`season`, `opens`, `closedUntil`/`closedFrom`, open-teksti) alkaa tai päättyy 10 viikon sisällä, sekä `notes`-huomiot, joiden `until` on mennyt tai menee 10 viikon sisällä. Jokaisen kohteen sivu haetaan (robots.txt:tä noudattaen, yksi haku sekunnissa) ja siitä poimitaan enintään 200 merkin pätkä, jos sivulla on tulevan kauden päivämäärä, seuraava vuosi tai sana kuten "avautuu" tai "kausi alkaa". Huhtikuussa tarkistetaan myös, onko seuraavan lukuvuoden loma-ajat julkaistu `HOLIDAYS`-lähteissä. Tulos avataan issueksi "Kausitarkistus <kuukausi vuosi>" tarkistuslistana; jos edellinen kausitarkistus-issue on yhä auki, tulos lisätään siihen kommenttina. Kohteita ei muuteta. Oikeudet: `contents: read`, `issues: write`.

- **Lomavahti** (`.github/workflows/holiday-watch.yml`): maanantaisin 3.41 UTC. Ajaa `tools/holiday-watch.py`:n, joka etsii uutisista ja lomasivuilta uusia lasten lomaohjelmia ja avaa issuen vain, jos uutta löytyy.
- **Kausivahti** (`.github/workflows/season-watch.yml`): maanantaisin 4.29 UTC (7.29 kesäaikaa, 6.29 talviaikaa). Ajaa `tools/season-watch.py`:n, joka katsoo vain kohteet, joilla on juuri nyt tarkistettavaa: Ursan tähtinäytökset kauden aikana (poikkeukset, aikataulusta puuttuvat päivät, hinnat), kausirajat ja vanhenevat huomiot kahden viikon sisällä, kauden alussa (elokuu, tammikuu) leikkipuistojen viikko-ohjelmat, toukokuussa kesälounas ja tammikuun alussa vanhat hintatarkistukset. Löydöksistä tulee issue "Kausivahti" (tai kommentti avoimeen); aiemmin raportoituja rivejä ei toisteta. Kausitarkistus jää neljännesvuosittaiseksi pohjatyöksi.
- **Tapahtumavahti** (`.github/workflows/event-watch.yml`): maanantaisin 4.05 UTC (7.05 kesäaikaa, 6.05 talviaikaa). Ajaa `tools/event-watch.py`:n: tarkistaa, että Helsingin ja Espoon Linked Events -rajapinnat yhä palauttavat lapsiperheiden tapahtumia (virheestä issue), ja hakee Vantaan tapahtumakalenterista seuraavien 90 päivän lasten ja perheiden tapahtumat. Jos Vantaan tilannekuva (`VANTAA_EVENTS`, `data/sources.js`) muuttui, ajo avaa pull requestin haaraan `vantaa-tapahtumat`; kuvauksessa ovat uudet ja poistuneet tapahtumat. Yhdistä PR, kun olet katsonut uudet tapahtumat, niin sivu päivittyy. Valinta on sääntöpohjainen (kohderyhmä lapset ja lapsiperheet, yksittäiset päivämäärät, paikka kartalla, nimen perusteella pois infot, lounaat, leirit ja kurssit); säännöt ovat skriptin alussa.

Ajon raportti näkyy ajon yhteenvedossa (Summary). Mikään ajo ei commitoi mainiin sivun koodi- eikä datatiedostoja (Päivitä aukiolot korjaa vain `index.html`:n `?v=`-versiot; Tapahtumavahti muuttaa `data/sources.js`:ää vain pull requestin haarassa); jos muuta muuttuisi, ajo keskeytyy.

**Päälle laittaminen**

1. Yhdistä työnkulut oletushaaraan (`main`): GitHub ajaa ajastetut työt vain siellä.
2. Settings → Actions → General → Workflow permissions: valitse **Read and write permissions** ja ruksi **Allow GitHub Actions to create and approve pull requests** (ilman sitä kohdetietojen ajo ei voi avata pull requestia).
3. Pages: Settings → Pages → Source: *Deploy from a branch*, haara `main`, kansio `/ (root)`. Aukiolojen commit päivittää sivuston automaattisesti.

**Käsin ajo:** Actions → Päivitä aukiolot (tai Tarkista kohdetiedot, Kausitarkistus) → Run workflow. Komentorivillä `gh workflow run update-hours.yml`, `gh workflow run update-sources.yml` tai `gh workflow run season-check.yml`. Kausitarkistuksen voi ajaa myös paikallisesti: `python3 tools/season-check.py` (lisäksi `--date 2027-04-01` muulle päivälle, `--holidays` loma-ajat, `--no-fetch` ilman sivuhakuja).

**Jos GitHub on pysäyttänyt ajastuksen:** julkisessa repositoriossa ajastetut työt kytketään pois, jos repositoriossa ei ole ollut toimintaa 60 päivään (Actions-välilehdellä näkyy ilmoitus). Avaa Actions → työ → **Enable workflow** (tai `gh workflow enable update-hours.yml`) ja aja se kerran käsin. Myös Lähteet-sivun huomautus "Aukiolojen päivitys on myöhässä" kertoo, että ajo ei ole kulkenut.

**Pois kytkentä:** Actions → työ → ⋯ → Disable workflow, tai `gh workflow disable update-hours.yml`. Pysyvästi: poista tiedosto.

### Päivitysrytmi

| Mitä | Milloin | Miten |
|---|---|---|
| Tapahtumat (Linked Events), sää, liikuntapaikkojen tila (palvelukartta), veden lämpötila | Sivua avattaessa ja sivun ollessa auki ajastimella; kun sovellus tuodaan takaisin esiin ja tiedot ovat yli 15 min vanhoja | Selain hakee livenä; piilossa oleva sivu ei hae |
| Aukioloajat (`data/hours.json`) | Joka yö 3.17 (kesäaikaa); sivulla lisäksi päivän vaihtuessa | Päivitä aukiolot -ajo commitoi; sovellus lataa tiedoston uudelleen, kun päivä vaihtuu |
| Valittu aika (Nyt / Tänään …) | Päivän vaihtuessa | Palautuu oletukseen, ellei aikaa ole valittu itse samana päivänä |
| Kohdetiedot (nimi, osoite, verkkosivu …) | Kuun 1. päivä 4.23 | Tarkista kohdetiedot -ajo avaa pull requestin eroista; korjaukset käsin |
| Kaudet, sulut ja huomiot (`season`, `opens`, `closedUntil`, `notes`) | 1.2., 1.4., 1.8., 1.10. klo 5.11 | Kausitarkistus-ajo avaa issuen; korjaukset käsin tai agentilla |
| Koulujen loma-ajat (`HOLIDAYS`) | Huhtikuun kausitarkistuksessa | Issue kertoo, onko seuraava lukuvuosi julkaistu lähteissä |
| Ursan näytökset, kausirajat, vanhenevat huomiot, viikko-ohjelmat, kesälounas, vanhat hinnat | Maanantaisin 7.29 | Kausivahti-ajo avaa issuen vain, jos jotain löytyy; korjaukset käsin tai agentilla |
| Vantaan tapahtumat (`VANTAA_EVENTS`) | Maanantaisin 7.05 | Tapahtumavahti-ajo hakee Vantaan kalenterista lasten ja perheiden tapahtumat ja avaa pull requestin, jos lista muuttui; samalla se tarkistaa Helsingin ja Espoon rajapinnat |
| Lomaohjelmat (`HOLIDAY_ORGS`) | Maanantaisin 6.41 | Lomavahti-ajo etsii uutisista ja lomasivuilta uusia lasten lomaohjelmia ja avaa issuen vain, jos uutta löytyy; lisäykset käsin tai agentilla |

**Kun kausitarkistus-issue tulee:** kopioi issuen sisältö agentille (esim. Claude Code tässä repositoriossa) ja pyydä: "Päivitä data/items.js:n kohteet tämän kausitarkistuksen löydösten perusteella. Tarkista jokainen kohta kohteen sivulta, älä keksi tietoja: jos sivulla ei ole uutta tietoa, jätä kohde ennalleen ja kerro se. Poista vanhentuneet notes-huomiot ja päivitä season/opens/closedUntil vain sivulla näkyvän tiedon mukaan. Tee yksi commit ja listaa muutokset." Ruksi issuen kohdat sitä mukaa kuin ne on käsitelty ja sulje issue lopuksi, jotta seuraava ajo avaa uuden.

**Kun lomavahti-issue tulee:** anna issue agentille ja pyydä: "Käy läpi tämän lomavahti-issuen linkit. Lisää data/culture.js:n HOLIDAY_ORGS-vinkkeihin vain lapsille sopivat lomaohjelmat, jotka ovat yhä tulossa, ja merkitse päivätyt tiedot notes-huomioiksi until-päivällä. Älä keksi tietoja, ja poista vinkit, joiden ainoa lähde on mennyt loma." Lomavahti ei näe sivuja, jotka latautuvat vain JavaScriptillä (Helsingin seurakunnat sekä Tampereen ja Turun kaupunkien uutislistat), joten tarkista ne käsin ennen lomia.

Selaimet eivät salli tiedoston lataamista, kun `index.html` avataan suoraan levyltä (`file://`). Aukiolot näkyvät, kun sivu avataan verkkopalvelimelta, esimerkiksi `python3 -m http.server` projektikansiossa ja osoite http://localhost:8000/. Ilman palvelinta sovellus toimii muuten normaalisti.

**Uimarantojen veden lämpötila** haetaan livenä UiRaS-avoimesta datasta (Forum Virium Helsinki, CC BY 4.0), kun verkkoyhteys on käytössä. Mukana ovat Hietaranta (anturi Hietaniemi) ja Uunisaaren ranta (anturi Uunisaari); jos anturi ei raportoi tai haku epäonnistuu, sovellus kertoo sen. **Sinilevätilanteelle** ei ole käytössä avointa rajapintaa, joten sovellus ei väitä mitään tilanteesta vaan linkittää viralliseen lähteeseen (Helsingin uimaveden laatu ja sinilevät, Ulkoliikunta.fi).
