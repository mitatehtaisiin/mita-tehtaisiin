# Navigaatio — Mitä tehtäisiin?

Navigaatiorakenne, perustelut ja validointitehtävät klikattavalle prototyypille ([index.html](index.html)).

## 1. Navigaatiokaavio (sitemap)

```mermaid
flowchart TD
  APP["Tab bar (aina näkyvissä, aina samassa järjestyksessä)"]
  APP --> FIND["Löydä (taso 1)"]
  APP --> MAP["Kartta (taso 1)"]
  APP --> SAVED["Tallennetut (taso 1)"]
  APP --> PROFILE["Profiili (taso 1)"]

  FIND -- "Lista / Kartta -toggle" --> MAP
  MAP -- "Lista / Kartta -toggle" --> FIND
  FIND -. "sheet" .-> LOC["Kaupunki, lähtöpaikka ja säde"]
  MAP -. "sheet" .-> FLT["Suodattimet ja aika"]

  FIND --> DETAIL["Kohteen tiedot (sheet, taso 2)"]
  MAP --> MSHEET["Tuloslista: bottom sheet<br/>peek · puoli · täysi"]
  MSHEET --> DETAIL
  SAVED --> DETAIL

  DETAIL --> ROUTE["Reitti (taso 3)"]
  DETAIL --> TICKETS["Liput ja hinnat (taso 3)"]

  PROFILE --> FAMILY["Perhe ja budjetti (taso 2)"]
  PROFILE --> HOLIDAYS["Lomat ja juhlapyhät (taso 2)"]
  PROFILE --> CULTURE["Juhlat ja perinteet (taso 2)"]
  PROFILE --> SETTINGS["Asetukset (taso 2)"]
  PROFILE --> LANG["Kieli (taso 2)"]
  PROFILE --> PRIV["Tietosuoja (taso 2)"]
  PROFILE --> FEED["Anna palautetta (taso 2)"]
```

Tekstinä:

```
Löydä
├─ haku · aika (Nyt/Tänään/Viikonloppuna) · kategoriat (ajankohtaiset ensin, muut "＋ Lisää" -painikkeen takana)
├─ Uimahallit ja kylpylät: tyyppirivi (Lastenallas · Liukumäet · Kylpylät · Maauimalat)
├─ Kategoriat sisältävät myös Luonto ja retket sekä Saaret ja veneily
├─ Kaikki / Luonto ja retket: Ideoita tekemiseen -rivi (idea = poistettava suodatin + vinkki)
├─ suodatinrivi: [sheet] Suodattimet (pikasuodattimet, ikä) + aktiiviset suodattimet (poistettavat chipit)
├─ tulokset ryhmissä: Alkaa pian · Auki nyt lähellä
├─ Lista ⇄ Kartta (samat suodattimet)
├─ [sheet] Kaupunki, lähtöpaikka ja säde
└─ Kohteen tiedot [sheet]
    ├─ Reitti            (taso 3, liukuu oikealta)
    └─ Liput ja hinnat   (taso 3, vain maksulliset)
Kartta
├─ kartta + tuloslista bottom sheetinä (peek · puoli · täysi)
├─ [sheet] Suodattimet ja aika
└─ Kohteen tiedot [sheet] → Reitti / Liput
Tallennetut
├─ lista tallennetuista (tyhjä tila: ohjaus takaisin Löydä-näkymään)
└─ Kohteen tiedot [sheet]
Profiili
├─ lasten iät · rattaat · kaupunki ja lähtöpaikka
├─ Perhe ja budjetti (aikuiset, lasten iät, budjetti kerralla)
├─ Koululomat (kaupungin lomat kahdelta lukuvuodelta ja lomaohjelmien järjestäjät; vihje Löydä-listan lopussa, kun loma lähestyy)
├─ Asetukset (tyhjennä tallennetut, ilmoitukset, sijainti)
├─ Kieli
├─ Tietosuoja
└─ Anna palautetta
```

Hierarkia on enintään kolmitasoinen: välilehti (1) → kohteen tiedot (2) → reitti tai liput (3). Profiilissa alasivut ovat tasolla 2.

