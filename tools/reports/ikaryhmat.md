# Ikäryhmät: uusi ikämalli (vaihe A, 8.12.2026)

Jokaisella kiinteällä kohteella (`data/items.js`, 409) ja idealla (`data/ideas.js`, 34) on nyt `fit: { g0, g1, g3, g6, g9 }`: 2 = paras, 1 = käy, 0 = ei. Ryhmät ja oletustaulukko ovat `data/config.js`:ssä (`AGE_GROUPS`, `AGE_TEEN`, `FIT_DEFAULTS`, `HEIGHT_AGE`), ryhmien englanninkieliset nimet `data/i18n.js`:ssä. Sovellus ei vielä käytä kenttiä (vaihe B).

| Ryhmä | Ikä | Kuvaus |
|---|---|---|
| g0 Vauva | 0 v | ei kävele; vaunut, hoitopöytä, vauvaohjelma |
| g1 Taapero | 1–2 v | kävelee, ei sääntöjä, päiväunet, aidattu, lyhyt |
| g3 Leikki-ikäinen | 3–5 v | mielikuvitusleikki, 1–2 h, ei lue, pituusrajat |
| g6 Pieni koululainen | 6–8 v | lukee, säännöt, pyöräilee, leikkipuisto kelpaa |
| g9 Varhaisnuori | 9–12 v | haaste ja taito, leikkipuisto jo lapsellinen |

## Oletustaulukko

Ensimmäinen osuva rivi antaa oletuksen (g0/g1/g3/g6/g9). Sama taulukko on `FIT_DEFAULTS`-muodossa config.js:ssä live-kohteita varten.

| Alalaji tai kategoria | Fit | Kohteita |
|---|---|---:|
| Uimahalli/kylpylä, lastenallas tai kylpylä | 1/2/2/2/2 | 29 |
| Uimahalli, ei lastenallasta | 0/1/1/2/2 | 10 |
| Vesipuisto (huvipuisto, lastenallas) | 1/2/2/2/2 | 1 |
| Leikkipuisto (ohjattu, helmi tai muu) | 1/2/2/2/1 | 104 |
| Pumptrack, BMX, skeittipuisto | 0/0/1/2/2 | 9 |
| Frisbeegolf | 0/0/1/2/2 | 7 |
| Luistelu | 0/1/2/2/2 | 5 |
| Hiihto | 0/1/2/2/2 | 2 |
| Lajikokeilu, perheliikunta | 0/1/2/2/1 | 8 |
| Muu liikunta | 0/1/2/2/2 | 1 |
| Pulkkamäki | 0/1/2/2/2 | 12 |
| Ulkoilukeskus | 1/2/2/2/2 | 5 |
| Luonto ja retket | 1/1/2/2/2 | 52 |
| Uimaranta | 1/2/2/2/2 | 29 |
| Kirjasto, kulttuuritalo | 1/2/2/2/2 | 19 |
| Lapsille tehty museo, lastenkulttuurikeskus | 1/2/2/2/1 | 15 |
| Taidemuseo | 1/1/1/2/2 | 6 |
| Historia ja tekniikka | 1/1/1/2/2 | 17 |
| Eläintarha, akvaario | 1/2/2/2/2 | 3 |
| Kotieläintila | 1/2/2/2/1 | 11 |
| Laidunlampaat | 1/2/2/1/1 | 2 |
| Vauva- ja taaperotila (perhetalo, leikkihuone; best ≤ 5 v) | 2/2/1/0/0 | 5 |
| Sisäleikkipuisto | 1/2/2/2/1 | 11 |
| Huvipuisto, seikkailu, trampoliinipuisto | 0/1/2/2/2 | 16 |
| Saaret ja veneily | 1/2/2/2/2 | 8 |
| Näköalat ja kaupunkiretket | 1/1/2/2/2 | 18 |
| Tähtinäytös (tapahtuma) | 0/0/1/2/2 | 4 |

Taulukon perusteet: leikkipuisto ohjeen esimerkin mukaan (1/2/2/2/1), pumptrack 0/0/1/2/2. Vauvaohjelma (2/0/0/0/0) ei ole kiinteä kohde; se tulee tapahtumille nimen tai rajapinnan iästä ja idealle *Vauvojen aamupäivä leikkipuistossa* ohjekortin iästä (0–2 v → 2/2/0/0/0).

Poikkeuksia oletuksesta 84 kohdetta. Ne perustuvat kohteen omaan ikäsuositukseen, pituusrajaan tai kuvaukseen (lähteen sanamuoto) tai aiempaan, ei-arvattuun best-ikään:

