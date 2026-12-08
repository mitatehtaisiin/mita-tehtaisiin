# Listakortin paikannimi: korjaukset (8.12.2026)

Jatkoa raportille place-muutokset.md. Avatun kortin osoiterivi ({subdistrict}, {district}, {kaupunki}) ei muutu, ja haku löytää kohteen yhä paikannimellä, districtillä ja subdistrictillä, myös kun paikannimi on piilotettu listakortista.

## Säännöt

1. **Nimessä jo paikannimi → pelkkä matka.** Vertailunimet: Paavo-nimet osineen (myös ilman ilmansuuntaetuliitettä), kaikki district- ja subdistrict-arvot, kuntien nimet ja PLACE_NAMES_EXTRA (Oittaa). Vartalo: 7+ kirjaimesta pois 2 viimeistä, 5–6 kirjaimesta 1, vähintään 4 kirjainta. Osuman pitää alkaa sanan alusta. Jos kohde on eri kunnassa kuin lähtöpaikka, kunta näkyy edelleen.
2. **Ilmansuuntaetuliite pois:** Etelä-, Pohjois-, Itä-, Länsi-, Keski-, Taka-, Etu- ja "Itä- ja Keski-". Kaksoisnimestä otetaan ensimmäinen osa.
3. **Postinumeron etuliite (00 Helsinki, 01 Vantaa, 02 Espoo tai Kauniainen) ei vastaa kuntaa:** paikannimenä käytetään districtiä.
4. **PLACE_FIX** on nyt id-pohjainen. "" tarkoittaa pelkkää matkaa.

Sääntö 3 paljasti, että 16 Vantaan kohteelta puuttui kuntatieto, joten sovellus piti niitä helsinkiläisinä. Niille lisättiin muni: "Vantaa": a2, o1, x1, x2, s3, v3, v4, v16, v17, v21, hm1-12, h-u10…h-u14. Ulkoliikunta.fi:n Vantaan ja Kauniaisten kohteet saavat kunnan Palvelukartan municipality-kentästä. Listakortissa näkyy nyt esim. "Myyrmäki, Vantaa" eikä "Myyrmäki, Helsinki".

## Epäluotettavat postinumerot (3)

| kohde | zip | kunta | paikannimi nyt |
|---|---|---|---|
| Tiedekeskus Heureka (x2) | 00750 | Vantaa | Tikkurila |
| Horisontti-näköalatasanne (x24) | 01100 | Helsinki | Vuosaari |
| Salmen ulkoilualue / Latu 6,4 km (lp-53994) | 03300 | Helsinki | – |

## PLACE_FIX (28)

| kohde | paikannimi |
|---|---|
| Pihlajasaari (b3) | (pelkkä matka) |
| Iso Vasikkasaari (es-b1) | (pelkkä matka) |
| Kauniaisten uimahalli (es-u7) | (pelkkä matka) |
| Talomuseo Glims ja kotieläimet (es-a1) | Karvasmäki |
| Kaisaniemen kasvitieteellinen puutarha (x16) | Keskusta |
| Kvartsijuonenpuisto (v9) | Kivistö |
| Leikkipuisto Intia (hp1-11) | Kumpula |
| Vennynpuiston leikkipaikka (x30) | Kuninkaantammi |
| Palettilammen uimaranta (x35) | Kuninkaantammi |
| Gallen-Kallelan Museo, Tarvaspää (es-x9) | Laajalahti |
| Villa Elfvikin luontopolku (es-n1) | Laajalahti |
| Fallkullan kotieläintila (a1) | Malmi |
| Seurasaari (hm3-1) | Meilahti |
| Leikkipuisto Rusettipuisto (lp-s8) | Myllypuro |
| Punaisen sulan salaisuus -lasten luontopolku (pk2-14) | Nuuksio |
| Maahisenkierros (es-n4) | Nuuksio |
| Leikkipuisto Strömberg (hp3-5) | Pitäjänmäki |
| Strömberginpuisto (pk3-7) | Pitäjänmäki |
| Teatterimuseo (x7) | Ruoholahti |
| Leikkipuisto Kotinummi (hp2-1) | Tapanila |
| Leiki ja liiku 5–6-vuotiaille (es-sp2) | Tapiola |
| Hietaranta (p8) | Töölö |
| Skatan 4H-kotieläinpiha (pk3-4) | Uutela |
| Särkkäniemen luonnonsuojelualue (pk3-8) | Uutela |
| Tropicario (x14) | Vallila |
| Tekniikan museo (hm3-6) | Vanhakaupunki |
| Lammassaaren pitkospuut ja lintutorni (n2) | Viikki |
| Kuusiluoto (pk1-16) | Viikki |

