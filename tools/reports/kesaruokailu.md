# Leikkipuistojen maksuton kesäruokailu

Tarkistettu 7.12.2026. Tiedot koskevat kesää 2026. Kesän 2027 tietoja ei ole vielä julkaistu, joten huomiot ja Puistolounas-idea eivät näy ennen kuin LUNCH-taulukko päivitetään (muistutus 1.5.2027, tools/season-check.py).

## Helsinki

Pyynnön lähde https://www.hel.fi/fi/kasvatus-ja-koulutus/leikkipuistot/leikkipuistojen-kesa palauttaa 404. Osoite .../leikkipuisto-ja-perhetalotoiminta/leikkipuistojen-kesa ja englanninkielinen kesäsivu palauttavat 403: sivu on poistettu julkaisusta kesän jälkeen. Lomasivun Kesäloma-osio on tyhjä.

Käytetyt lähteet:
- hel.fi-uutinen "Kahluualtaita ja kavereita – leikkipuistoissa nautitaan kesästä" (julkaistu 1.6.2026, päivitetty 22.9.2026): https://www.hel.fi/fi/uutiset/kahluualtaita-ja-kavereita-leikkipuistoissa-nautitaan-kesasta
  - "Tänä kesänä maksutonta lounasta tarjoillaan alle 16-vuotiaille kaikissa avoimissa leikkipuistoissa 1.6.–7.8.2026 arkisin kello 12.00."
  - "Kesäruokailua varten lapsella on oltava omat ruokailuvälineet mukanaan eli lautanen, muki ja lusikka. Ruokajuomana tarjoillaan vettä."
  - "Kesäruokailua jo 84 vuotta!" Kesä 2026 oli 84. ruokailukesä, joten perinne alkoi 1940-luvulla (EN-tekstin "since the 1940s" pitää).
- Pienten Helsinki, "Leikkipuistojen kesäruokailu 2026" (27.5.2026): https://www.pientenhelsinki.fi/leikkipuistojen-kesaruokailu/. Lähde kertoo puistokohtaiset kesäaukiolot. Ruokailu on vain avoinna olevissa puistoissa, ja ruokaa on rajallisesti. Mukaan tarvitaan "oma syvä lautanen, ruokailuvälineet ja juotavaa".

Poikkeamat pyynnöstä:
- Ruokailu ei ole kaikissa ohjatuissa puistoissa koko kauden. Kesällä 2026 puistot jakautuivat näin:
  - **Koko kesän auki, lounas 1.6.–7.8. (25):** Filpus, Ida, Intia, Iso-Antti, Isonneva, Kannelmäki, Kiikku, Kurranummi, Linja, Linnunrata, Lohikäärmepuisto, Maunula, Mellunmäki, Mustakivi, Mäkitorppa, Nurkka, Orava, Rudolf, Ruoholahti, Taivallahti, Trumpetti, Tuorinniemi, Viikkari, Vähätupa ja Ulvila (auki 1.6.–7.8.).
  - **Auki 1.–26.6., datassa lunchUntil 2026-06-26 (14):** Arabia, Brahe, Etupelto, Kankarepuisto, Kotinummi, Lahnalahti, Laurinniitty, Pihlajisto, Rusthollari, Sanna, Seppä, Strömberg, Torpparinmäki ja Tullinpuomi.
  - **Auki 29.6.–11.8., datassa lunchFrom 2026-06-29 (2):** Lehdokki ja Maasälpä.
  - **Koko kesän kiinni, datassa lunch: false:** Hilleri, Kesanto, Kiiltotähti, Kimmo, Kipinäpuisto, Lampi, Loru, Maatulli, Munkki, Myllynsiipi, Nuoli, Piika, Roihuvuori, Santahamina, Traktori ja Viiri. Kajuutta, Kuutti, Naapuri ja Sahrami ovat samalla listalla, mutta niitä ei ole sovelluksessa.
  - **Rusettipuisto:** ei ole millään kesälistalla, joten datassa lunch: false.
- Kun puisto on auki vain osan kautta, huomiossa lukee "koulujen kesäloman ajan" sijaan puiston oma jakso, esimerkiksi "tässä puistossa 1.6.–26.6.".
- "Koulujen kesäloman ajan" on likimääräinen: lounas alkaa koulujen ensimmäisenä lomapäivänä 1.6. ja päättyy 7.8., vähän ennen koulujen alkua.

## Espoo

Lähteet (luettu 7.12.2026):
- https://www.espoo.fi/en/childcare-and-education/early-childhood-education/residents-parks/free-lunch-espoo-residents-parks
  - "Park lunches will offer free hot meals from 1 to 31 July 2026."
  - Puistot: "Latokaski, Matinkylä, Suvela, Tapiola and Viherkallio residents' parks."
  - "Meals will be served to under 16-year-old park visitors at 11:30. If food is left over, it can be served to other park visitors." Tarjoilu päättyy viimeistään klo 12.30.
  - "Each park will have food for the first 150 people." "Bring your own bowl, spoon, water bottle or cup and a side dish (e.g. bread)." Ilmoittautumista ei tarvita.
  - Lounas on tarkoitettu perheille ja koululaisille, ei lapsiryhmille.
- https://www.espoo.fi/en/news/2026/04/park-lunch-service-continues-july-free-hot-meals-available-five-residents-parks (8.4.2026)
  - "From 1 to 31 July, under 16-year-olds can enjoy a free hot meal at 11:30 on weekdays at five residents' parks."
  - "lunch will be served half an hour earlier this summer, starting at 11:30."
- Suomenkielinen sivu (linkki sovelluksessa): https://www.espoo.fi/fi/kasvatus-ja-opetus/varhaiskasvatus/asukaspuistot/puistoruokailu-espoon-asukaspuistoissa

Poikkeamat: ei poikkeamia. Arkipäivät mainitaan vain uutisessa. Jos ruokaa jää yli, sitä voidaan tarjota myös muille kävijöille. Alle 16-vuotiaiden raja ei siis tarkoita, ettei aikuisille koskaan tarjoilla, joten Espoon EN-tekstistä on jätetty pois "Adults are not served".

Datassa lunch: true on vain viidellä Espoon puistolla: es-p12 Matinkylä, es-p14 Suvela, es-p6 Tapiola, lp-s6 Latokaski ja lp-s17 Viherkallio.

## Toteutus

- index.html LUNCH: kauden alku ja loppu sekä FI- ja EN-tekstit Helsingille ja Espoolle. Ohjatuilla puistoilla on lunch: true/false ja tarvittaessa lunchFrom/lunchUntil.
- Kohteen avatussa kortissa 🍲-huomio näkyy vain ruokailujakson aikana. Huomio lasketaan LUNCH- ja lunch-tiedoista, joten se ei ole kohteen notes-listassa. Näin idea ja huomio käyttävät samaa tietoa, ja keväällä riittää päivittää LUNCH ja puistojen kentät.
- Idea Puistolounas (EN Free park lunch) näkyy vain, kun jossain puistossa on lounas, ja listaa ne puistot. Ohjekortissa on ikä 1–15 v, linkit hel.fi:hin ja espoo.fi:hin sekä Mitä mukaan -lista.
- Muistutus 1.5.2027: tools/season-check.py.
- Vantaalla oli kesällä 2026 oma puistoruokailu (alle 18-vuotiaille, 1.6.–31.7. klo 11–12, seitsemässä paikassa, Pienten Helsingin mukaan). Sovelluksessa ei ole näitä kohteita, joten sitä ei ole lisätty.