| id | Kohde | Fit | Peruste |
|---|---|---|---|
| x3 | Sea Life Helsinki | 1/2/2/2/1 | lähteen mukaan vanhemmat kehuvat taaperoille hyväksi; ohjeen esimerkki isommalle lapsellisesta kohteesta (lisätty vaiheessa B, ennen eläintarhan oletus 1/2/2/2/2) |
| p6 | Luonnontieteellinen museo | 1/1/2/2/2 | dinosaurukset ja eläinnäyttelyt, aiempi best 3–12 v |
| a1 | Fallkullan kotieläintila | 1/2/2/2/2 | koululomilla navettatyöpäiviä ja leirejä 9–17-vuotiaille |
| sp1 | Liikuntahulinat | 0/2/2/2/1 | aiempi best 1–10 v |
| x2 | Tiedekeskus Heureka | 1/1/2/2/2 | tiedekeskus, aiempi best 5–14 v: 9–12 v paras |
| x4 | Linnanmäki | 1/1/2/2/2 | alle 3 v ilmaiseksi, laitteita kaikenikäisille; laitekohtaiset pituusrajat |
| x10 | Seikkailupuisto Korkee Mustikkamaa | 0/0/2/2/2 · minHeight 90 | lasten radat 90 cm:stä, seikkailuradat 120 cm:stä |
| x11 | Seikkailupuisto Korkee Paloheinä | 0/0/2/2/2 · minHeight 90 | lasten radat 90 cm:stä, seikkailuradat 120 cm:stä |
| x12 | Laguunin vesipuisto Mustikkamaa | 0/0/0/2/2 · minAge 6 | yli 6-vuotiaille uimataitoisille |
| x13 | Natura Viva Vuosaaren melontakeskus | 0/0/1/2/2 | melonta, aiempi pääsyikä 4 v |
| x17 | Palomuseo | 1/1/2/2/1 | aiempi best 3–10 v |
| x20 | Suvilahden graffitiaita ja skeittipuisto | 0/0/1/2/2 | graffitiaita ja DIY-skeittipuisto |
| x22 | Brygan kattopuisto REDI | 1/2/2/2/1 | katolla leikki- ja kiipeilypaikka (kuten leikkipuisto) |
| lp-s1 | Hiirisuon asukaspuisto | 1/2/2/1/0 | Espoon asukaspuisto: pääsy 0–8 v, ohjattua toimintaa alle kouluikäisille |
| lp-s2 | Järvenperän asukaspuisto | 1/2/2/1/0 | Espoon asukaspuisto: pääsy 0–8 v, ohjattua toimintaa alle kouluikäisille |
| lp-s3 | Karakallion asukaspuisto | 1/2/2/1/0 | Espoon asukaspuisto: pääsy 0–8 v, ohjattua toimintaa alle kouluikäisille |
| lp-s4 | Kivenlahden asukaspuisto | 1/2/2/1/0 | Espoon asukaspuisto: pääsy 0–8 v, ohjattua toimintaa alle kouluikäisille |
| lp-s5 | Kylätalo Palttinan asukaspuisto | 1/2/2/1/0 | Espoon asukaspuisto: pääsy 0–8 v, ohjattua toimintaa alle kouluikäisille |
| lp-s6 | Latokasken asukaspuisto | 1/2/2/1/0 | Espoon asukaspuisto: pääsy 0–8 v, ohjattua toimintaa alle kouluikäisille |
| lp-s7 | Leikkipuisto Piika | 2/2/2/2/1 | ohjattu leikkipuisto, jossa toimintaa vauvaperheille |
| lp-s8 | Leikkipuisto Rusettipuisto | 2/2/2/2/1 | ohjattu leikkipuisto, vauvaperheille vertaisryhmiä |
| lp-s12 | Leppävaaran asukaspuisto | 1/2/2/1/0 | Espoon asukaspuisto: pääsy 0–8 v, ohjattua toimintaa alle kouluikäisille |
| lp-s13 | Mankkaan asukaspuisto | 2/2/2/1/0 | Espoon asukaspuisto (pääsy 0–8 v), vauvatreffejä |
| lp-s14 | Olarin asukaspuisto | 1/2/2/1/0 | Espoon asukaspuisto: pääsy 0–8 v, ohjattua toimintaa alle kouluikäisille |
| lp-s15 | Perkkaan asukaspuisto | 1/2/2/1/0 | Espoon asukaspuisto: pääsy 0–8 v, ohjattua toimintaa alle kouluikäisille |
| lp-s16 | Pisan asukaspuisto | 1/2/2/1/0 | Espoon asukaspuisto: pääsy 0–8 v, ohjattua toimintaa alle kouluikäisille |
| lp-s17 | Viherkallion asukaspuisto | 1/2/2/1/0 | Espoon asukaspuisto: pääsy 0–8 v, ohjattua toimintaa alle kouluikäisille |
| x36 | SkyWheel Helsinki | 1/1/2/2/2 | maailmanpyörä, alle 3 v ilmaiseksi: vauvakin pääsee kyytiin |
| sl1 | Tähtitorninvuoren pulkkamäki | 0/1/2/2/1 | lähteen best 3–10 v, pääsy 2–12 v |
| sl3 | Olarin pulkkamäki | 0/1/2/2/1 | lähteen best 3–10 v, pääsy 2–12 v |
| sl4 | Matinkylän jätemäki | 0/1/2/2/1 | lähteen best 3–10 v, pääsy 2–12 v |
| sl5 | Oittaan pulkkamäki | 0/1/2/2/1 | lähteen best 3–10 v, pääsy 2–12 v |
| sl6 | Leppävaaran pulkkamäki | 0/1/2/2/1 | lähteen best 3–10 v, pääsy 2–12 v |
| sl7 | Kuusijärven pulkkamäki | 0/1/2/2/1 | lähteen best 3–10 v, pääsy 2–12 v |
| v12 | Kartanonkosken liikuntapuisto | 0/1/2/2/2 | skeittipuisto, multigolf ja talvella tekojää luistelutukineen |
| tf-1 | Mini-Tali, Talin puttirata | 0/1/2/2/2 | lyhyt puttirata (6 väylää, 186 m) |
| es-k6 | Pähkinäpolku | 0/1/1/2/2 | kierros 2–4 h, portaita ja jyrkkiä kohtia, ei rattaille |
| es-k8 | Kaarniaispolku | 0/0/1/2/2 | "polku sopii kouluikäisille", ei rattaille |
| es-k10 | Asukaspuisto Veikonvintti | 2/2/2/1/0 | asukaspuisto, lähteen best 0–6 v |
| hm1-1 | Alakivenpuisto | 0/0/1/2/2 | kuntoportaat (idean ikä 5–12 v) |
| hm1-2 | Albertin olohuone | 2/2/0/0/0 | vauvojen ja taaperoiden kohtaamispaikka (best 0–3 v, ei laajennusta ylöspäin) |
| hm1-3 | Alppikylänhuippu | 0/0/1/2/2 | kuntoportaat (idean ikä 5–12 v) |
| hm1-5 | Amos Rexin kummut, Lasipalatsin aukio | 0/1/2/2/1 | betonikummut, joilla lapset kiipeilevät; ikää ei mainita |
| hm1-7 | Annantalo | 1/1/2/2/2 | lasten ja nuorten kulttuurikeskus, aiempi best 3–15 v |
| h-lk1 | Lasten liikennekaupunki | 0/1/2/2/1 | liikennekaupunki, aiempi best 4–10 v |
| h-n1 | Pihlajamäen nuorisopuisto | 0/1/2/2/2 | keinupuisto pienille, skeittipuisto, pumptrack ja frisbeegolf isommille |
| h-n3 | Luuppi skeittihalli | 0/0/1/2/2 | skeittihalli, aiempi best 7–15 v |
| hm2-15 | Pirkkolan Plotti | 1/2/2/1/0 | Plotti on kahluuallas (idean ikä 1–7 v) |
| hm3-5 | Talin esteetön perhepolku | 2/2/2/2/2 | esteetön perhepolku, lähteen best 0–15 v |
| hm3-6 | Tekniikan museo | 1/1/2/2/2 | tekniikan museo, aiempi best 5–14 v |
| hp3-10 | Perhetalo Kajuutta | 2/2/2/0/0 | ohjattuja tuokioita vauva-, taapero- ja leikki-ikäisille |
| hp3-12 | Leikkipuisto Trumpetti | 2/2/2/2/1 | ohjattu leikkipuisto, toimintaa vauvaperheille |
| hp3-13 | Leikkipuisto Tullinpuomi | 2/2/2/2/1 | ohjattu leikkipuisto, toimintaa vauvaperheille |
| pk2-3 | Lemmenlaakson lehdon luonnonsuojelualue | 0/0/1/2/2 | 5,7 km luontopolku; ikää ei mainita |
| pk2-6 | Leppävaaran urheilupuiston Angry Birds -puisto | 0/1/2/2/2 | Angry Birds -aktiviteettipuisto, aiempi best 3–12 v |
| pk2-11 | Pilvijärven luontopolku | 0/0/1/2/2 | 10 km luontopolku; ikää ei mainita |
| pk2-14 | Punaisen sulan salaisuus -lasten luontopolku | 1/2/2/2/1 | lasten luontopolku, opastaulut pienille lapsille |
| pk3-1 | Seikkailupuisto Zippy | 0/1/2/2/2 | lastenradat alle 120 cm pituisille, pienimmille verkkoseikkailu |
| tku-2 | Biologinen museo | 1/1/2/2/2 | dioraamat, aiempi best 2–12 v |
| tku-6 | Vesipuisto JukuPark Turku | 1/2/2/2/2 | Merirosvosaari 40 cm pienille, liukumäkiä isommille (osa 120 cm:stä) |
| tre-2 | Flowpark Varala | 0/0/1/2/2 | helpoille radoille 120 cm, kaksi rataa pituusrajattomia |
| tre-4 | Irti Maasta Tampere | 0/0/1/2/2 | suositusikä 5 v |
| tre-5 | Iso-Vilusen skeittipuisto | 0/0/1/2/2 | skeittipuisto |
| tre-6 | Liikennepuisto | 0/0/1/2/2 | polkuautot 6–12-vuotiaille (4–5 v erikseen) |
| tre-8 | Luolaseikkailu Tampere | 0/0/1/2/2 | suositusikä 5 v, alle 5 v huoltajan kanssa |
| tre-11 | Poliisimuseo | 1/1/2/2/2 | poliisihaalarit noin 4–12-vuotiaille |
| es-k13 | Asukaspuisto Fyyri | 1/2/2/1/0 | Espoon asukaspuisto: pääsy 0–6 v, ohjattua toimintaa alle kouluikäisille |
| es-p6 | Tapiolan asukaspuisto | 1/2/2/1/0 | Espoon asukaspuisto: pääsy 0–8 v, ohjattua toimintaa alle kouluikäisille |
| es-x4 | Mauri Kunnas -näyttely | 1/1/2/2/1 | Mauri Kunnaksen kirjat, aiempi best 3–9 v |
| es-p8 | Angry Birds -puisto, Suurpelto | 0/1/2/2/2 | Angry Birds -aktiviteettipuisto, aiempi best 3–12 v |
| es-p11 | Marketanpuisto | 1/2/2/2/1 | leikkivälineiden näyttelypuisto (kuten leikkipuisto) |
| es-p12 | Matinkylän asukaspuisto | 1/2/2/1/0 | Espoon asukaspuisto: pääsy 0–8 v, ohjattua toimintaa alle kouluikäisille |
| es-p13 | Soukan asukaspuisto | 1/2/2/1/0 | Espoon asukaspuisto: pääsy 0–8 v, ohjattua toimintaa alle kouluikäisille |
| es-p14 | Suvelan asukaspuisto | 1/2/2/1/0 | Espoon asukaspuisto: pääsy 0–8 v, ohjattua toimintaa alle kouluikäisille |
| es-x8 | LeikkiKylä | 1/2/2/1/0 | 1–6-vuotiaiden sisäleikkitila |
| es-sp2 | Leiki ja liiku 5–6-vuotiaille | 0/0/2/2/0 · minAge 5 | 5–6-vuotiaille |
| es-x1 | Laguunin vesipuisto Keilaniemi | 0/0/0/2/2 · minAge 6 | yli 6-vuotiaille uimataitoisille |
| es-x2 | Seikkailupuisto Huippu | 0/0/1/2/2 | alle 120 cm vain yhteislipulla aikuisen kanssa, aiempi best 5–15 v |
| es-x3 | Natura Viva Nuuksion Haukanpesä | 0/0/1/2/2 | melonta, aiempi pääsyikä 4 v |
| ta-p2 | Muumimuseo | 1/1/2/2/1 | aiempi best 3–10 v |
| ta-p4 | Särkänniemi | 1/1/2/2/2 | huvipuisto kuten Linnanmäki |
| ta-sp3 | Perheliikunta Tampereella | 2/2/2/2/1 | perhetemppu ja vauvaperheiden vuorot, aiempi best 0–10 v |
| tu-sp4 | Liikuntamaa ja Lapset liikkeelle | 0/2/2/2/2 | Liikuntamaa 1–12 v, Lapset liikkeelle 5–12 v |
| es-u5 | Keski-Espoon uimahalli | 1/1/2/2/2 | opetusallas 90 cm ja lämmin terapia-allas lapsille |
| es-u6 | Espoonlahden uimahalli | 1/1/2/2/2 | opetusallas pienimmille |

