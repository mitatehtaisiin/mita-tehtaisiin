# Design direction v2 — Mitä tehtäisiin?

Lämmin, leikkisä mutta ei lapsellinen mobiilikokemus pienten lasten (0–10 v) vanhemmille, jotka selaavat usein kiireessä toinen käsi vapaana. Edellinen versio on tallessa tiedostoissa `archive/index-v1.html` ja `archive/DESIGN-v1.md`.

## Rakenne
- Yksi näkymä ilman vaiheita: lähtöpaikka ja sää, otsikko ja haku, Nyt · Tänään · Viikonloppuna, isot kategoriakortit, yksi suodatinrivi (Suodattimet-painike + aktiiviset chipit + "Lapsen ikä?" jos ikää ei ole asetettu), tulokset. Pikasuodattimet ja ikä ovat Suodattimet-sheetissä, jotta ensimmäinen tulos näkyy nopeammin; ikä muistetaan.
- Tulosten yläpuolella on tarvittaessa pieni kontekstivihje (sää ja piilotetut kauden ulkopuoliset kohteet). Tulokset ryhmitellään tapahtumiin ja paikkoihin.
- Kartta on oma välilehti: kiinteä kaaviokartta ja sen päälle vedettävä alapaneeli (peek, half, full). Kortti ja karttamerkki jakavat valinnan.
- Alanavigaatio (Löydä · Kartta · Tallennetut · Profiili) sekä tietojen toimintopalkki ovat peukalon ulottuvilla.

## Värit
- Pohja lämmin valkoinen `#FAF7F2`, kortit valkoiset, teksti `#17151F`, toissijainen teksti `#6A6577` (kontrasti yli 5:1).
- Toiminnot ja valitut tilat mustalla (`#17151F`, valkoinen teksti): ajan valinta, pikasuodattimet ja aktiivinen välilehti. Violetti `#5B4BF5` on vain pieni korostus (otsikon liukuväri, linkit, sijaintipiste).
- Kategoriat saavat omat pastellinsa ja liukuvärinsä: tapahtumat koralli, leikkipuistot keltainen, uimahallit taivaansininen, uimarannat persikka, kirjastot laventeli, museot ja eläimet minttu, sisäleikkipaikat vaaleanpunainen. Valittu kategoria saa kirkkaamman täytön ja tumman renkaan; muut tilat erottuvat sävyn ja painon lisäksi selvällä käänteisellä värillä.

## Typografia
- Pyöreähkö sans-serif: `Nunito`, `Avenir Next Rounded`, `SF Pro Rounded`, `ui-rounded`, sitten järjestelmäfontti. Fontteja ei ladata verkosta; Nunito voidaan lisätä paikallisena tiedostona.
- Otsikot 30 px / 800, korttien otsikot 18 px / 800, perusteksti vähintään 15 px, pienimmät tunnisteet 12–13 px.

## Muodot ja välistys
- Kulmat 22–30 px kategorioissa, korteissa ja paneeleissa, pillin muotoiset chipit; kategoriat ovat pyöreäkulmaisia ikonilaattoja.
- Kosketusalueet vähintään 44 px; sivumarginaali 20 px, korttien väli 18 px.
- Ei paksuja reunuksia: erottelu syntyy pehmeistä, kerrostetuista varjoista, hienosta 1 px:n viivasta ja himmeästä lasipinnasta (merkinnät kuvan päällä, kelluva alanavigaatio, kartan suodattimet).

## Kuvitus
- Isot emoji-kollaasit pastellitaustalla toimivat kuvapaikkoina; oikeat valokuvat voi vaihtaa tilalle.
- Karttapinnit värikoodataan kategorian mukaan; käyttäjä näkyy sinisenä pisteenä ja hakusäde katkoviivana.

## Mikrointeraktiot
- Painallus pienentää korttia ja nappeja hetkeksi (jousimainen palautuminen), sydän "pomppaa" tallennettaessa, valittu kategoria täyttyy värillä.
- Tyhjä tila näyttää pienen kuvituksen ja "Nollaa suodattimet" -painikkeen.
- Animaatiot vähenevät, jos laite pyytää vähemmän liikettä.

## Sisältö
- Lyhyttä, lämmintä puhekieltä: "Alkaa 15 min päästä", "🚶 6 min", "Ilmainen".
- Esimerkkidata: Helsingin kohteita (Oodi, Annantalo, Lasten kaupunki, Korkeasaari, Yrjönkadun uimahalli, Hietaranta). Sää, arviot, etäisyydet, ajat ja kartta ovat esimerkkejä.