## 2. Mitä rakenteessa tehtiin ja miksi

- **Neljä tabia, kiinteä järjestys.** Löydä · Kartta · Tallennetut · Profiili vastaavat vanhemman tärkeimpiä tehtäviä (etsi, katso kartalta, palaa suosikkeihin, hallitse omia asetuksia). Tab bar ei liiku eikä piiloudu, joten käyttäjä tietää aina missä on. Se on alareunassa peukalon ulottuvilla.
- **Aktiivinen tila ei nojaa väriin.** Täytetty ikoni, korostusväri ja pehmeä pilleri; ruudunlukija kuulee `tab`, `valittu` ja järjestysnumeron (`role="tablist"`, `aria-selected`).
- **Tila säilyy.** Suodattimet, haku, lähtöpaikka ja lajittelu ovat yhteistä tilaa kaikissa näkymissä; välilehtien skrollaus muistetaan. Aktiivisen tabin napautus skrollaa alkuun (Kartta: paneeli keskikorkeuteen; Profiili: palaa alasivulta juureen).
- **Suodatus ja tulokset samassa näkymässä.** Ei erillistä suodatussivua, joten käyttäjä näkee heti vaikutuksen. Aktiiviset suodattimet näkyvät chippeinä, jotka poistuvat yhdellä napautuksella (+ "Poista kaikki").
- **Lista ja kartta ovat saman haun kaksi näkymää.** Lista/Kartta-toggle on molemmissa näkymissä ja vaihtaa välilehteä. Erillinen kelluva Kartta-painike poistettiin: se oli kolmas reitti samaan paikkaan ja peitti korttien sisältöä.
- **Kohteen tiedot ovat sheet.** Konteksti (lista tai kartta) jää taustalle, eikä käyttäjän tarvitse hukata paikkaansa. Päätoiminnot (Tallenna · Reitti · Jaa) ovat alareunassa, sulkeminen ylhäällä (X).
- **Syvyys kertoo suunnan.** Sheet nousee alhaalta; syvempi taso (reitti, liput, asetusten alasivut) liukuu oikealta ja palaa vasemmalle. Siirtymät ovat 240–280 ms ja lakkaavat, jos käyttäjä on valinnut vähemmän liikettä.
- **Toissijaiset asiat Profiilin alla.** Asetukset, kieli, tietosuoja ja palaute löytyvät Profiilista; ei hampurilaisvalikkoa. Tuhoava toiminto ("Tyhjennä tallennetut") on sivun ylärivillä ja vaatii vahvistuksen.
- **Takaisin on ennustettava.** Näkyvä takaisin-nuoli ylävasemmalla alasivuilla ja X sheeteissä; lisäksi Esc, selaimen/järjestelmän back ja reunapyyhkäisy toimivat samalla tavalla, koska jokainen kerros (sheet, reitti, alasivu) on historiamerkintä. Sheetit sulkee myös pyyhkäisy alas ja taustan napautus.
- **Eleet ovat oikoteitä.** Alapaneelin vedolle on napautettava kahva ja nuolinäppäimet; sheetin pyyhkäisylle on X.

## 3. Vaatimusten toteutus ja rajaukset

