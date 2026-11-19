# Design direction — Lasten tapahtumat pk-seudulla

## Suunta
**Kartta edellä, lista mukana.** Valitse kaupunki tai nykyinen sijainti, vaihda tapahtumien ja paikkojen välillä ja löydä sopivia kohteita läheltä. Suurilla näytöillä kartta ja tuloslista näkyvät rinnakkain; mobiilissa kartta saa tilan ja tulokset avautuvat selattavana alapaneelina. Valitun tuloksen pitää korostua sekä listassa että kartalla.

Dribbble-referenssistä lainataan vuorovaikutuksen rakennetta: haku ja rajaukset, etäisyyden mukaan järjestetty lähdelista, karttamerkit sekä valitun kohteen tietokortti. Referenssin OutletBuddy-brändiä, logoja, tummaa teemaa tai kauppojen visuaalisia elementtejä ei kopioida.

## Värit
- **Pohja:** lämmin vaalea harmaa `#F5F6F3`; kortit ja paneelit valkoiset `#FFFFFF`.
- **Teksti:** tumma hiilenharmaa `#202B2A`; toissijainen teksti `#5D6966`.
- **Kartta:** hillityt harmaanvihreät sävyt `#E5EAE6`, jotta paikkamerkit ja reitit erottuvat.
- **Valinta ja toiminta:** tumma havunvihreä `#236B55`; valitun kohteen tausta vaalea minttu `#DDF1E8`.
- **Lisäkorostus:** pehmeä laventeli `#EEE8F4` harvoihin toissijaisiin merkkeihin.
- Valittu tila erottuu aina myös reunuksella, painolla tai ikonilla — ei pelkällä värillä. Arviot esitetään neutraalisti lähdemerkinnän kanssa, ilman Google-logon käyttöä.

## Typografia
- Käytä käyttöjärjestelmän sans-serif-fonttia (`system-ui`) ja selkeää, tavallista leikkausta.
- Otsikot lyhyinä ja napakoina; kohteen nimi saa eniten painoa.
- Perusteksti vähintään 16 px, lisätiedot vähintään 14 px ja tunnisteet vähintään 12 px.
- Etäisyys, kellonaika, aukiolo ja hinta esitetään helposti silmäiltävinä tietoina, ei pitkänä tekstinä.

## Välistys ja muodot
- Käytä 4 px:n välistysaskelta: 8 px tiiviisiin ryhmiin, 16 px korttien ja kenttien väliin, 24 px osioiden väliin.
- Korttien sisämarginaali 16 px; suodattimien ja painikkeiden kosketusalue vähintään 44 px.
- Kevyet 1 px reunukset, maltilliset 8–12 px kulmat ja niukka varjostus. Säilytä kartan ja tuloslistan selkeä ero.

## Kuvitus ja kartta
- Kartta on hillitty pohja; korosta valittua kohdetta, etäisyyttä ja tarvittaessa reittiä. Ryhmittele lähekkäiset merkit.
- Käytä paikkakohtaisia valokuvia vain, jos ne ovat saatavilla ja tunnistavat paikan. Muuten käytä yksinkertaisia leikkipuisto-, uimahalli- ja uimarantaikoneita.
- Vältä geneerisiä kuvapankkikuvia lapsista ja koristeellisia taustakuvioita. Paikan käytännön tiedot ovat kuvia tärkeämpiä.

## Toistuvat käyttöliittymäelementit
- Yläreunan kaupunki-/sijaintivalitsin ja hakukenttä.
- **Tapahtumat / Paikat** -vaihto sekä paikkatyypin suodattimet.
- Lähellä-oletus ja selkeät lajittelut, kuten **Etäisyys**, **Arviot** ja tarvittaessa **Auki nyt**.
- Tuloksen kortti: nimi, tyyppi, etäisyys, olennainen aika-/aukiolotieto sekä arvio ja sen lähde silloin kun saatavilla.
- Karttamerkki ja listakortti jakavat saman valitun tilan; kohteen lisätiedot avautuvat mobiilissa alapaneeliin.
- Paikkatiedot, käyttäjäarviot ja viralliset lähteet erotetaan toisistaan näkyvästi. Puuttuvaa tai epävarmaa aukiolo- tai kausitietoa ei esitetä varmana.
