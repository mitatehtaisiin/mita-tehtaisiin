# Lasten tapahtumat ja perheen paikat

## Projektitiedostot
- `index.html` — nykyinen mobiiliprototyyppi: neljä välilehteä, haku, poistettavat suodatinchipit, Lista/Kartta-toggle, vedettävä alapaneeli, tiedot sheetinä (reitti ja liput kolmantena tasona) sekä Profiilin alasivut.
- `NAVIGATION.md` — navigaatiokaavio, perustelut, vaatimusten toteutus ja neljä käyttäjätestitehtävää.
- `BRIEF.md` — tavoite, käyttäjätarve ja prototyyppipolku.
- `DESIGN.md` — nykyinen visuaalinen suunta.
- `wireframes.html` — kolme vaihtoehtoista rautalankapolkua.
- `archive/` — aiemmat versiot vertailua varten: `index-v1.html`–`index-v3.html`, ensimmäinen visuaalinen suunta `DESIGN-v1.md` sekä erillinen HTML-esimerkki `hello.html`.

## Avaaminen
Avaa `index.html` suoraan selaimessa (esimerkiksi kaksoisnapsauttamalla tiedostoa). Paketteja tai verkkopalvelinta ei tarvita. Mobiilinäkymä on suunniteltu 390 px:n leveydelle; työpöydällä se näkyy puhelinkehyksessä.

Prototyyppi alkaa oletuksena haulla "lähellä minua" ja ajalla "Nyt". Kohteen tiedoissa lähdelinkit avautuvat oikeille verkkosivuille uuteen välilehteen. Kaupungiksi voi valita Helsingin, Espoon, Tampereen tai Turun (sijaintisheetistä tai Profiilista); valinta muistetaan. Kaaviokartat, etäisyydet (demo-lähtöpaikat kussakin kaupungissa), ajat, Google-arviot ja lähdevertailu ovat esimerkkisisältöä, ja reittitoiminto on simuloitu. Tallennetut, lasten iät ja valittu kaupunki säilyvät vain tässä selaimessa. Muiden kaupunkien tallennetut näkyvät Tallennetuissa kaupungin nimellä.

**Luonto ja retket, ideat, uimapaikkojen tyypit ja perheen hinta.** Löydä-näkymän Ideoita tekemiseen -rivi (esim. 🌭 Makkaranpaisto) suodattaa sopivat kohteet. Uimahallit ja kylpylät -kategoriassa voi rajata lastenaltaisiin, liukumäkiin, kylpylöihin tai maauimaloihin. Profiili → Perhe ja budjetti laskee koko perheen hinnan (perheliput huomioiden) ja lisää budjettisuodattimen. ⛴️ Saaret ja veneily -kategoria kertoo lautoista ja vesibusseista (lähtösatama, kausi ja liput). 🚗 Profiilin "Minulla on auto" -valinta painottaa ehdotukset 20 km:n säteelle (ilman autoa 10 km). 🌦️ Aikavalinnat ovat Nyt, Tänään, Huomenna ja Viikonloppu. Jokaisessa näkyy Open-Meteon sääennuste, ja sade tai kylmä nostaa sisäpaikat järjestyksessä ylemmäs. 📅 Helsingin, Vantaan ja Espoon tapahtumat haetaan livenä kaupunkien Linked Events -rajapinnoista (tämä päivä ja viikonloppu); Tampereella ja Turussa tapahtumat ovat vielä esimerkkejä. ⛸️ Liikunta-kategorian luistelukenttien ja latujen kunto haetaan livenä ulkoliikunta.fi:n lähteestä (Helsinki, Espoo, Vantaa). 🌐 EN/FI-painike vaihtaa käyttöliittymän englanniksi. 🇫🇮 Profiili → Juhlat ja perinteet kertoo suomalaisista juhlista. 🎒 Profiili → Lomat ja juhlapyhät näyttää kaupungin koululomat kahdelta lukuvuodelta ja lomaohjelmien järjestäjät. 🔭 Tähtien katselu näyttää Ursan tähtinäytökset, ja seuraava näytös lasketaan laitteen kellosta. Kohteiden hinnat, osoitteet, sijainnit ja aukiolot tarkistettiin verkkolähteistä 21.11.2026, ja aiemmat keksityt esimerkkikohteet korvattiin oikeilla paikoilla. Hinnat, joiden lähde on tarkistettu, näkyvät perheen hintalaskurissa tarkistuspäivän kanssa. Osa tiedoista on yhä varmistamatta. Aukioloajat tulevat Hauki-rajapinnasta ja OpenStreetMapista (katso Aukioloajat alla).

## Kohdetietojen tarkistus avoimista lähteistä

Kohteilla on tunniste, jolla niiden tiedot voi tarkistaa lähteestä:
- `unitId`: pääkaupunkiseudun palvelukartan yksikkö (api.hel.fi/servicemap, CC BY 4.0).
- `osmId`: OpenStreetMap-kohde, esim. `"way/158757914"` (© OpenStreetMapin tekijät, ODbL). Käytössä Tampereella, Turussa ja kohteissa, joille palvelukartasta ei löytynyt varmaa vastinetta.
- `checked`: päivä, jolloin osoite ja sijainti täsmäsivät lähteeseen. Tietonäkymässä näkyy "Tiedot tarkistettu" ja linkki lähteeseen.

Tunnisteet haettiin 6.12.2026: vastine hyväksyttiin vain, jos nimi täsmäsi ja etäisyys nykyisiin koordinaatteihin oli alle 300 m. Kohteet ilman varmaa vastinetta jäivät ilman tunnistetta.