Kovat rajat: `minAge` x12 ja es-x1 Laguuni (6 v), es-sp2 Leiki ja liiku (5 v); `minHeight` x10 ja x11 Korkee (90 cm). Ryhmä, jonka vanhinkin on rajan alla, saa 0. Pituus muutetaan iäksi `HEIGHT_AGE`-taulukolla (kasvukäyrien mediaanin likiarvo), joten 90 cm → 3 v.

## Jakauma

| Ryhmä | Kohteita, paras | Ideoita, paras |
|---|---:|---:|
| Vauva 0 v | 13 | 5 |
| Taapero 1–2 v | 239 | 12 |
| Leikki-ikäinen 3–5 v | 343 | 24 |
| Pieni koululainen 6–8 v | 382 | 25 |
| Varhaisnuori 9–12 v | 252 | 12 |
| Paras vähintään 4 ryhmälle (Koko perheelle) | 100 | 5 |

Vauvoille paras -kohteita on vähän (13), koska useimmat paikat ovat vauvalle "käy": hänelle ne ovat vanhemman retkiä. Pelkän vauvan perheelle näkyvät lisäksi vauvatapahtumat ja ideat (eväsretki, jouluvalot, Tänään tavataan -kahvila, vauvojen aamupäivä, saareen veneellä).

