# Ohjattujen leikkipuistojen ohjelma

Tarkistettu 7.12.2026. Lähteet:
- hel.fi "Mitä leikkipuistoissa tehdään?": https://www.hel.fi/fi/kasvatus-ja-koulutus/leikkipuisto-ja-perhetalotoiminta/mita-leikkipuistoissa-tehdaan
- espoo.fi uutinen 26.5.2026 "Residents' parks invite you to enjoy summer together": https://www.espoo.fi/en/news/2026/05/residents-parks-invite-you-enjoy-summer-together-wide-range-free-activities-families-children
- espoo.fi Asukaspuistot: https://www.espoo.fi/fi/kasvatus-ja-opetus/varhaiskasvatus/asukaspuistot

## 1. Alakategorian kuvaus: poikkeamat pyynnöstä

Helsinki:
- "Iltapäivisin piha on auki koululaisille" ei vastaa lähdettä. Lähteen mukaan "Leikkipuiston pihalle saa aina tulla leikkimään". Iltapäivätoiminta on 1.–2.-luokkalaisille ja erityisen tuen oppilaille, siihen haetaan, ja se maksaa 100–120 €/kk. Tekstissä lukee nyt: "Pihalle saa aina tulla leikkimään; iltapäivisin monessa puistossa on 1.–2.-luokkalaisten iltapäivätoimintaa, johon haetaan erikseen."
- "Talvella pulkkamäki" jätettiin pois. Lähde ei mainitse pulkkamäkeä, ja sovelluksen 74 ohjatusta puistosta vain 4:llä on pulkkamäki.
- "Kesällä kahluualtaat" muotoon "monessa puistossa on kahluuallas": kahluuallas on datassa 28 puistolla. Lounas on vain kesällä avoinna olevissa puistoissa (ks. kesaruokailu.md).
- Vessasta lähde sanoo "lastenhoitoon sopivat tilat"; sisätilat ja wc:t ovat auki arkisin klo 9–16 (Pienten Helsinki, hel.fi:n kesäuutinen).
- Muu sisältö vastaa lähdettä: maksuton, ei ennakkoilmoittautumista, vauva-aamut, musiikki- ja lorutuokiot, Ilo liikkua -liikunta, pihapuuhat ja puistokohtainen ohjelma puiston omalla sivulla.

Espoo:
- Asukaspuistot ovat auki arkisin klo 8–16, ja pihalla voi leikkiä myös muulloin. Toiminta on maksutonta eikä vaadi ilmoittautumista. Lähde vahvistaa nämä.
- Kesä 2026: Hiirisuo, Järvenperä, Karakallio, Kivenlahti, Kylätalo Palttina, Leppävaara ja Olari olivat kiinni 19.6.–2.8. sekä Perkkaa ja Soukka 27.6.–2.8. Latokaski, Matinkylä, Suvela, Tapiola ja Viherkallio olivat auki koko kesän. Mankkaa ja Pisa olivat remontin vuoksi kiinni koko kesän. "Useimmat kiinni juhannuksen jälkeen" pitää.
- Espoon tekstissä ei ole vauva-aamuja: Espoon sivut eivät mainitse niitä yleisesti, vaan askartelun, leikit, temppuradat ja musiikkihetket. Vauvatreffit ja vauvaryhmät mainitaan yksittäisten puistojen kuvauksissa.
- Pienten koululaisten aamu- ja iltapäivätoiminta on maksullista (välipala), joten se jätettiin pois tekstistä.

## 2. Viikko-ohjelma-linkki

Linkit on haettu Palvelukartan www-kentästä (unit API), ja ne ovat datassa kentässä weekly: 62 / 74 puistoa. Lammelle (hp2-4) ja Isonnevalle (hp1-13) lisättiin unit-id Palvelukartan palvelun 475 listalta: 57117 ja 348.