## Paikannimi poikkeaa yhä districtistä ja subdistrictistä (56)

| kohde | paikannimi | district | subdistrict | zip |
|---|---|---|---|---|
| Leikkipuisto Brahe (hp1-6) | Alppila | Alppiharju | Harju | 00510 |
| Pirttimäen ulkoilualue (es-o2) | Bemböle | – | – | 02740 |
| Leikkipuisto Rudolf (hp3-1) | Gunillanmäki | Laajasalo | Yliskylä | 00870 |
| Kuusijärven leikkipaikka (lp-g7) | Hakkila | Kuninkaanmäki | – | 01260 |
| Kuusijärven pulkkamäki (sl7) | Hakkila | Kuninkaanmäki | – | 01260 |
| Lastenkulttuurikeskus Pyykkitupa (v24) | Hakunila | Ojanko | – | 01200 |
| Kivinokan esteetön luontopolku (n3) | Herttoniemenranta | Kulosaari | Länsi-Herttoniemi | 00810 |
| Kivinokan uimaranta (pk1-11) | Herttoniemenranta | Kulosaari | Länsi-Herttoniemi | 00810 |
| Harakan luontokeskus (hm1-11) | Kaivopuisto | Suomenlinna | – | 00140 |
| Tähtitorninvuoren pulkkamäki (sl1) | Kaivopuisto | Ullanlinna | – | 00140 |
| Uunisaaren ranta (p9) | Kaivopuisto | Ullanlinna | – | 00140 |
| Luukin ulkoilualue (es-o3) | Kalajärvi | – | – | 02970 |
| Serena-vesipuisto (es-s4) | Kalajärvi | Lahnus | – | 02970 |
| Loviseholminpuiston leikkipaikka (lp-g1) | Kalasatama | Sörnäinen | Sompasaari | 00540 |
| Teurastamo (x21) | Kalasatama | Hermanni | Hermanninmäki | 00580 |
| Allas Pool (x37) | Katajanokka | Kaartinkaupunki | – | 00160 |
| Amos Rex (hm1-4) | Keskusta | Kamppi | – | 00100 |
| Amos Rexin kummut, Lasipalatsin aukio (hm1-5) | Keskusta | Kamppi | – | 00100 |
| Annantalo (hm1-7) | Keskusta | Kamppi | – | 00100 |
| Ateneumin taidemuseo (pk1-7) | Keskusta | Kluuvi | – | 00100 |
| Kaisaniemen kasvitieteellinen puutarha (x16) | Keskusta | Kluuvi | – | 00170 |
| Leikkipuisto Loru (hp2-19) | Keskusta | Kluuvi | – | 00100 |
| Luonnontieteellinen museo (p6) | Keskusta | Etu-Töölö | – | 00100 |
| Nykytaiteen museo Kiasma (hm2-12) | Keskusta | Kluuvi | – | 00100 |
| Oodi (p1) | Keskusta | Kluuvi | – | 00100 |
| Paradox Museum (x8) | Keskusta | Kluuvi | – | 00100 |
| Pohjoismaisen kulttuuripisteen kirjasto (x19) | Keskusta | Kluuvi | – | 00100 |
| Yrjönkadun uimahalli (p7) | Keskusta | Kamppi | – | 00100 |
| Flamingo Spa (s3) | Kirkonkylä | Pakkala | – | 01510 |
| Funpark by Flamingo Spa (v5) | Kirkonkylä | Pakkala | – | 01510 |
| Jumbon kirjasto (v13) | Kirkonkylä | Pakkala | – | 01510 |
| Ombra – soiva valvontatorni (v17) | Kivistö | Keimola | – | 01700 |
| Leikkipuisto Kipinäpuisto (hp1-20) | Kontula | Mellunkylä | Kivikko | 00940 |
| Kalkkikallion luonnonsuojelualue (hm1-12) | Kuusikko | Kuninkaala | – | 01380 |
| Lasten kulttuurikeskus Aurora (es-x11) | Lippajärvi | Järvenperä | – | 02940 |
| Marketanpuisto (es-p11) | Lippajärvi | Högnäs | – | 02940 |
| Leikkipuisto Tullinpuomi (hp3-13) | Meilahti | Laakso | – | 00270 |
| Laguunin vesipuisto Keilaniemi (es-x1) | Otaniemi | Westend | – | 02150 |
| Niskalan arboretum (v20) | Paloheinä | Haltiala | – | 00670 |
| Kuusijärven ulkoilualue (o1) | Päiväkumpu | – | – | 01420 |
| Leikkipuisto Kesanto (hp1-16) | Siltamäki | Suutarila | Töyrynummi | 00740 |
| Hanikan luontopolku (es-n3) | Suvisaaristo | Soukka | Soukanniemi | 02380 |
| Saaristomuseo Pentala (es-b2) | Suvisaaristo | – | – | 02380 |
| Lastentarhamuseo (x18) | Sörnäinen | Alppiharju | Harju | 00500 |
| Kartanonkosken liikuntapuisto (v12) | Tammisto | Pakkala | – | 01520 |
| Ruutinkoski (v21) | Tammisto | Ylästö | – | 01520 |
| Lastenkulttuurikeskus Pessi (v22) | Tikkurila | Jokiniemi | – | 01300 |
| Leikkipaikka Sinirikonpuisto (pk1-3) | Tikkurila | Viertola | – | 01300 |
| Hietaranta (p8) | Töölö | Etu-Töölö | – | 00180 |
| Lasten liikennekaupunki (h-lk1) | Töölö | Laakso | – | 00250 |
| Leikkipuisto Taivallahti (hp3-6) | Töölö | Etu-Töölö | – | 00260 |
| Ratikkamuseo (x5) | Töölö | Taka-Töölö | – | 00250 |
| Stadionin torni (x9) | Töölö | Taka-Töölö | – | 00250 |
| Talvipuutarha (x15) | Töölö | Taka-Töölö | – | 00250 |
| Katrinebergin 4H-kotieläinpiha (a2) | Vantaanpuisto | Piispankylä | – | 01730 |
| Suomen Ilmailumuseo (v4) | Veromiehenkylä | Veromies | – | 01530 |