## Epävarmat

Lähteessä ei ole ikäsuositusta, ja oletus voi osua väärin. Fit on oletus tai varovainen arvio.

| id | Kohde | Ehdotettu fit | Miksi epävarma |
|---|---|---|---|
| p7 | Yrjönkadun uimahalli | 0/1/1/2/2 | ei lastenallasta; ikää ei mainita (sopii parhaiten saman sukupuolen aikuisen kanssa) |
| x21 | Teurastamo | 1/1/2/2/2 | piha, riippukeinut ja grillipaikka; ikää ei mainita |
| lp-g2 | Oittaan Angry Birds -puisto | 1/2/2/2/1 | Angry Birds -teema; toisten Angry Birds -puistojen aiempi best 3–12 v, tämän 1–7 v |
| x37 | Allas Pool | 0/1/1/2/2 | ulkouima-allas 27 °C; ikää ei mainita |
| tf-1 | Mini-Tali, Talin puttirata | 0/1/2/2/2 | lyhyt puttirata (6 väylää, 186 m) |
| hm1-5 | Amos Rexin kummut, Lasipalatsin aukio | 0/1/2/2/1 | betonikummut, joilla lapset kiipeilevät; ikää ei mainita |
| h-n4 | Malminkartanon harrastushalli | 0/1/2/2/1 | perjantain perheliikunta; ikää ei mainita (muu toiminta yli 12 v) |
| pk2-3 | Lemmenlaakson lehdon luonnonsuojelualue | 0/0/1/2/2 | 5,7 km luontopolku; ikää ei mainita |
| pk2-6 | Leppävaaran urheilupuiston Angry Birds -puisto | 0/1/2/2/2 | Angry Birds -aktiviteettipuisto, aiempi best 3–12 v |
| pk2-11 | Pilvijärven luontopolku | 0/0/1/2/2 | 10 km luontopolku; ikää ei mainita |
| es-p8 | Angry Birds -puisto, Suurpelto | 0/1/2/2/2 | Angry Birds -aktiviteettipuisto, aiempi best 3–12 v |

## Selvästi erilaiset kuin vanha best-ikä

Vanha best muutettiin ryhmiksi (ryhmä kokonaan välillä → 2, osittain → 1, ei lainkaan → 0); nimen ikäsäännöt (nameBest) otettiin huomioon kuten sovelluksessa. Listassa ovat kohteet, joissa jokin ryhmä muuttuu 0 ↔ 2. Useimpien kohteiden vanha best oli arvio (bestGuess, 394/409), yleensä 0–15 v.

