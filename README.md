# Lasten tapahtumat ja perheen paikat

## Projektitiedostot
- `index.html` — nykyinen mobiiliprototyyppi: neljä välilehteä, haku, poistettavat suodatinchipit, Lista/Kartta-toggle, vedettävä alapaneeli, tiedot sheetinä (reitti ja liput kolmantena tasona) sekä Profiilin alasivut.
- `NAVIGATION.md` — navigaatiokaavio, perustelut, vaatimusten toteutus ja kolme käyttäjätestitehtävää.
- `index-v3.html`, `index-v2.html`, `index-v1.html` — aiemmat versiot vertailua varten.
- `BRIEF.md` — tavoite, käyttäjätarve ja prototyyppipolku.
- `DESIGN.md` — nykyinen visuaalinen suunta; `DESIGN-v1.md` on ensimmäinen suunta.
- `wireframes.html` — kolme vaihtoehtoista rautalankapolkua.
- `hello.html` — aiempi erillinen HTML-esimerkki.

## Avaaminen
Avaa `index.html` suoraan selaimessa (esimerkiksi kaksoisnapsauttamalla tiedostoa). Paketteja tai verkkopalvelinta ei tarvita. Mobiilinäkymä on suunniteltu 390 px:n leveydelle; työpöydällä se näkyy puhelinkehyksessä.

Prototyyppi alkaa oletuksena haulla "lähellä minua" ja ajalla "Nyt". Kohteen tiedoissa lähdelinkit avautuvat oikeille verkkosivuille uuteen välilehteen. Kartta, etäisyydet (demo-sijainti: Rautatientori, Helsinki), sää, ajat, Google-arviot ja lähdevertailu ovat esimerkkisisältöä, ja reittitoiminto on simuloitu. Tallennetut ja lasten iät säilyvät vain tässä selaimessa.

**Uimarantojen veden lämpötila** haetaan livenä UiRaS-avoimesta datasta (Forum Virium Helsinki, CC BY 4.0), kun verkkoyhteys on käytössä. Mukana ovat Hietaranta (anturi Hietaniemi) ja Uunisaaren ranta (anturi Uunisaari); jos anturi ei raportoi tai haku epäonnistuu, sovellus kertoo sen. **Sinilevätilanteelle** ei ole käytössä avointa rajapintaa, joten sovellus ei väitä mitään tilanteesta vaan linkittää viralliseen lähteeseen (Helsingin uimaveden laatu ja sinilevät, Ulkoliikunta.fi).