## Piilotettu säännön 1 takia (138 kiinteää kohdetta)

Osuma = vartalo, joka löytyi nimestä. Silmäile erityisesti kuntien nimet (Helsinki, Vantaa, Espoo): niissä nimi ei kerro kaupunginosaa.

| kohde | osuma | piilotettu paikannimi |
|---|---|---|
| Alppikylänhuippu (hm1-3) | alppi | Jakomäki |
| Angry Birds -puisto, Suurpelto (es-p8) | puisto | Henttaa |
| Annalan huvila ja puisto (hm1-6) | puisto | Toukola |
| Arabianrannan kirjasto (pk1-6) | arabianran | Toukola |
| Artsi – Vantaan taidemuseo (v2) | vanta | Myyrmäki |
| Aurinkolahden uimaranta (hm1-8) | aurinkolah | Aurinkolahti |
| Duudsonit Activity Park Espoo (es-x7) | espo | Matinkylä |
| Espoonlahden pumptrack (tp-4) | espoonlah | Espoonlahti |
| Espoonlahden uimahalli (es-u6) | espoonlah | Espoonlahti |
| Haagan Alppiruusupuisto (hm1-10) | haag | Haaga |
| Hakunilan uimahalli (h-u11) | hakuni | Hakunila |
| Haltialan Siimespolku (pk3-3) | haltia | Paloheinä |
| Haltialan kotieläintila (n5) | haltia | Torpparinmäki |
| Haukilahden uimaranta (es-p5) | haukilah | Haukilahti |
| Helsinki-Vantaan näköalaterassi (x1) | vanta | Veromiehenkylä |
| Ison Kallahden uimaranta (pk1-8) | kallah | Vuosaari |
| Itäkeskuksen uimahalli (s1) | itäkesk | Puotinharju |
| Jakomäen uimahalli (h-u2) | jakomä | Jakomäki |
| Järvenperän asukaspuisto (lp-s2) | järvenpe | Lippajärvi |
| Kaivopuisto (p12) | kaivopuis | Kaivopuisto |
| Kallahdenniemen uimaranta (pk1-9) | kallah | Vuosaari |
| Kallion kirjasto (p3) | kalli | Kallio |
| Kallion uimahalli (h-u5) | kalli | Alppila |
| Kannelmäen pumptrack ja skeittipaikka (tp-7) | kannelmä | Kannelmäki |
| Karakallion asukaspuisto (lp-s3) | karakall | Karakallio |
| Keski-Espoon uimahalli (es-u5) | espo | Espoon Keskus |
| Kivenlahden asukaspuisto (lp-s4) | kivenlah | Espoonlahti |
| Koivuhaan lammasaitaus (v15) | koivuha | Tikkurila |
| Kontulan kelkkapuisto (pk1-12) | kontu | Kontula |
| Kontulan uimahalli (h-u7) | kontu | Kontula |
| Korkeasaari (p5) | korkeasaa | Kulosaari |
| Korson uimahalli (h-u14) | kors | Korso |
| Kruunuvuorenrannan liikuntapuiston leikkipaikka (x31) | kruunuvuorenran | Kruunuvuorenranta |
| Kumpulan koulukasvitarha (h-n2) | kumpu | Käpylä |
| Kumpulan maauimala (pk1-15) | kumpu | Toukola |
| Laajasalon uimaranta (pk1-17) | laajasa | Yliskylä |
| Laguunin vesipuisto Mustikkamaa (x12) | mustikkam | Kulosaari |
| Latokasken asukaspuisto (lp-s6) | latokas | Latokaski |
| Lauttasaaren uimaranta (Kasinonranta) (hm1-14) | lauttasaa | Lauttasaari |
| Leikkipuisto Kannelmäki (hp1-15) | kannelmä | Kannelmäki |
| Leikkipuisto Linja (p11) | linja | Kallio |
| Leikkipuisto Maunula (x34) | maunu | Maunula |
| Leikkipuisto Mellunmäki (x32) | mellunmä | Mellunmäki |
| Leikkipuisto Pihlajisto (hp3-2) | pihlajis | Pihlajamäki |
| Leikkipuisto Roihuvuori (hp2-18) | roihuvuo | Roihuvuori |
| Leikkipuisto Ruoholahti (x28) | ruoholah | Kamppi |
| Leikkipuisto Santahamina (lp-s10) | santahami | Santahamina |
| Leikkipuisto Torpparinmäki (hp3-9) | torpparinmä | Torpparinmäki |
| Leikkipuisto Viikkari (hp3-7) | viikk | Viikki |
| Leo's Espoo Laajalahti (es-p7) | laajalah | Niittykumpu |
| Leo's Espoo Suomenoja (es-x6) | espo | Finnoo |
| Leo's Helsinki Outlet (v19) | helsin | Puistola |
| Leo's Helsinki Tripla (p13) | helsin | Pasila |
| Leo's Helsinki, Roihupelto (pk2-4) | roihupel | Herttoniemi |
| Leppäkorven uimaranta (pk2-5) | leppäkor | Korso |
| Leppävaaran asukaspuisto (lp-s12) | leppävaa | Lintuvaara |
| Leppävaaran maauimala (es-s2) | leppävaa | Leppävaara |
| Leppävaaran pulkkamäki (sl6) | leppävaa | Bemböle |
| Leppävaaran pumptrack (tp-3) | leppävaa | Leppävaara |
| Leppävaaran uimahalli (es-s1) | leppävaa | Leppävaara |
| Leppävaaran urheilupuiston Angry Birds -puisto (pk2-6) | puisto | Leppävaara |
| Malmin kentän pumptrack (tp-2) | malm | Malmi |
| Malmin uimahalli (h-u6) | malm | Malmi |
| Malminiityn frisbeegolfrata (tf-6) | malm | Hiekkaharju |
| Malminkartanon harrastushalli (h-n4) | malminkarta | Konala |
| Malminkartanonhuippu (hm2-2) | malminkarta | Malminkartano |
| Malmitalo (hm2-3) | malm | Malmi |
| Mankkaan asukaspuisto (lp-s13) | mankk | Mankkaa |
| Marjaniemen uimaranta (pk2-7) | marjanie | Itäkeskus |
| Martinlaakson uimahalli (h-u13) | martinlaak | Martinlaakso |
| Matinkylän BMX-rata (tp-6) | matinky | Matinkylä |
| Matinkylän asukaspuisto (es-p12) | matinky | Matinkylä |
| Matinkylän jätemäki (sl4) | matinky | Matinkylä |
| Matinkylän uimahalli (es-p4) | matinky | Matinkylä |
| Matinkylän uimarannan leikkipaikka (lp-g4) | matinky | Matinkylä |
| Maunula-talo (hm2-5) | maunu | Maunula |
| Maunulan maja (Maunulan ulkoilumaja) (hm2-4) | maunu | Metsälä |
| Mini-Tali, Talin puttirata (tf-1) | tali | Reimarla |
| Munkkiniemen frisbeegolfrata (tf-2) | munkkinie | Munkkiniemi |
| Munkkiniemen uimaranta (hm2-8) | munkkinie | Munkkiniemi |
| Mustikkamaan grillipaikat (n1) | mustikkam | Kulosaari |
| Mustikkamaan uimaranta (hm2-10) | mustikkam | Kulosaari |
| Myyrmäen uimahalli (h-u10) | myyrmä | Myyrmäki |
| Natura Viva Nuuksion Haukanpesä (es-x3) | nuuks | Nupuri |
| Natura Viva Vuosaaren melontakeskus (x13) | vuosaa | Vuosaari |
| Nuuksio ja luontokeskus Haltia (es-n2) | nuuks | Nupuri |
| Nuuksion Poropuisto (es-x5) | nuuks | Nupuri |
| Oittaan Angry Birds -puisto (lp-g2) | oitta | Bemböle |
| Oittaan Rantapuiston frisbeegolfrata (tf-4) | oitta | Bemböle |
| Oittaan pulkkamäki (sl5) | oitta | Bemböle |
| Oittaan ulkoilukeskus (es-o1) | oitta | Bemböle |
| Olarin asukaspuisto (lp-s14) | olar | Olari |
| Olarin pulkkamäki (sl3) | olar | Henttaa |
| Paloheinän grillikota (n4) | palohei | Paloheinä |
| Paloheinän pulkkamäki (n7) | palohei | Maunula |
| Perkkaan asukaspuisto (lp-s15) | perkk | Leppävaara |
| Pihlajamäen hiidenkirnut (hm2-14) | pihlajamä | Pihlajamäki |
| Pihlajamäen nuorisopuisto (h-n1) | pihlajamä | Pihlajamäki |
| Pirkkolan Plotti (hm2-15) | pirkko | Maunula |
| Pirkkolan uimahalli (h-u1) | pirkko | Maunula |
| Puotilan uimaranta (hm2-16) | puoti | Puotila |
| Roihuvuoren kirsikkapuisto (hm2-17) | roihuvuo | Herttoniemi |
| Roihuvuoren pumptrack (tp-1) | roihuvuo | Roihuvuori |
| Sea Life Helsinki (x3) | helsin | Alppila |
| Seikkailupuisto Korkee Mustikkamaa (x10) | mustikkam | Kulosaari |
| Seikkailupuisto Korkee Paloheinä (x11) | palohei | Paloheinä |
| Sibeliuksen puiston leikkipaikka (x29) | puisto | Töölö |
| Siikajärven uimaranta (pk3-2) | siikajär | Siikajärvi |
| Siltamäen uimahalli (h-u8) | siltamä | Siltamäki |
| Sinebrychoffin puisto (p10) | puisto | Punavuori |
| SkyWheel Helsinki (x36) | helsin | Katajanokka |
| Storträsk, Sipoonkorven kansallispuisto (pk3-6) | sipo | Hakunila |
| Suomenlinna (b1) | suomenlin | Suomenlinna |
| SuperPark Vantaa (v6) | vanta | Kirkonkylä |
| Suvelan asukaspuisto (es-p14) | suvel | Tuomarila |
| Talin esteetön perhepolku (hm3-5) | tali | Munkkivuori |
| Tammiston luonnonsuojelualue (v16) | tammis | Tammisto |
| Tapaninvainion uimaranta (pk3-11) | tapani | Tapaninvainio |
| Tapiolan asukaspuisto (es-p6) | tapio | Tapiola |
| Tapiolan kirjasto (es-p1) | tapio | Tapiola |
| Tikkurilan kirjasto (v14) | tikkuri | Tikkurila |
| Tikkurilan uimahalli (h-u12) | tikkuri | Tikkurila |
| Tuomarinkylän kartano ja Tuomarinkartanon ulkoilualue (hm3-8) | tuomari | Torpparinmäki |
| Töölön kirjasto (hm3-10) | tööl | Töölö |
| Töölön uimahalli (h-u4) | tööl | Töölö |
| Töölönlahden puiston leikkipaikka (x38) | tööl | Kluuvi |
| Uutelan ulkoilualue (x25) | uutel | Vuosaari |
| Vallisaari (b2) | valli | Santahamina |
| Vanhankaupunginkoski (hm3-11) | vanh | Toukola |
| Vantaan historian museo (v1) | vanta | Tikkurila |
| Vantaankosken luontopolku (pk3-14) | vanta | Vantaanlaakso |
| Vuosaaren frisbeegolfrata (tf-3) | vuosaa | Vuosaari |
| Vuosaaren uimahalli (h-u9) | vuosaa | Vuosaari |
| Vuosaarenhuippu (hm3-13) | vuosaa | Vuosaari |
| Westendin alpit (pk3-16) | weste | Länsikorkee |
| Westendin uimaranta (pk3-17) | weste | Westend |
| Yleisöluistelu Espoonlahden jäähallissa (es-sp1) | espoonlah | Espoonlahti |
| Yleisöluistelu Helsingin jäähallissa (sp2) | helsin | Taka-Töölö |