| id | Kohde | Vanha best | Vanha → uusi | Syy |
|---|---|---|---|---|
| p4 | Lasten kaupunki | 3–9 v (arvio) | 0/0/2/2/1 → 1/2/2/2/1 | Lapsille tehty museo, lastenkulttuurikeskus |
| p7 | Yrjönkadun uimahalli | 0–15 v (arvio) | 2/2/2/2/2 → 0/1/1/2/2 | ei lastenallasta; ikää ei mainita (sopii parhaiten saman sukupuolen aikuisen kanssa) |
| sp2 | Yleisöluistelu Helsingin jäähallissa | 0–15 v (arvio) | 2/2/2/2/2 → 0/1/2/2/2 | Luistelu |
| lp-s7 | Leikkipuisto Piika | 1–7 v (arvio) | 0/2/2/1/0 → 2/2/2/2/1 | ohjattu leikkipuisto, jossa toimintaa vauvaperheille |
| lp-s8 | Leikkipuisto Rusettipuisto | 1–7 v (arvio) | 0/2/2/1/0 → 2/2/2/2/1 | ohjattu leikkipuisto, vauvaperheille vertaisryhmiä |
| x37 | Allas Pool | 0–15 v (arvio) | 2/2/2/2/2 → 0/1/1/2/2 | ulkouima-allas 27 °C; ikää ei mainita |
| n7 | Paloheinän pulkkamäki | 0–15 v (arvio) | 2/2/2/2/2 → 0/1/2/2/2 | Pulkkamäki |
| v6 | SuperPark Vantaa | 6–15 v (arvio) | 0/0/0/2/2 → 0/1/2/2/2 | Huvipuisto, seikkailu, trampoliinipuisto |
| v12 | Kartanonkosken liikuntapuisto | 0–15 v (arvio) | 2/2/2/2/2 → 0/1/2/2/2 | skeittipuisto, multigolf ja talvella tekojää luistelutukineen |
| tf-1 | Mini-Tali, Talin puttirata | 7–12 v | 0/0/0/1/2 → 0/1/2/2/2 | lyhyt puttirata (6 väylää, 186 m) |
| hm2-2 | Malminkartanonhuippu | 0–15 v (arvio) | 2/2/2/2/2 → 0/1/2/2/2 | Pulkkamäki |
| hm2-15 | Pirkkolan Plotti | 0–15 v (arvio) | 2/2/2/2/2 → 1/2/2/1/0 | Plotti on kahluuallas (idean ikä 1–7 v) |
| hm3-4 | Taivaskallio | 0–15 v (arvio) | 2/2/2/2/2 → 0/1/2/2/2 | Pulkkamäki |
| hp3-12 | Leikkipuisto Trumpetti | 1–7 v (arvio) | 0/2/2/1/0 → 2/2/2/2/1 | ohjattu leikkipuisto, toimintaa vauvaperheille |
| hp3-13 | Leikkipuisto Tullinpuomi | 1–7 v (arvio) | 0/2/2/1/0 → 2/2/2/2/1 | ohjattu leikkipuisto, toimintaa vauvaperheille |
| pk1-12 | Kontulan kelkkapuisto | 0–15 v (arvio) | 2/2/2/2/2 → 0/1/2/2/2 | Pulkkamäki |
| pk3-16 | Westendin alpit | 0–15 v (arvio) | 2/2/2/2/2 → 0/1/2/2/2 | Pulkkamäki |
| tku-9 | Luolavuoren ulkoilualue | 0–15 v (arvio) | 2/2/2/2/2 → 0/1/2/2/2 | Pulkkamäki |
| es-x7 | Duudsonit Activity Park Espoo | 6–15 v (arvio) | 0/0/0/2/2 → 0/1/2/2/2 | Huvipuisto, seikkailu, trampoliinipuisto |
| es-x10 | Matinniityn minigolf | 6–15 v (arvio) | 0/0/0/2/2 → 0/1/2/2/2 | Huvipuisto, seikkailu, trampoliinipuisto |
| es-sp1 | Yleisöluistelu Espoonlahden jäähallissa | 0–15 v (arvio) | 2/2/2/2/2 → 0/1/2/2/2 | Luistelu |
| ta-sp1 | Sorsapuiston tekojää | 0–15 v (arvio) | 2/2/2/2/2 → 0/1/2/2/2 | Luistelu |
| ta-sp2 | Kaupin urheilupuiston ladut | 0–15 v (arvio) | 2/2/2/2/2 → 0/1/2/2/2 | Hiihto |
| tu-sp1 | Impivaara ja Nunnavuoren ladut | 0–15 v (arvio) | 2/2/2/2/2 → 0/1/2/2/2 | Hiihto |
| tu-sp2 | Kupittaan tekojäät ja Luistelumato | 0–15 v (arvio) | 2/2/2/2/2 → 0/1/2/2/2 | Luistelu |
| tu-sp3 | Yleisöluistelu Impivaaran ja Varissuon jäähalleissa | 0–15 v (arvio) | 2/2/2/2/2 → 0/1/2/2/2 | Luistelu |
| tu-p7 | SuperPark Turku | 6–15 v (arvio) | 0/0/0/2/2 → 0/1/2/2/2 | Huvipuisto, seikkailu, trampoliinipuisto |
| h-u2 | Jakomäen uimahalli | 0–15 v (arvio) | 2/2/2/2/2 → 0/1/1/2/2 | Uimahalli, ei lastenallasta |
| h-u9 | Vuosaaren uimahalli | 0–15 v (arvio) | 2/2/2/2/2 → 0/1/1/2/2 | Uimahalli, ei lastenallasta |
| h-u12 | Tikkurilan uimahalli | 0–15 v (arvio) | 2/2/2/2/2 → 0/1/1/2/2 | Uimahalli, ei lastenallasta |
| h-u13 | Martinlaakson uimahalli | 0–15 v (arvio) | 2/2/2/2/2 → 0/1/1/2/2 | Uimahalli, ei lastenallasta |
| h-u14 | Korson uimahalli | 0–15 v (arvio) | 2/2/2/2/2 → 0/1/1/2/2 | Uimahalli, ei lastenallasta |
| tu-u5 | Petreliuksen uimahalli | 0–15 v (arvio) | 2/2/2/2/2 → 0/1/1/2/2 | Uimahalli, ei lastenallasta |

Yhteensä 33 kohdetta.

## 13+ (isompi sisarus)