| Vaatimus | Tila |
| --- | --- |
| 4 tabia, ikoni + teksti, aina paikallaan | Toteutettu |
| Täytetty ikoni, korostusväri ja pilleri aktiivisessa tabissa | Toteutettu |
| Tabin tila säilyy; aktiivisen tabin napautus alkuun | Toteutettu |
| Haku, aika, kategoriat, chipit; poistettavat aktiiviset suodattimet | Toteutettu |
| Lista/Kartta-toggle, suodattimet säilyvät | Toteutettu |
| Alapaneeli: peek · puoli · täysi; värikoodatut pinnit | Toteutettu |
| Kohteen tiedot sheetinä; Reitti · Tallenna · Jaa alareunassa | Toteutettu (reitti ja jako simuloitu) |
| Taso 3: reitti ja liput | Toteutettu (simuloitu) |
| Tallennetut: tyhjä tila ja ohjaus | Toteutettu |
| Profiili: asetukset, tietosuoja, palaute, kieli | Toteutettu (sisällöt esimerkkejä) |
| Sheetit: X, pyyhkäisy alas, taustan napautus | Toteutettu |
| Takaisin-nuoli, järjestelmän back, Esc | Toteutettu selaimen historialla |
| Safe area -marginaalit | `env(safe-area-inset-*)` käytössä; vahvistettava oikealla laitteella |
| Ruudunlukija, kontrasti, iso fontti | Roolit, tilat ja `rem`-mitoitus käytössä; testattu 150 % koossa, ruudunlukijatesti puuttuu |
| Tab bar piiloon vain kokonäytön tehtävissä | Sheetit peittävät tab barin; erillisiä kokonäytön tehtäviä ei ole vielä |
| Apple HIG ja Material 3 -peruselementit | Yksi mukautuva toteutus: alalaidassa kiinni oleva tab bar, jossa Material-tyylinen aktiivinen pilleri ja iOS-tyylinen himmeä tausta. Alustakohtaisia variantteja ei ole tehty |
| Reunapyyhkäisy (iOS) | Selaimen oma back-ele toimii historian kautta; omaa elettä ei kaapata |

## 4. Käyttäjätestitehtävät rakenteen validointiin

Testi: 5 vanhempaa, mobiili, ääneen ajattelu. Mittarit: onnistuiko, napautusten määrä, aika ja epäröinnit.

1. **Suodatus ja tallennus (Löydä).**
   "Löydä ilmainen sisäpaikka 3-vuotiaalle tänään ja tallenna se."
   Odotettu polku: Löydä → Tänään → Suodattimet (tai "Lapsen ikä?") → Ilmainen + Sisällä + 3–5 v → Näytä → kohde → Tallenna.
   Onnistuu, kun Tallennetut-välilehden merkki näyttää 1 eikä käyttäjä etsi suodattimia muualta. Tavoite: enintään 9 napautusta, alle 60 s. Seurataan: löytääkö käyttäjä pikasuodattimet Suodattimet-painikkeen takaa ja aktiivisten suodattimien poiston ilman ohjeita.

2. **Kartta, sheet ja kolmas taso.**
   "Löydä kartalta lähin leikkipuisto, jonne pääsee rattaiden kanssa, ja katso reittiohjeet. Palaa sitten listaan."
   Odotettu polku: Kartta → Leikkipuistot → Rattaillakin pääsee → pinni → tiedot → Reitti → takaisin → sulje → Lista.
   Onnistuu, kun käyttäjä pääsee Reitti-näkymään ja palaa listaan ilman, että suodattimet katoavat. Seurataan: ymmärtääkö käyttäjä alapaneelin korkeudet, löytyykö Lista/Kartta-toggle ja onko takaisin ennustettava (nuoli, back, pyyhkäisy).

3. **Toissijaiset asiat (Profiili).**
   "Vaihda sovelluksen kieli ruotsiksi ja tyhjennä kaikki tallennetut."
   Odotettu polku: Profiili → Kieli → Svenska → takaisin → Asetukset → Tyhjennä tallennetut → vahvista.
   Onnistuu, kun käyttäjä löytää molemmat Profiilista ilman hampurilaisvalikkoa ja ymmärtää vahvistusvaiheen. Seurataan: löytyykö Kieli ensimmäisellä yrityksellä ja palaako käyttäjä varmasti alasivulta juureen.

4. **Uusi kaupunki.**
   "Olette viikonloppuna Tampereella. Etsi jotain tekemistä sisällä 5-vuotiaalle lauantaille ja tallenna se."
   Odotettu polku: sijaintichippi → Tampere → Valmis → Viikonloppuna → (Suodattimet: Sisällä, 3–5 v) → kohde → Tallenna.
   Onnistuu, kun käyttäjä löytää kaupungin vaihdon ilman ohjeita ja tallentaa tamperelaisen kohteen. Seurataan: etsiikö käyttäjä kaupunkia hausta, sijaintichipistä vai Profiilista; huomaako hän, että tulokset ja kartta vaihtuivat; ja kokeileeko "Muu kaupunki…" -vaihtoehtoa (mitä kaupunkia hän olisi halunnut).