Ulkoliikunta.fi:n dynaamisia kohteita testihetkellä 503. Niistä paikannimi piilotettiin 286:lta (esim. "Myyrmäen urheilupuiston luistelukenttä"), ja paikannimi näkyy 216:llä.

## Viimeistely (8.12.2026)

Tämä osio korvaa yllä olevan sääntö 1:n kuvauksen. Piilotuslista yllä on ennen viimeistelyä ajettu.

- Sääntö 1: kuntien nimet eivät enää ole vertailunimiä. Vartaloa ei lyhennetä alle 5 kirjaimen: Malmi → "malmi" osuu "Malmin uimahalliin", ja alle 5 kirjaimen nimet (Tali, Kilo) jäävät pois. Kieltolista PLACE_STEM_SKIP: puisto, linja, valli, alppi, sipo, vanh.
- PLACE_NAMES_EXTRA: Oittaa, Kuusijärvi, Luukki, Pirttimäki ja Kartanonkoski.
- PLACE_FIX: Aviapolis (s3, v5, v13, v6, v4, x1), Laajasalo (hp3-1), Kivikko (hp1-20), Ylästö (v21), Järvenperä (es-x11) ja Henttaa (es-p8, koska Suurpelto-osuma piilottaisi sen). Pelkkä matka: hm1-11.
- PAAVO_CLEAN: Helsinki keskusta → Keskusta, Pitäjänmäen yritysalue → Pitäjänmäki, Nupuri → Nuuksio. Siivous koskee myös ulkoliikunta.fi:n kohteita, ja aiemmat id-korjaukset hp3-5, pk3-7, pk2-14 ja es-n4 poistettiin tarpeettomina.
- Muutos edelliseen ajoon: kiinteistä kohteista 22 tuli näkyviin ja 6 piiloutui. Ulkoliikunta.fi:n kohteista 15 tuli näkyviin ja 11 piiloutui. Kiinteitä piilotettuja on nyt 125.