13+ johdetaan g9:stä. childish13 on oletussäännön mukaan tosi 153 kohteella ja 21 idealla, ja ne putoavat, kun 13+ on valittu. Kohdekohtaisia childish13-poikkeuksia ei tarvittu, joten kenttää ei kirjoitettu dataan (oletus lasketaan). Esimerkkejä: Lasten kaupunki, Leikkipuisto Ruoholahti, Loviseholminpuiston leikkipaikka, Vennynpuiston leikkipaikka, Kruunuvuorenrannan liikuntapuiston leikkipaikka, Leikkipuisto Mellunmäki, Tuhkimonpuiston leikkipaikka, Leikkipuisto Maunula, Töölönlahden puiston leikkipaikka, Koivuhaan lammasaitaus, Nukketeatteri Sampo, Pirkkolan Plotti.

Ryhmittäin:

- Leikkipuisto (ohjattu, helmi tai muu): 78
- poikkeus: 42
- Sisäleikkipuisto: 10
- Kotieläintila: 10
- Lapsille tehty museo, lastenkulttuurikeskus: 9
- Laidunlampaat: 2
- Lajikokeilu, perheliikunta: 1

Ideat: Makkaranpaisto, Luontobingo, Lintutornille, Eläimiä katsomaan, Tähtien katselu, Luistelemaan, Hiihtämään, Lajikokeilu, Lentokoneita katsomaan, Kahluualtaalle, Satutunnille, Junia ja laivoja katsomaan, Taidepajaan, Kotipäivä, Ulkoleikit säällä kuin säällä, Ratikalla tai junilla, Marjaan ja sieneen, Lumilinna ja lumiukko, Lintulauta ja lintujen ruokinta, Tänään tavataan -kahvila, Pulkkamäki.

min13: ei yhtään kohdetta. Sovellus on lapsiperheille, eikä yksikään kiinteä kohde tai idea ole vain 13+ -vuotiaille. Tapahtumista K16- ja K18-tapahtumat jätetään jo nyt pois, ja K13-rajan tapahtumat (min > 12) samoin.

## Poikkeamat ohjeesta

- `childish13`, `min13`, `minAge` ja `minHeight` kirjoitettiin vain kohteisiin, joissa niillä on arvo. childish13:lle ei tullut poikkeuksia, joten se lasketaan oletussäännöstä; min13-kohteita ei ole.
- Ideoiden fit tulee ohjekorttien omasta ikätekstistä (`IDEA_GUIDES[id].age`), koska ideoilla ei ollut ages- tai best-kenttää. Venesaari ja eväsretki ovat ohjekortin mukaan kaikenikäisille.
- Ohjattu leikkipuisto sai g0 = 2 viidessä puistossa (lp-s7, lp-s8, lp-s13, hp3-12, hp3-13), joiden kuvauksessa mainitaan vauvatoimintaa. Muissa ohjeen oletus g0 = 1.
- Espoon asukaspuistot (20) poikkeavat ohjatun leikkipuiston oletuksesta: 1/2/2/1/0, koska niiden pääsyikä on 0–8 v (kaksi 0–6 v) ja lähteen mukaan ohjattu toiminta on alle kouluikäisille.
- Pituusrajan ikä on kasvukäyrien mediaanin likiarvo (`HEIGHT_AGE`), koska lähteet antavat rajan senttimetreinä.

## Vaihe B: perhetestit (8.12.2026)

Paikallinen sivu, Helsinki, lähtöpaikka Rautatientori, 390 px, Kaikki-näkymä, aika Nyt. Tapahtumat ladattiin rajapinnasta ennen laskentaa. Määrä = listan ryhmäotsikoiden summa (kaikki osumat, myös Myöhemmin). Konsoli puhdas kaikissa ajoissa (FI ja EN); GoatCounter-pyynnöt estetty.

### Vain vauva (0)

Kohteita 32 (EN 32). Merkki: 👶 0 v / 👶 0 y. Konsolivirheitä 0.

1. Hyvää joulua, Mikko Mallikas [Ilmainen]
2. Kirjastokerho [Ilmainen]
3. Lasten konsertti - Oodi lapsille [Ilmainen]
4. Nukketeatteri Taiga-Matto esittää: Saunatonttu [Ilmainen]
5. Skidien illat Kallion kirjastossa [Ilmainen]
6. Jamkids joulu [Ilmainen]
7. Leikkipuisto Loru [Ilmainen | Paras 0–2 v]
8. Leikkipuisto Tullinpuomi [Ilmainen | Koko perheelle]
9. Talin esteetön perhepolku [Ilmainen | Koko perheelle]
10. Leikkipuisto Trumpetti [Ilmainen | Koko perheelle]

Ideat: Jouluvaloja katsomaan, Tänään tavataan -kahvila, Vauvojen aamupäivä leikkipuistossa.

### 2 v + 5 v

Kohteita 298 (EN 298). Merkki: 👶 1–2 v, 3–5 v / 👶 1–2 y, 3–5 y. Konsolivirheitä 0.

1. Hyvää joulua, Mikko Mallikas [Ilmainen]
2. Kirjastokerho [Ilmainen]
3. Lasten konsertti - Oodi lapsille [Ilmainen]
4. Nukketeatteri Taiga-Matto esittää: Saunatonttu [Ilmainen]
5. Skidien illat Kallion kirjastossa [Ilmainen]
6. Jamkids joulu [Ilmainen]
7. Oodi [Ilmainen | Koko perheelle]
8. Rikhardinkadun kirjasto [Ilmainen | Koko perheelle]
9. Kallion kirjasto [Ilmainen | Koko perheelle]
10. Kallion uimahalli [6 € | Koko perheelle]