Www-kenttä puuttuu, joten linkkiä ei ole (12). Näiden Palvelukartan kuvauksessa on espoo.fi-sivun osoite ("Read more in Finnish"), mutta www-kenttä on tyhjä:
- lp-s1 Hiirisuon asukaspuisto (unit-id 64122)
- lp-s2 Järvenperän asukaspuisto (unit-id 64123)
- lp-s3 Karakallion asukaspuisto (unit-id 20324)
- lp-s4 Kivenlahden asukaspuisto (unit-id 20348)
- lp-s5 Kylätalo Palttinan asukaspuisto (unit-id 20378)
- lp-s12 Leppävaaran asukaspuisto (unit-id 20325)
- lp-s13 Mankkaan asukaspuisto (unit-id 20236)
- lp-s15 Perkkaan asukaspuisto (unit-id 20326)
- lp-s16 Pisan asukaspuisto (unit-id 20352)
- lp-s17 Viherkallion asukaspuisto (unit-id 20327)
- es-p12 Matinkylän asukaspuisto (unit-id 20267)
- es-p14 Suvelan asukaspuisto (unit-id 20379)

## 3. Tänään tavataan -kahvila

- Lähteen mukaan kahvila on 16 nimetyssä paikassa, ei kaikissa ohjatuissa puistoissa. Sovelluksessa niitä on 15, koska Perhetalo Sahrami puuttuu sovelluksesta:
  - ma Iso-Antti ja Brahe
  - ti Viiri ja Nuoli
  - ke Lampi, Trumpetti ja Mustakivi (Sahrami ke 13.30–14.30)
  - to Kipinäpuisto, Mellunmäki, Pihlajisto, Ida ja Strömberg
  - pe Rusettipuisto, Maatulli ja Lehdokki
- Kaikki sovelluksen kahvilat ovat klo 10–11. Kentässä cafe on viikonpäivä ja kellonaika.
- Kahvila ei ole vain "monikielisille perheille". Lähteen mukaan se "edistää eri kieli- ja kulttuuritaustaisten perheiden kohtaamista, yhdessä toimimista ja keskustelua suomen kielellä", eli siellä harjoitellaan arkielämän suomea. Mukaan voi tulla myös ilman lasta. Kuvausteksti kertoo tämän, ja EN-nimi on pyynnön mukainen.
- Lähde ei kerro kausirajoituksia, joten idea näkyy pyynnön mukaisesti arkipäivinä eikä kesä–heinäkuussa. Joululoman aikaisia sulkuja (esim. 21.12.–6.1.) idea ei huomioi; puistojen omat huomiot kertovat ne.
- Englanniksi idea on ideoiden kärjessä (topEN). Avatussa kortissa näkyy rivi "☕ Tänään tavataan -kahvila ma klo 10–11".

## 4. Vauvojen aamupäivä leikkipuistossa

- Sovelluksessa ei ollut Vauva-aamu-ideaa, joten idea babypark on uusi. Ikä on 0–2 v (vauvat ja taaperot), ja idea listaa ohjatut puistot, jotka eivät ole pitkään suljettuja.
- Tekstin lähde on hel.fi: vauva-aamu on alle 1-vuotiaille, vauvatreffit köllöttely- ja konttausikäisille ja Ilo liikkua yli 1-vuotiaille vanhemman kanssa. Espoon vauvatreffit ja vauvaryhmät tulevat puistojen Palvelukartta-kuvauksista.
- Lähteen vauvasirkukseen ja vauvahierontaan pitää ilmoittautua, joten niitä ei mainita.

## 5. Lomaviikon huomio

- Huomio "Lomaviikolla osassa puistoista maksutonta lomaohjelmaa, katso puiston sivu." näkyy Helsingin ohjatuissa puistoissa syys- ja talvilomalla. Päivät tulevat HOLIDAYS.helsinki-kalenterista, samasta kuin lomasivulla, ja huomio näkyy loman viimeiseen päivään asti.
- Lähteen mukaan lomatoimintaa on syys-, joulu-, talvi- ja kesälomalla: "osa leikkipuistoista järjestää koululaisille maksutonta päiväleiritoimintaa ja ohjattua loma-aikojen toimintaa". Pyynnön mukaisesti huomio on vain syys- ja talvilomalla.
- Espoon asukaspuistoille huomiota ei lisätty. Espoon lähteiden mukaan "Puistojen koululaistoimintaa ei järjestetä koulujen loma-aikoina", eikä lomaohjelmaa mainita.