## Ennen ikäryhmätyötä (2026-12-08)

- PLACE_FIX: b2 Vallisaari → "" (vain etäisyys), pk3-6 Storträsk → Sipoonkorpi, tf-1 Mini-Tali → Tali, hm3-5 Talin esteetön perhepolku → Tali (Tali on alle 5 kirjainta, joten vartalosääntö ei sitä tunnista).
- sp2 Helsingin jäähalli näytti "Taka-Töölö": postinumeroa 00251 ei ole Paavossa, ja district-varalla etuliitettä ei poistettu. js/app.js poistaa nyt etuliitteen myös district-nimestä → sp2, s2 ja hm3-3 näyttävät "Töölö".
- v19 Leo's Helsinki Outlet: sääntö 3 toimi oikein (00760 ja Helsinki täsmäävät), joten kortti näyttää Paavosta "Puistola". Virhe oli datassa: Palvelukartan pisteen (60.27536, 25.08128) aluejako antaa rajan yli Vantaan Kuninkaalan, vaikka osoite Tatti 17, 00760 on Helsingissä. Tatti-kadulta (60.2735, 25.0790) haettu aluejako antaa Suurmetsä / Heikinlaakso, ja se korjattiin data/items.js:ään. js/app.js:ään ei tehty v19:n takia muutosta.