Ideat: Jouluvaloja katsomaan, Lintulauta ja lintujen ruokinta, Luistelemaan, Saareen veneellä, Eväsretki, Eläimiä katsomaan, Lajikokeilu, Satutunnille, Junia ja laivoja katsomaan, Tänään tavataan -kahvila, Pulkkamäki, Lentokoneita katsomaan, Kotipäivä, Ulkoleikit säällä kuin säällä, Ratikalla tai junilla, Lumilinna ja lumiukko, Lähin leikkipaikka.

### 8 v + 12 v

Kohteita 312 (EN 312). Merkki: 👶 6–8 v, 9–12 v / 👶 6–8 y, 9–12 y. Konsolivirheitä 0.

1. Tiistaikerho [Ilmainen | Paras 9–12 v]
2. Oodin läksyhelppi [Ilmainen | Paras 9–12 v]
3. Hyvää joulua, Mikko Mallikas [Ilmainen]
4. Kirjastokerho [Ilmainen]
5. Lasten konsertti - Oodi lapsille [Ilmainen]
6. Nukketeatteri Taiga-Matto esittää: Saunatonttu [Ilmainen]
7. Skidien illat Kallion kirjastossa [Ilmainen]
8. Jamkids joulu [Ilmainen]
9. Brahenkenttä / Tekojääkenttä [Ilmainen | Paras 3–12 v | Uusi]
10. Jätkäsaaren liikuntapuisto / Tekojääkenttä [Ilmainen | Paras 3–12 v | Uusi]

Ideat: Jouluvaloja katsomaan, Lintulauta ja lintujen ruokinta, Luistelemaan, Hiihtämään, Makkaranpaisto, Saareen veneellä, Eväsretki, Lintutornille, Lajikokeilu, Kuntoportaille ja näköalalle, Taidepajaan, Kirjaston pelihylly, Pulkkamäki, Lumilinna ja lumiukko, Lähin leikkipaikka, Geokätköily, Tähtien katselu, Pumptrack – kokeile, Frisbeegolf lasten kanssa, Skeittipuisto potkulaudalla.

### 4 v + 10 v

Kohteita 308 (EN 308). Merkki: 👶 3–5 v, 9–12 v / 👶 3–5 y, 9–12 y. Konsolivirheitä 0.

1. Hyvää joulua, Mikko Mallikas [Ilmainen]
2. Kirjastokerho [Ilmainen]
3. Lasten konsertti - Oodi lapsille [Ilmainen]
4. Nukketeatteri Taiga-Matto esittää: Saunatonttu [Ilmainen]
5. Skidien illat Kallion kirjastossa [Ilmainen]
6. Jamkids joulu [Ilmainen]
7. Brahenkenttä / Tekojääkenttä [Ilmainen | Paras 3–12 v | Uusi]
8. Jätkäsaaren liikuntapuisto / Tekojääkenttä [Ilmainen | Paras 3–12 v | Uusi]
9. Johanneksenkenttä / Tekojääkenttä [Ilmainen | Paras 3–12 v | Uusi]
10. Käpylän liikuntapuisto / Tekojääkaukalo [Ilmainen | Paras 3–12 v | Uusi]

Ideat: Jouluvaloja katsomaan, Lintulauta ja lintujen ruokinta, Luistelemaan, Hiihtämään, Makkaranpaisto, Saareen veneellä, Eväsretki, Lajikokeilu, Kuntoportaille ja näköalalle, Taidepajaan, Kirjaston pelihylly, Pulkkamäki, Lumilinna ja lumiukko, Lähin leikkipaikka, Geokätköily, Pumptrack – kokeile, Frisbeegolf lasten kanssa, Skeittipuisto potkulaudalla.

### 10 v + 13+

Kohteita 178 (EN 178). Merkki: 👶 9–12 v, 13+ / 👶 9–12 y, 13+. Konsolivirheitä 0.

1. Tiistaikerho [Ilmainen | Paras 9–12 v]
2. Oodin läksyhelppi [Ilmainen | Paras 9–12 v]
3. Hyvää joulua, Mikko Mallikas [Ilmainen]
4. Kirjastokerho [Ilmainen]
5. Lasten konsertti - Oodi lapsille [Ilmainen]
6. Nukketeatteri Taiga-Matto esittää: Saunatonttu [Ilmainen]
7. Skidien illat Kallion kirjastossa [Ilmainen]
8. Jamkids joulu [Ilmainen]
9. Brahenkenttä / Tekojääkenttä [Ilmainen | Paras 3–12 v | Uusi]
10. Jätkäsaaren liikuntapuisto / Tekojääkenttä [Ilmainen | Paras 3–12 v | Uusi]

Ideat: Jouluvaloja katsomaan, Saareen veneellä, Eväsretki, Kuntoportaille ja näköalalle, Kirjaston pelihylly, Lähin leikkipaikka, Geokätköily, Pumptrack – kokeile, Frisbeegolf lasten kanssa, Skeittipuisto potkulaudalla.

### Ei valintaa

Kohteita 334 (EN 334). Merkki: 👶 Lisää lapsen ikä / 👶 Add child's age. Konsolivirheitä 0.

1. Hyvää joulua, Mikko Mallikas [Ilmainen]
2. Taidetta taaperoille – Avoin taidetyöpaja 1,5–3-vuotiaille lapsille ja heidän aikuisilleen (FI/ENG) [Ilmainen | Paras 1–2 v]
3. Tiistaikerho [Ilmainen | Paras 9–12 v]
4. Kirjastokerho [Ilmainen]
5. Oodin läksyhelppi [Ilmainen | Paras 9–12 v]
6. Lasten konsertti - Oodi lapsille [Ilmainen]
7. Nukketeatteri Taiga-Matto esittää: Saunatonttu [Ilmainen]
8. Skidien illat Kallion kirjastossa [Ilmainen]
9. Jamkids joulu [Ilmainen]
10. Brahenkenttä / Tekojääkenttä [Ilmainen | Paras 3–12 v | Uusi]