Tuoreet tiedot haetaan skriptillä, joka tulostaa erot raporttina eikä muokkaa `index.html`:ää:

```sh
python3 tools/update-sources.py                    # Markdown-raportti näytölle
python3 tools/update-sources.py > raportti.md      # raportti tiedostoon (edistyminen näkyy näytöllä)
python3 tools/update-sources.py --json erot.json   # lisäksi koneluettava raportti
python3 tools/update-sources.py --only p1,es-k1    # vain valitut kohteet
```

Skripti tarvitsee vain Python 3:n (ei paketteja) ja verkkoyhteyden. Se vertaa osoitetta, sijaintia (raja 150 m) ja nettisivua sekä näyttää lähteen aukiolotiedon käsin verrattavaksi. OpenStreetMap-haut tehdään Nominatimin käyttöehtojen mukaisesti enintään kerran sekunnissa, joten koko ajo kestää muutaman minuutin. Muutokset viedään `index.html`:ään käsin, ja `checked`-päivä päivitetään samalla.

## Lähteet-sivu

Lähteet-sivua ei ylläpidetä käsin. Se kootaan sivua avattaessa:

- Kunkin kaupungin lista on `CITIES[id].sources` (yleiset inspiraatiolähteet) yhdistettynä kaupungin kohteiden `src`-avaimiin. Uuden kohteen lähde tulee sivulle automaattisesti, kun se on kohteen `src`-kentässä ja määritelty `SOURCES`-objektissa.
- Jokainen osoite näkyy sivulla kerran. Kiinteät osiot (tunnisteet, aukioloajat, tapahtumat, koululomat, veden lämpötila, kartta) menevät ensin. Usean kaupungin yhteiset lähteet näkyvät omassa osiossaan, ja vasta sitten tulevat kaupungit.
- Lisää uusi lähde näin: `SOURCES.avain = ["Nimi", "https://…"]` ja avain kohteen `src`-listaan. Jos samalle osoitteelle on jo avain, käytä sitä.

## Jakaminen ja kotinäytölle lisääminen

- `index.html`:n `<head>` sisältää kuvauksen ja Open Graph -tagit (otsikko, kuvaus, esikatselukuva ja osoite). `manifest.webmanifest` ja kansio `icons/` mahdollistavat lisäämisen puhelimen kotinäytölle. Service workeria ei ole, joten sovellus ei toimi ilman verkkoa.
- Täytä julkinen osoite yhteen paikkaan: `const SITE_URL = "https://…/";` `index.html`:n skriptin alussa. Aja sitten `python3 tools/set-site-url.py`, joka kirjoittaa osoitteen `og:url`- ja `og:image`-tageihin. Jakopalvelut eivät aja JavaScriptiä, joten tagien osoitteiden on oltava HTML:ssä valmiina. Sovellus käyttää samaa vakiota kohteiden jakolinkeissä.
- Kuvakkeet ja esikatselukuva on piirretty sovelluksen väreillä SVG:nä (`icons/*.svg`). PNG-versiot (192, 512, maskable 512, apple-touch 180 ja 1200×630) on renderöity niistä selaimella. Jos muutat SVG:tä, renderöi PNG:t uudelleen.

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

### Päivittäinen ajo (GitHub Actions)

Työ `.github/workflows/update-hours.yml` ajaa skriptin joka yö klo 3.15 UTC ja commitoi `data/hours.json`:n vain, jos aukiolot muuttuivat. Hakuaikaa ei lasketa muutokseksi. Tiedosto päivitetään kuitenkin viimeistään viiden päivän välein, jotta se ei vanhene (sovellus hylkää yli 10 päivää vanhan). Työ ei muokkaa `index.html`:ää; jos se muuttuisi, työ keskeytyy. Ajon raportti, myös OpenStreetMap-merkinnät, joita ei muunnettu, näkyy ajon yhteenvedossa (Summary).

GitHub ajaa ajastetut työt vain oletushaarassa (`main`), joten työ alkaa toimia, kun tiedosto on yhdistetty mainiin.

- **Käsin ajo:** GitHubissa Actions → Päivitä aukiolot → Run workflow. Komentorivillä: `gh workflow run update-hours.yml`.
- **Pois kytkentä:** Actions → Päivitä aukiolot → ⋯ → Disable workflow, tai `gh workflow disable update-hours.yml` (takaisin: `gh workflow enable update-hours.yml`). Pysyvästi: poista tiedosto `.github/workflows/update-hours.yml`.
- Työ tarvitsee kirjoitusoikeuden repositorioon (`permissions: contents: write`). Jos organisaatio rajoittaa Actionsin oikeuksia, salli se kohdasta Settings → Actions → General → Workflow permissions.

Selaimet eivät salli tiedoston lataamista, kun `index.html` avataan suoraan levyltä (`file://`). Aukiolot näkyvät, kun sivu avataan verkkopalvelimelta, esimerkiksi `python3 -m http.server` projektikansiossa ja osoite http://localhost:8000/. Ilman palvelinta sovellus toimii muuten normaalisti.

**Uimarantojen veden lämpötila** haetaan livenä UiRaS-avoimesta datasta (Forum Virium Helsinki, CC BY 4.0), kun verkkoyhteys on käytössä. Mukana ovat Hietaranta (anturi Hietaniemi) ja Uunisaaren ranta (anturi Uunisaari); jos anturi ei raportoi tai haku epäonnistuu, sovellus kertoo sen. **Sinilevätilanteelle** ei ole käytössä avointa rajapintaa, joten sovellus ei väitä mitään tilanteesta vaan linkittää viralliseen lähteeseen (Helsingin uimaveden laatu ja sinilevät, Ulkoliikunta.fi).