Ideat: Jouluvaloja katsomaan, Lintulauta ja lintujen ruokinta, Luistelemaan, Hiihtämään, Makkaranpaisto, Saareen veneellä, Eväsretki, Luontobingo, Lintutornille, Eläimiä katsomaan, Lajikokeilu, Satutunnille, Junia ja laivoja katsomaan, Kuntoportaille ja näköalalle, Taidepajaan, Kirjaston pelihylly, Tänään tavataan -kahvila, Vauvojen aamupäivä leikkipuistossa, Pulkkamäki, Lentokoneita katsomaan, Kotipäivä, Ulkoleikit säällä kuin säällä, Ratikalla tai junilla, Lumilinna ja lumiukko, Lähin leikkipaikka, Geokätköily, Tähtien katselu, Pumptrack – kokeile, Frisbeegolf lasten kanssa, Skeittipuisto potkulaudalla.

### Tarkistukset

- 8 v + 12 v: koko tuloslistassa (228–229 osumaa ilman Myöhemmin-rajausta) ei ole yhtään kohdetta, jonka g6 tai g9 on 0, eikä yhtään vauva- tai taaperotapahtumaa. Albertin olohuone ja muut vauvatilat puuttuvat.
- 10 v + 13+: Sea Life ja muut childish13-kohteet (leikkipuistot, sisäleikkipuistot, kotieläintilat) puuttuvat.
- Haku ohittaa iät: perheelle 8 v + 12 v haku "Albertin" löytää Albertin olohuoneen.
- Helmet (40 korttia), Kokeile-lajit (pumptrack: "Paras 6–12 v"), ideat, lomasivu (31 merkintää), kartta ja tietonäkymä toimivat FI ja EN. Korkeen tietonäkymä: Vauva Ei, Taapero Ei, 3–12 v Paras, "📏 Pituusraja 90 cm".
- Ensikäynnillä ikäkysely näkyy ryhmävalinnoin, ja Ohita sulkee sen ilman valintaa (ei rajausta).

## Vaihe B: muutokset

- Profiili → Lasten iät, suodattimet ja ensikäynnin kysely käyttävät samaa valintaa: 0 v, 1–2 v, 3–5 v, 6–8 v, 9–12 v ja 13+ (isompi sisarus). Tallennus `pp-agegroups`; vanha `pp-ages` muunnetaan kerran (0–2 → 0 v + 1–2 v, 6–9 → 6–8 v, 10–12 → 9–12 v).
- Sisarussääntö (`ageMatch`): kohde näkyy, jos se on vähintään "käy" jokaiselle valitulle ryhmälle ja "paras" ainakin yhdelle. Järjestys: paras-ryhmien määrä, sitten entinen järjestys (aikaryhmien sisällä). Haku ohittaa iät.
- 13+ johdetaan g9:stä (`groupFit`): childish13 → 0, min13 → näkyy vain 13+:lle. Kovat rajat nollaavat ryhmän, jonka vanhinkin on rajan alla.
- Kortti: "Paras 3–8 v" / "Best for ages 3–8", paras vähintään 4 ryhmälle "Koko perheelle" / "All ages". Tietonäkymässä Ikäryhmät-lohko (rivi ryhmää kohden) ja kovat rajat omalla rivillään.
- Tapahtumat: fit rajapinnan iästä (audience_min_age, audience_max_age), nimen iästä tai ikäsanasta ja avainsanojen ikäsanasta. Ilman niitä ei fitiä eikä merkkiä, ja tapahtuma näkyy kaikille. Live-kohteet (ulkoliikunta.fi:n kentät ja ladut) saavat oletuksen `FIT_DEFAULTS`-taulukosta.
- Poistettu: `ages`, `best` ja `bestGuess` kaikista kohteista, `AGES` ja `AGE_FLEX` (config.js) sekä ageLabel, ageDetail, ageFit, ageFitNote, kidFits, ageKids ja eventBest (app.js). Perheen tarkat iät (Perhe ja budjetti) eivät enää rajaa kohteita; ne vaikuttavat vain lippujen hintaan, kuten sivun ohjeteksti jo kertoi.

### Poikkeamat ohjeesta (vaihe B)

- Pelkkä vauva -merkki on "Paras vauvalle" / "Best for babies", koska "Paras 0 v" luetaan huonosti.
- Avainsanoista käytetään vain nimiä (`include=keywords`). Rajapinnan erillistä audience-kenttää ei haeta, koska hakuun ei lisätty uusia include-parametreja.
- Nimen ikäsääntö korjattiin kahdesta kohdasta, jotta vauva- ja taaperotapahtumat eivät näy isommille: desimaali-ikä ("1,5–3-vuotiaille" → 1–3 v) ja numeroikä rajattuna vauva- tai taaperosanalla ("Taaperotapaaminen yli 1-vuotiaille" → 1–3 v, ennen 1–12 v).
- Sea Life (x3) muutettiin vaiheen A oletuksesta (eläintarha 1/2/2/2/2) arvoon 1/2/2/2/1, koska ohjeen testi nimeää sen lapselliseksi ja lähde suosittelee sitä taaperoille.
- Tapahtumat ilman ikätietoa ovat listan alussa kaikilla perheillä (Alkaa pian -ryhmä alkamisjärjestyksessä). Ohjeen mukaan ne näkyvät kaikille; usean ryhmän perheillä ikätiedolliset paras-tapahtumat järjestyvät niiden edelle.
- Työkaluja (tools/) ei tarkistettu poistettujen kenttien varalta, koska luettavat tiedostot oli rajattu. Sovelluksessa kenttiä ei enää käytetä.
