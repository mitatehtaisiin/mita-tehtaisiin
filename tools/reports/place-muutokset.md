# Listakortin paikannimi postinumerosta (place) – muutokset (8.12.2026)

Uusi kenttä place näkyy listakortissa. district ja subdistrict säilyvät avatussa kortissa ({subdistrict}, {district}, {kaupunki}), ja haku löytää kohteen kaikilla kolmella nimellä.

## Säännöt

- zip: Palvelukartan address_zip (unitId), muuten Nominatim reverse (address.postcode, 1 pyyntö/s).
- place = Paavo-nimen ensimmäinen osa (tools/data/postinumerot.json). Jako tehdään ' - ' -kohdasta ja väliviivasta, jos molemmin puolin on oma nimi. Pohjois-, Etelä-, Itä-, Länsi-, Keski- ja Taka-etuliite ei jaa nimeä. Helsinki keskusta → Keskusta.
- PLACE_FIX (index.html, postinumero tai id → nimi): 00380 Pitäjänmäen yritysalue → Pitäjänmäki, 02820 Nupuri-Nuuksio → Nuuksio.
- Jos zip puuttuu tai ei ole Paavossa, käytetään districtiä (vanha logiikka). Tampere, Turku ja pk-seudun ulkopuoliset kunnat eivät muutu.
- Ulkoliikunta.fi: Palvelukartan haku pyytää nyt myös address_zip-kentän (testissä 502/503 kohteella paikannimi), joten tekojäät ja ladut saavat placen samalla säännöllä. Jos postinumero puuttuu, näkyy pelkkä matka kuten ennenkin.

## Postinumerot

- Pk-seudun kohteita (Helsinki, Espoo, Vantaa, Kauniainen): 325
- Postinumero saatiin kaikille 325: Palvelukartasta 241, Nominatimista 84. Postinumero puuttuu: 0.
- Postinumero, jota ei ole Paavossa (place = district): Yleisöluistelu Helsingin jäähallissa (sp2, 00251 → Taka-Töölö), Horisontti-näköalatasanne (x24, 01100 → Vuosaari), Uutelan ulkoilualue (x25, 00995 → Vuosaari), Töölönlahden puiston leikkipaikka (x38, 00251 → Kluuvi), Uimastadion (s2, 00251 → Taka-Töölö), Kenraalinpuisto (v11, 01705 → Kivistö), Mini-Tripla (hm2-7, 00521 → Pasila), TAHTO-urheilumuseo (hm3-3, 00251 → Taka-Töölö)

## Kaikki place-arvot pk-seudulla (125)

Alppila (5), Aurinkolahti (3), Bemböle (7), Espoon Keskus (1), Espoonlahti (4), Etelä-Haaga (2), Etelä-Leppävaara (3), Etelä-Vuosaari (9), Finnoo (1), Friisilä (1), Gunillanmäki (1), Hakunila (4), Haukilahti (1), Henttaa (2), Herttoniemenranta (4), Hiekkaharju (1), Hämeenkylä (1), Itä- ja Keski-Pasila (3), Itä-Hakkila (2), Itä-Pakila (1), Itäkeskus (2), Jakomäki (3), Jätkäsaari (1), Kaartinkaupunki (4), Kaitaa (1), Kaivoksela (1), Kaivopuisto (4), Kalajärvi (4), Kalasatama (5), Kallio (4), Kamppi (4), Kannelmäki (5), Karakallio (1), Katajanokka (2), Kauklahti (1), Kauniainen (1), Keski-Herttoniemi (2), Keski-Töölö (1), Keskusta (11), Kirkonkylä (4), Kivistö (4), Kluuvi (1), Konala (2), Kontula (6), Korso (3), Kruununhaka (3), Kruunuvuorenranta (2), Kulosaari (5), Kuusikko (1), Käpylä (3), Lakisto (1), Lassila (1), Latokaski (1), Lintuvaara (2), Lippajärvi (3), Länsi-Herttoniemi (3), Länsi-Pasila (1), Länsikorkee (1), Malmi (7), Malminkartano (2), Malminmäki (1), Mankkaa (1), Martinlaakso (1), Matinkylä (8), Maunula (5), Maununneva (2), Mellunmäki (1), Metsälä (1), Munkkiniemi (4), Munkkivuori (3), Myllypuro (3), Myyrmäki (4), Niittykumpu (2), Nuuksio (5), Olari (2), Otaniemi (1), Oulunkylä (1), Pajamäki (1), Paloheinä (4), Pasila (1), Pihlajamäki (4), Pikku Huopalahti (1), Pitäjänmäki (2), Pohjois-Haaga (1), Pohjois-Lauttasaari (3), Pohjois-Leppävaara (6), Pohjois-Meilahti (1), Pohjois-Tapiola (1), Pohjois-Vuosaari (1), Puistola (2), Punavuori (3), Puotila (2), Puotinharju (2), Päiväkumpu (1), Reimarla (2), Roihuvuori (3), Santahamina (2), Siikajärvi (1), Siltamäki (3), Soukka (1), Suomenlinna (1), Suvisaaristo (2), Sörnäinen (1), Taka-Töölö (10), Tammisto (3), Tapanila (2), Tapaninvainio (1), Tapiola (4), Tapulikaupunki (2), Tikkurila (7), Torpparinmäki (3), Toukola (8), Tuomarila (1), Vaarala (1), Vallila (1), Vantaanlaakso (1), Vantaanpuisto (2), Vattuniemi (2), Veromiehenkylä (2), Veräjämäki (1), Viherlaakso (2), Viikki (1), Vuosaari (2), Westend (1), Yliskylä (2)

Silmäiltäviä: Toukola (Toukola - Kumpula - Vanhakaupunki, myös Kumpulan kohteet), Bemböle (Oittaan kohteet), Itä- ja Keski-Pasila (pitkä), Kirkonkylä (Vantaa, Kirkonkylä-Veromäki), Lippajärvi (Järvenperän kohteet). Korjaus lisätään PLACE_FIX-taulukkoon postinumerolla tai id:llä.

## Muuttuvat listakortit (212), ryhmiteltynä uuden nimen mukaan

Vanha = district (tai kaupunki, jos districtiä ei ollut). Ulkoliikunta.fi:n dynaamiset kohteet eivät ole listassa, koska niillä ei ollut ennen paikannimeä omassa kaupungissa.

### Alppila (5)

- Kallion uimahalli (h-u5): Alppiharju → Alppila
- Leikkipuisto Brahe (hp1-6): Alppiharju → Alppila
- Linnanmäki (x4): Alppiharju → Alppila
- Sea Life Helsinki (x3): Alppiharju → Alppila
- Tropicario (x14): Vallila → Alppila

### Aurinkolahti (3)

- Aurinkolahden uimaranta (hm1-8): Vuosaari → Aurinkolahti
- Skatan 4H-kotieläinpiha (pk3-4): Vuosaari → Aurinkolahti
- Särkkäniemen luonnonsuojelualue (pk3-8): Vuosaari → Aurinkolahti

### Bemböle (7)

- Leppävaaran pulkkamäki (sl6): Karakallio → Bemböle
- Oittaan Angry Birds -puisto (lp-g2): Karhusuo → Bemböle
- Oittaan Rantapuiston frisbeegolfrata (tf-4): Högnäs → Bemböle
- Oittaan pulkkamäki (sl5): Högnäs → Bemböle
- Oittaan ulkoilukeskus (es-o1): Espoo → Bemböle
- Pirttimäen ulkoilualue (es-o2): Espoo → Bemböle
- Talomuseo Glims ja kotieläimet (es-a1): Karvasmäki → Bemböle

### Etelä-Haaga (2)

- Haagan Alppiruusupuisto (hm1-10): Haaga → Etelä-Haaga
- Leikkipuisto Isonneva (hp1-13): Haaga → Etelä-Haaga

### Etelä-Leppävaara (3)

- Gallen-Kallelan Museo, Tarvaspää (es-x9): Laajalahti → Etelä-Leppävaara
- Perkkaan asukaspuisto (lp-s15): Leppävaara → Etelä-Leppävaara
- Sellon kirjasto (es-p16): Leppävaara → Etelä-Leppävaara

### Etelä-Vuosaari (9)

- Ison Kallahden uimaranta (pk1-8): Vuosaari → Etelä-Vuosaari
- Kallahdenniemen uimaranta (pk1-9): Vuosaari → Etelä-Vuosaari
- Leikkipuisto Haruspuisto (hp1-8): Vuosaari → Etelä-Vuosaari
- Leikkipuisto Lohikäärmepuisto (hp2-8): Vuosaari → Etelä-Vuosaari
- Leikkipuisto Mustakivi (hp2-12): Vuosaari → Etelä-Vuosaari
- Natura Viva Vuosaaren melontakeskus (x13): Vuosaari → Etelä-Vuosaari
- Perhetalo Kajuutta (hp3-10): Vuosaari → Etelä-Vuosaari
- Vuosaaren frisbeegolfrata (tf-3): Vuosaari → Etelä-Vuosaari
- Vuosaaren uimahalli (h-u9): Vuosaari → Etelä-Vuosaari

### Finnoo (1)

- Leo's Espoo Suomenoja (es-x6): Nöykkiö → Finnoo

### Friisilä (1)

- Puolarin Parantolan frisbeegolfrata (tf-5): Olari → Friisilä

### Gunillanmäki (1)

- Leikkipuisto Rudolf (hp3-1): Laajasalo → Gunillanmäki

### Hakunila (2)

- Lastenkulttuurikeskus Pyykkitupa (v24): Ojanko → Hakunila
- Storträsk, Sipoonkorven kansallispuisto (pk3-6): Sotunki → Hakunila

### Herttoniemenranta (4)

- Kivinokan esteetön luontopolku (n3): Kulosaari → Herttoniemenranta
- Kivinokan uimaranta (pk1-11): Kulosaari → Herttoniemenranta
- Leikkipuisto Tuorinniemi (hp3-14): Herttoniemi → Herttoniemenranta
- Tuorinniemen uimaranta (hm3-9): Herttoniemi → Herttoniemenranta

### Hiekkaharju (1)

- Malminiityn frisbeegolfrata (tf-6): Simonkylä → Hiekkaharju

### Itä- ja Keski-Pasila (3)

- Lammassaaren pitkospuut ja lintutorni (n2): Viikki → Itä- ja Keski-Pasila
- Leikkipuisto Lehdokki (hp2-6): Pasila → Itä- ja Keski-Pasila
- Leo's Helsinki Tripla (p13): Pasila → Itä- ja Keski-Pasila

### Itä-Hakkila (2)

- Kuusijärven leikkipaikka (lp-g7): Kuninkaanmäki → Itä-Hakkila
- Kuusijärven pulkkamäki (sl7): Kuninkaanmäki → Itä-Hakkila

### Itä-Pakila (1)

- Leikkipuisto Etupelto (hp1-1): Pakila → Itä-Pakila

### Itäkeskus (2)

- Leikkipuisto Iso-Antti (hp1-12): Vartiokylä → Itäkeskus
- Marjaniemen uimaranta (pk2-7): Vartiokylä → Itäkeskus

### Jakomäki (3)

- Alppikylänhuippu (hm1-3): Suurmetsä → Jakomäki
- Jakomäen uimahalli (h-u2): Suurmetsä → Jakomäki
- Leikkipuisto Kankarepuisto (hp1-14): Suurmetsä → Jakomäki

### Kaivopuisto (3)

- Harakan luontokeskus (hm1-11): Suomenlinna → Kaivopuisto
- Tähtitorninvuoren pulkkamäki (sl1): Ullanlinna → Kaivopuisto
- Uunisaaren ranta (p9): Ullanlinna → Kaivopuisto

### Kalajärvi (2)

- Luukin ulkoilualue (es-o3): Espoo → Kalajärvi
- Serena-vesipuisto (es-s4): Lahnus → Kalajärvi

### Kalasatama (2)

- Loviseholminpuiston leikkipaikka (lp-g1): Sörnäinen → Kalasatama
- Teurastamo (x21): Hermanni → Kalasatama

### Kamppi (3)

- Hietaranta (p8): Etu-Töölö → Kamppi
- Leikkipuisto Ruoholahti (x28): Jätkäsaari → Kamppi
- Teatterimuseo (x7): Länsisatama → Kamppi

### Kannelmäki (5)

- Kannelmäen pumptrack ja skeittipaikka (tp-7): Kaarela → Kannelmäki
- Kanneltalo (hm1-13): Kaarela → Kannelmäki
- Kauppakeskus Kaari, lastenhoito- ja leikkihuone (hm1-15): Kaarela → Kannelmäki
- Leikkipuisto Kannelmäki (hp1-15): Kaarela → Kannelmäki
- Leikkipuisto Trumpetti (hp3-12): Kaarela → Kannelmäki

### Katajanokka (1)

- Allas Pool (x37): Kaartinkaupunki → Katajanokka

### Keski-Herttoniemi (2)

- Leo's Helsinki, Roihupelto (pk2-4): Vartiokylä → Keski-Herttoniemi
- Roihuvuoren kirsikkapuisto (hm2-17): Herttoniemi → Keski-Herttoniemi

### Keski-Töölö (1)

- Leikkipuisto Taivallahti (hp3-6): Etu-Töölö → Keski-Töölö

### Keskusta (11)

- Amos Rex (hm1-4): Kamppi → Keskusta
- Amos Rexin kummut, Lasipalatsin aukio (hm1-5): Kamppi → Keskusta
- Annantalo (hm1-7): Kamppi → Keskusta
- Ateneumin taidemuseo (pk1-7): Kluuvi → Keskusta
- Leikkipuisto Loru (hp2-19): Kluuvi → Keskusta
- Luonnontieteellinen museo (p6): Etu-Töölö → Keskusta
- Nykytaiteen museo Kiasma (hm2-12): Kluuvi → Keskusta
- Oodi (p1): Kluuvi → Keskusta
- Paradox Museum (x8): Kluuvi → Keskusta
- Pohjoismaisen kulttuuripisteen kirjasto (x19): Kluuvi → Keskusta
- Yrjönkadun uimahalli (p7): Kamppi → Keskusta

### Kirkonkylä (4)

- Flamingo Spa (s3): Pakkala → Kirkonkylä
- Funpark by Flamingo Spa (v5): Pakkala → Kirkonkylä
- Jumbon kirjasto (v13): Pakkala → Kirkonkylä
- SuperPark Vantaa (v6): Tammisto → Kirkonkylä

### Kivistö (1)

- Ombra – soiva valvontatorni (v17): Keimola → Kivistö

### Kontula (6)

- Kontulan kelkkapuisto (pk1-12): Mellunkylä → Kontula
- Kontulan uimahalli (h-u7): Mellunkylä → Kontula
- Leikkipuisto Kiikku (hp1-17): Mellunkylä → Kontula
- Leikkipuisto Kipinäpuisto (hp1-20): Mellunkylä → Kontula
- Leikkipuisto Lampi (hp2-4): Mellunkylä → Kontula
- Luuppi skeittihalli (h-n3): Mellunkylä → Kontula

### Korso (1)

- Leppäkorven uimaranta (pk2-5): Leppäkorpi → Korso

### Kruununhaka (1)

- Kaisaniemen kasvitieteellinen puutarha (x16): Kluuvi → Kruununhaka

### Kruunuvuorenranta (2)

- Kruunuvuorenlampi (x26): Laajasalo → Kruunuvuorenranta
- Kruunuvuorenrannan liikuntapuiston leikkipaikka (x31): Laajasalo → Kruunuvuorenranta

### Kulosaari (5)

- Korkeasaari (p5): Mustikkamaa-Korkeasaari → Kulosaari
- Laguunin vesipuisto Mustikkamaa (x12): Mustikkamaa-Korkeasaari → Kulosaari
- Mustikkamaan grillipaikat (n1): Mustikkamaa-Korkeasaari → Kulosaari
- Mustikkamaan uimaranta (hm2-10): Mustikkamaa-Korkeasaari → Kulosaari
- Seikkailupuisto Korkee Mustikkamaa (x10): Mustikkamaa-Korkeasaari → Kulosaari

### Kuusikko (1)

- Kalkkikallion luonnonsuojelualue (hm1-12): Kuninkaala → Kuusikko

### Lassila (1)

- Leikkipuisto Laurinniitty (hp2-5): Haaga → Lassila

### Lintuvaara (2)

- Leppävaaran asukaspuisto (lp-s12): Leppävaara → Lintuvaara
- Villa Elfvikin luontopolku (es-n1): Laajalahti → Lintuvaara

### Lippajärvi (3)

- Järvenperän asukaspuisto (lp-s2): Järvenperä → Lippajärvi
- Lasten kulttuurikeskus Aurora (es-x11): Järvenperä → Lippajärvi
- Marketanpuisto (es-p11): Högnäs → Lippajärvi

### Länsi-Herttoniemi (3)

- Fastholman lintutorni (hm1-9): Herttoniemi → Länsi-Herttoniemi
- Leikkipuisto Hilleri (hp1-9): Herttoniemi → Länsi-Herttoniemi
- Leikkipuisto Orava (hp2-17): Herttoniemi → Länsi-Herttoniemi

### Länsi-Pasila (1)

- Leikkipuisto Sanna (lp-s9): Pasila → Länsi-Pasila

### Länsikorkee (1)

- Westendin alpit (pk3-16): Westend → Länsikorkee

### Malmi (1)

- Leikkipuisto Kotinummi (hp2-1): Tapaninkylä → Malmi

### Malminkartano (2)

- Leikkipuisto Piika (lp-s7): Kaarela → Malminkartano
- Malminkartanonhuippu (hm2-2): Kaarela → Malminkartano

### Malminmäki (1)

- Pisan asukaspuisto (lp-s16): Latokaski → Malminmäki

### Matinkylä (1)

- Iso Vasikkasaari (es-b1): Espoo → Matinkylä

### Maunula (5)

- Leikkipuisto Maunula (x34): Oulunkylä → Maunula
- Maunula-talo (hm2-5): Oulunkylä → Maunula
- Paloheinän pulkkamäki (n7): Haltiala → Maunula
- Pirkkolan Plotti (hm2-15): Pirkkola → Maunula
- Pirkkolan uimahalli (h-u1): Pirkkola → Maunula

### Maununneva (2)

- Palettilammen uimaranta (x35): Kaarela → Maununneva
- Vennynpuiston leikkipaikka (x30): Kaarela → Maununneva

### Mellunmäki (1)

- Leikkipuisto Mellunmäki (x32): Mellunkylä → Mellunmäki

### Metsälä (1)

- Maunulan maja (Maunulan ulkoilumaja) (hm2-4): Oulunkylä → Metsälä

### Munkkiniemi (1)

- Seurasaari (hm3-1): Meilahti → Munkkiniemi

### Munkkivuori (3)

- Leikkipuisto Ulvila (hp3-15): Munkkiniemi → Munkkivuori
- Seikkailupuisto Zippy (pk3-1): Munkkiniemi → Munkkivuori
- Talin esteetön perhepolku (hm3-5): Munkkiniemi → Munkkivuori

### Myllypuro (3)

- Alakivenpuisto (hm1-1): Vartiokylä → Myllypuro
- Leikkipuisto Myllynsiipi (hp2-13): Vartiokylä → Myllypuro
- Liikuntahulinat (sp1): Vartiokylä → Myllypuro

### Niittykumpu (2)

- Leiki ja liiku 5–6-vuotiaille (es-sp2): Tapiola → Niittykumpu
- Leo's Espoo Laajalahti (es-p7): Laajalahti → Niittykumpu

### Otaniemi (1)

- Laguunin vesipuisto Keilaniemi (es-x1): Westend → Otaniemi

### Pajamäki (1)

- Patterimäki (hm2-13): Pitäjänmäki → Pajamäki

### Paloheinä (4)

- Haltialan Siimespolku (pk3-3): Haltiala → Paloheinä
- Niskalan arboretum (v20): Haltiala → Paloheinä
- Paloheinän grillikota (n4): Haltiala → Paloheinä
- Seikkailupuisto Korkee Paloheinä (x11): Haltiala → Paloheinä

### Pihlajamäki (4)

- Leikkipuisto Maasälpä (hp2-9): Malmi → Pihlajamäki
- Leikkipuisto Pihlajisto (hp3-2): Malmi → Pihlajamäki
- Pihlajamäen hiidenkirnut (hm2-14): Malmi → Pihlajamäki
- Pihlajamäen nuorisopuisto (h-n1): Malmi → Pihlajamäki

### Pikku Huopalahti (1)

- Leikkipuisto Viiri (hp3-16): Haaga → Pikku Huopalahti

### Pohjois-Haaga (1)

- Leikkipuisto Ida (hp1-10): Haaga → Pohjois-Haaga

### Pohjois-Lauttasaari (3)

- Lauttasaaren uimaranta (Kasinonranta) (hm1-14): Lauttasaari → Pohjois-Lauttasaari
- Leikkipuisto Lahnalahti (hp2-3): Lauttasaari → Pohjois-Lauttasaari
- Mustasaari (hm2-9): Lauttasaari → Pohjois-Lauttasaari

### Pohjois-Leppävaara (6)

- LeikkiKylä (es-x8): Leppävaara → Pohjois-Leppävaara
- Leppävaaran maauimala (es-s2): Leppävaara → Pohjois-Leppävaara
- Leppävaaran pumptrack (tp-3): Leppävaara → Pohjois-Leppävaara
- Leppävaaran uimahalli (es-s1): Leppävaara → Pohjois-Leppävaara
- Leppävaaran urheilupuiston Angry Birds -puisto (pk2-6): Leppävaara → Pohjois-Leppävaara
- Seikkailupuisto Huippu (es-x2): Leppävaara → Pohjois-Leppävaara

### Pohjois-Meilahti (1)

- Leikkipuisto Tullinpuomi (hp3-13): Laakso → Pohjois-Meilahti

### Pohjois-Vuosaari (1)

- Vuosaarenhuippu (hm3-13): Vuosaari → Pohjois-Vuosaari

### Puistola (2)

- Leikkipuisto Nurkka (hp2-16): Suurmetsä → Puistola
- Leo's Helsinki Outlet (v19): Kuninkaala → Puistola

### Punavuori (1)

- Pihlajasaari (b3): Helsinki → Punavuori

### Puotila (2)

- Leikkipuisto Rusthollari (hp3-11): Vartiokylä → Puotila
- Puotilan uimaranta (hm2-16): Vartiokylä → Puotila

### Puotinharju (2)

- Itäkeskuksen uimahalli (s1): Vartiokylä → Puotinharju
- Leikkipuisto Rusettipuisto (lp-s8): Vartiokylä → Puotinharju

### Päiväkumpu (1)

- Kuusijärven ulkoilualue (o1): Helsinki → Päiväkumpu

### Reimarla (2)

- Leikkipuisto Nuoli (hp2-15): Pitäjänmäki → Reimarla
- Mini-Tali, Talin puttirata (tf-1): Pitäjänmäki → Reimarla

### Roihuvuori (3)

- Leikkipuisto Roihuvuori (hp2-18): Herttoniemi → Roihuvuori
- Roihuvuoren pumptrack (tp-1): Herttoniemi → Roihuvuori
- Tuhkimonpuiston leikkipaikka (x33): Herttoniemi → Roihuvuori

### Santahamina (1)

- Vallisaari (b2): Helsinki → Santahamina

### Siltamäki (3)

- Leikkipuisto Kesanto (hp1-16): Suutarila → Siltamäki
- Leikkipuisto Linnunrata (hp2-7): Suutarila → Siltamäki
- Siltamäen uimahalli (h-u8): Suutarila → Siltamäki

### Suomenlinna (1)

- Suomenlinna (b1): Helsinki → Suomenlinna

### Suvisaaristo (2)

- Hanikan luontopolku (es-n3): Soukka → Suvisaaristo
- Saaristomuseo Pentala (es-b2): Espoo → Suvisaaristo

### Sörnäinen (1)

- Lastentarhamuseo (x18): Alppiharju → Sörnäinen

### Taka-Töölö (2)

- Lasten liikennekaupunki (h-lk1): Laakso → Taka-Töölö
- Töölön uimahalli (h-u4): Meilahti → Taka-Töölö

### Tammisto (2)

- Kartanonkosken liikuntapuisto (v12): Pakkala → Tammisto
- Ruutinkoski (v21): Ylästö → Tammisto

### Tapanila (2)

- Fallkullan kotieläintila (a1): Malmi → Tapanila
- Leikkipuisto Kurranummi (hp2-2): Tapaninkylä → Tapanila

### Tapaninvainio (1)

- Tapaninvainion uimaranta (pk3-11): Tapaninkylä → Tapaninvainio

### Tapulikaupunki (2)

- Leikkipuisto Maatulli (hp2-10): Suutarila → Tapulikaupunki
- Tiedekeskus Heureka (x2): Tikkurila → Tapulikaupunki

### Tikkurila (4)

- Koivuhaan lammasaitaus (v15): Koivuhaka → Tikkurila
- Lastenkulttuurikeskus Pessi (v22): Jokiniemi → Tikkurila
- Leikkipaikka Sinirikonpuisto (pk1-3): Viertola → Tikkurila
- Tikkurilan uimahalli (h-u12): Viertola → Tikkurila

### Torpparinmäki (3)

- Haltialan kotieläintila (n5): Haltiala → Torpparinmäki
- Leikkipuisto Torpparinmäki (hp3-9): Tuomarinkylä → Torpparinmäki
- Tuomarinkylän kartano ja Tuomarinkartanon ulkoilualue (hm3-8): Tuomarinkylä → Torpparinmäki

### Toukola (6)

- Annalan huvila ja puisto (hm1-6): Vanhakaupunki → Toukola
- Kumpulan maauimala (pk1-15): Kumpula → Toukola
- Kuusiluoto (pk1-16): Viikki → Toukola
- Leikkipuisto Intia (hp1-11): Kumpula → Toukola
- Tekniikan museo (hm3-6): Vanhakaupunki → Toukola
- Vanhankaupunginkoski (hm3-11): Vanhakaupunki → Toukola

### Tuomarila (1)

- Suvelan asukaspuisto (es-p14): Espoon Keskus → Tuomarila

### Vantaanlaakso (1)

- Vantaankosken luontopolku (pk3-14): Viinikkala → Vantaanlaakso

### Vantaanpuisto (2)

- Katrinebergin 4H-kotieläinpiha (a2): Piispankylä → Vantaanpuisto
- Kvartsijuonenpuisto (v9): Kivistö → Vantaanpuisto

### Vattuniemi (2)

- Sisä-Hattu (x23): Lauttasaari → Vattuniemi
- Veijarivuoren uimaranta (hm3-12): Lauttasaari → Vattuniemi

### Veromiehenkylä (2)

- Helsinki-Vantaan näköalaterassi (x1): Lentokenttä → Veromiehenkylä
- Suomen Ilmailumuseo (v4): Veromies → Veromiehenkylä

### Veräjämäki (1)

- Pikkukosken uimaranta (pk2-10): Oulunkylä → Veräjämäki

### Yliskylä (2)

- Laajasalon uimaranta (pk1-17): Laajasalo → Yliskylä
- Leikkipuisto Kiiltotähti (hp1-18): Laajasalo → Yliskylä

## Uusi nimi ei ole kohteen district eikä subdistrict (141)

| kohde | vanha | uusi | district | subdistrict | zip |
|---|---|---|---|---|---|
| Kallion uimahalli (h-u5) | Alppiharju | Alppila | Alppiharju | Harju | 00510 |
| Leikkipuisto Brahe (hp1-6) | Alppiharju | Alppila | Alppiharju | Harju | 00510 |
| Tropicario (x14) | Vallila | Alppila | Vallila | – | 00510 |
| Skatan 4H-kotieläinpiha (pk3-4) | Vuosaari | Aurinkolahti | Vuosaari | Uutela | 00990 |
| Särkkäniemen luonnonsuojelualue (pk3-8) | Vuosaari | Aurinkolahti | Vuosaari | Uutela | 00990 |
| Leppävaaran pulkkamäki (sl6) | Karakallio | Bemböle | Karakallio | – | 02740 |
| Oittaan Angry Birds -puisto (lp-g2) | Karhusuo | Bemböle | Karhusuo | – | 02740 |
| Oittaan Rantapuiston frisbeegolfrata (tf-4) | Högnäs | Bemböle | Högnäs | – | 02740 |
| Oittaan pulkkamäki (sl5) | Högnäs | Bemböle | Högnäs | – | 02740 |
| Oittaan ulkoilukeskus (es-o1) | Espoo | Bemböle | – | – | 02740 |
| Pirttimäen ulkoilualue (es-o2) | Espoo | Bemböle | – | – | 02740 |
| Talomuseo Glims ja kotieläimet (es-a1) | Karvasmäki | Bemböle | Karvasmäki | – | 02740 |
| Haagan Alppiruusupuisto (hm1-10) | Haaga | Etelä-Haaga | Haaga | Pohjois-Haaga | 00320 |
| Gallen-Kallelan Museo, Tarvaspää (es-x9) | Laajalahti | Etelä-Leppävaara | Laajalahti | Ruukinranta | 02600 |
| Perkkaan asukaspuisto (lp-s15) | Leppävaara | Etelä-Leppävaara | Leppävaara | Perkkaa | 02600 |
| Ison Kallahden uimaranta (pk1-8) | Vuosaari | Etelä-Vuosaari | Vuosaari | Kallahti | 00980 |
| Kallahdenniemen uimaranta (pk1-9) | Vuosaari | Etelä-Vuosaari | Vuosaari | Kallahti | 00980 |
| Leikkipuisto Haruspuisto (hp1-8) | Vuosaari | Etelä-Vuosaari | Vuosaari | Meri-Rastila | 00980 |
| Leikkipuisto Lohikäärmepuisto (hp2-8) | Vuosaari | Etelä-Vuosaari | Vuosaari | Keski-Vuosaari | 00980 |
| Leikkipuisto Mustakivi (hp2-12) | Vuosaari | Etelä-Vuosaari | Vuosaari | Kallahti | 00980 |
| Natura Viva Vuosaaren melontakeskus (x13) | Vuosaari | Etelä-Vuosaari | Vuosaari | Meri-Rastila | 00980 |
| Perhetalo Kajuutta (hp3-10) | Vuosaari | Etelä-Vuosaari | Vuosaari | Kallahti | 00980 |
| Vuosaaren frisbeegolfrata (tf-3) | Vuosaari | Etelä-Vuosaari | Vuosaari | Nordsjön kartano | 00980 |
| Vuosaaren uimahalli (h-u9) | Vuosaari | Etelä-Vuosaari | Vuosaari | Keski-Vuosaari | 00980 |
| Leo's Espoo Suomenoja (es-x6) | Nöykkiö | Finnoo | Nöykkiö | Eestinmalmi | 02270 |
| Leikkipuisto Rudolf (hp3-1) | Laajasalo | Gunillanmäki | Laajasalo | Yliskylä | 00870 |
| Lastenkulttuurikeskus Pyykkitupa (v24) | Ojanko | Hakunila | Ojanko | – | 01200 |
| Storträsk, Sipoonkorven kansallispuisto (pk3-6) | Sotunki | Hakunila | Sotunki | – | 01200 |
| Kivinokan esteetön luontopolku (n3) | Kulosaari | Herttoniemenranta | Kulosaari | Länsi-Herttoniemi | 00810 |
| Kivinokan uimaranta (pk1-11) | Kulosaari | Herttoniemenranta | Kulosaari | Länsi-Herttoniemi | 00810 |
| Malminiityn frisbeegolfrata (tf-6) | Simonkylä | Hiekkaharju | Simonkylä | – | 01350 |
| Lammassaaren pitkospuut ja lintutorni (n2) | Viikki | Itä- ja Keski-Pasila | Viikki | Viikinranta | 00520 |
| Leikkipuisto Lehdokki (hp2-6) | Pasila | Itä- ja Keski-Pasila | Pasila | Itä-Pasila | 00520 |
| Leo's Helsinki Tripla (p13) | Pasila | Itä- ja Keski-Pasila | Pasila | Keski-Pasila | 00520 |
| Kuusijärven leikkipaikka (lp-g7) | Kuninkaanmäki | Itä-Hakkila | Kuninkaanmäki | – | 01260 |
| Kuusijärven pulkkamäki (sl7) | Kuninkaanmäki | Itä-Hakkila | Kuninkaanmäki | – | 01260 |
| Marjaniemen uimaranta (pk2-7) | Vartiokylä | Itäkeskus | Vartiokylä | Marjaniemi | 00930 |
| Alppikylänhuippu (hm1-3) | Suurmetsä | Jakomäki | Suurmetsä | Alppikylä | 00770 |
| Harakan luontokeskus (hm1-11) | Suomenlinna | Kaivopuisto | Suomenlinna | – | 00140 |
| Tähtitorninvuoren pulkkamäki (sl1) | Ullanlinna | Kaivopuisto | Ullanlinna | – | 00140 |
| Uunisaaren ranta (p9) | Ullanlinna | Kaivopuisto | Ullanlinna | – | 00140 |
| Luukin ulkoilualue (es-o3) | Espoo | Kalajärvi | – | – | 02970 |
| Serena-vesipuisto (es-s4) | Lahnus | Kalajärvi | Lahnus | – | 02970 |
| Loviseholminpuiston leikkipaikka (lp-g1) | Sörnäinen | Kalasatama | Sörnäinen | Sompasaari | 00540 |
| Teurastamo (x21) | Hermanni | Kalasatama | Hermanni | Hermanninmäki | 00580 |
| Hietaranta (p8) | Etu-Töölö | Kamppi | Etu-Töölö | – | 00180 |
| Leikkipuisto Ruoholahti (x28) | Jätkäsaari | Kamppi | Jätkäsaari | – | 00180 |
| Teatterimuseo (x7) | Länsisatama | Kamppi | Länsisatama | Ruoholahti | 00180 |
| Allas Pool (x37) | Kaartinkaupunki | Katajanokka | Kaartinkaupunki | – | 00160 |
| Leo's Helsinki, Roihupelto (pk2-4) | Vartiokylä | Keski-Herttoniemi | Vartiokylä | Roihupelto | 00880 |
| Roihuvuoren kirsikkapuisto (hm2-17) | Herttoniemi | Keski-Herttoniemi | Herttoniemi | Roihuvuori | 00880 |
| Leikkipuisto Taivallahti (hp3-6) | Etu-Töölö | Keski-Töölö | Etu-Töölö | – | 00260 |
| Amos Rex (hm1-4) | Kamppi | Keskusta | Kamppi | – | 00100 |
| Amos Rexin kummut, Lasipalatsin aukio (hm1-5) | Kamppi | Keskusta | Kamppi | – | 00100 |
| Annantalo (hm1-7) | Kamppi | Keskusta | Kamppi | – | 00100 |
| Ateneumin taidemuseo (pk1-7) | Kluuvi | Keskusta | Kluuvi | – | 00100 |
| Leikkipuisto Loru (hp2-19) | Kluuvi | Keskusta | Kluuvi | – | 00100 |
| Luonnontieteellinen museo (p6) | Etu-Töölö | Keskusta | Etu-Töölö | – | 00100 |
| Nykytaiteen museo Kiasma (hm2-12) | Kluuvi | Keskusta | Kluuvi | – | 00100 |
| Oodi (p1) | Kluuvi | Keskusta | Kluuvi | – | 00100 |
| Paradox Museum (x8) | Kluuvi | Keskusta | Kluuvi | – | 00100 |
| Pohjoismaisen kulttuuripisteen kirjasto (x19) | Kluuvi | Keskusta | Kluuvi | – | 00100 |
| Yrjönkadun uimahalli (p7) | Kamppi | Keskusta | Kamppi | – | 00100 |
| Flamingo Spa (s3) | Pakkala | Kirkonkylä | Pakkala | – | 01510 |
| Funpark by Flamingo Spa (v5) | Pakkala | Kirkonkylä | Pakkala | – | 01510 |
| Jumbon kirjasto (v13) | Pakkala | Kirkonkylä | Pakkala | – | 01510 |
| SuperPark Vantaa (v6) | Tammisto | Kirkonkylä | Tammisto | – | 01510 |
| Ombra – soiva valvontatorni (v17) | Keimola | Kivistö | Keimola | – | 01700 |
| Leikkipuisto Kipinäpuisto (hp1-20) | Mellunkylä | Kontula | Mellunkylä | Kivikko | 00940 |
| Leppäkorven uimaranta (pk2-5) | Leppäkorpi | Korso | Leppäkorpi | – | 01450 |
| Kaisaniemen kasvitieteellinen puutarha (x16) | Kluuvi | Kruununhaka | Kluuvi | – | 00170 |
| Korkeasaari (p5) | Mustikkamaa-Korkeasaari | Kulosaari | Mustikkamaa-Korkeasaari | – | 00570 |
| Laguunin vesipuisto Mustikkamaa (x12) | Mustikkamaa-Korkeasaari | Kulosaari | Mustikkamaa-Korkeasaari | – | 00570 |
| Mustikkamaan grillipaikat (n1) | Mustikkamaa-Korkeasaari | Kulosaari | Mustikkamaa-Korkeasaari | – | 00570 |
| Mustikkamaan uimaranta (hm2-10) | Mustikkamaa-Korkeasaari | Kulosaari | Mustikkamaa-Korkeasaari | – | 00570 |
| Seikkailupuisto Korkee Mustikkamaa (x10) | Mustikkamaa-Korkeasaari | Kulosaari | Mustikkamaa-Korkeasaari | – | 00570 |
| Kalkkikallion luonnonsuojelualue (hm1-12) | Kuninkaala | Kuusikko | Kuninkaala | – | 01380 |
| Leppävaaran asukaspuisto (lp-s12) | Leppävaara | Lintuvaara | Leppävaara | Pohjois-Leppävaara | 02660 |
| Villa Elfvikin luontopolku (es-n1) | Laajalahti | Lintuvaara | Laajalahti | Ruukinranta | 02660 |
| Järvenperän asukaspuisto (lp-s2) | Järvenperä | Lippajärvi | Järvenperä | – | 02940 |
| Lasten kulttuurikeskus Aurora (es-x11) | Järvenperä | Lippajärvi | Järvenperä | – | 02940 |
| Marketanpuisto (es-p11) | Högnäs | Lippajärvi | Högnäs | – | 02940 |
| Westendin alpit (pk3-16) | Westend | Länsikorkee | Westend | – | 02120 |
| Leikkipuisto Kotinummi (hp2-1) | Tapaninkylä | Malmi | Tapaninkylä | Tapanila | 00700 |
| Iso Vasikkasaari (es-b1) | Espoo | Matinkylä | – | – | 02230 |
| Paloheinän pulkkamäki (n7) | Haltiala | Maunula | Haltiala | – | 00630 |
| Pirkkolan Plotti (hm2-15) | Pirkkola | Maunula | Pirkkola | – | 00630 |
| Pirkkolan uimahalli (h-u1) | Pirkkola | Maunula | Pirkkola | – | 00630 |
| Palettilammen uimaranta (x35) | Kaarela | Maununneva | Kaarela | Kuninkaantammi | 00430 |
| Vennynpuiston leikkipaikka (x30) | Kaarela | Maununneva | Kaarela | Kuninkaantammi | 00430 |
| Maunulan maja (Maunulan ulkoilumaja) (hm2-4) | Oulunkylä | Metsälä | Oulunkylä | Maunulanpuisto | 00620 |
| Seurasaari (hm3-1) | Meilahti | Munkkiniemi | Meilahti | – | 00330 |
| Leiki ja liiku 5–6-vuotiaille (es-sp2) | Tapiola | Niittykumpu | Tapiola | Länsikorkee | 02200 |
| Leo's Espoo Laajalahti (es-p7) | Laajalahti | Niittykumpu | Laajalahti | Pohjois-Laajalahti | 02200 |
| Laguunin vesipuisto Keilaniemi (es-x1) | Westend | Otaniemi | Westend | – | 02150 |
| Haltialan Siimespolku (pk3-3) | Haltiala | Paloheinä | Haltiala | – | 00670 |
| Niskalan arboretum (v20) | Haltiala | Paloheinä | Haltiala | – | 00670 |
| Paloheinän grillikota (n4) | Haltiala | Paloheinä | Haltiala | – | 00670 |
| Seikkailupuisto Korkee Paloheinä (x11) | Haltiala | Paloheinä | Haltiala | – | 00670 |
| Leikkipuisto Pihlajisto (hp3-2) | Malmi | Pihlajamäki | Malmi | Pihlajisto | 00710 |
| Pihlajamäen nuorisopuisto (h-n1) | Malmi | Pihlajamäki | Malmi | Pihlajisto | 00710 |
| Lauttasaaren uimaranta (Kasinonranta) (hm1-14) | Lauttasaari | Pohjois-Lauttasaari | Lauttasaari | Myllykallio | 00200 |
| Leikkipuisto Lahnalahti (hp2-3) | Lauttasaari | Pohjois-Lauttasaari | Lauttasaari | Kotkavuori | 00200 |
| Mustasaari (hm2-9) | Lauttasaari | Pohjois-Lauttasaari | Lauttasaari | Lehtisaari | 00200 |
| Leikkipuisto Tullinpuomi (hp3-13) | Laakso | Pohjois-Meilahti | Laakso | – | 00270 |
| Vuosaarenhuippu (hm3-13) | Vuosaari | Pohjois-Vuosaari | Vuosaari | Niinisaari | 00960 |
| Leo's Helsinki Outlet (v19) | Kuninkaala | Puistola | Kuninkaala | – | 00760 |
| Pihlajasaari (b3) | Helsinki | Punavuori | – | – | 00150 |
| Leikkipuisto Rusettipuisto (lp-s8) | Vartiokylä | Puotinharju | Vartiokylä | Myllypuro | 00900 |
| Kuusijärven ulkoilualue (o1) | Helsinki | Päiväkumpu | – | – | 01420 |
| Mini-Tali, Talin puttirata (tf-1) | Pitäjänmäki | Reimarla | Pitäjänmäki | Tali | 00370 |
| Vallisaari (b2) | Helsinki | Santahamina | – | – | 00860 |
| Leikkipuisto Kesanto (hp1-16) | Suutarila | Siltamäki | Suutarila | Töyrynummi | 00740 |
| Suomenlinna (b1) | Helsinki | Suomenlinna | – | – | 00190 |
| Hanikan luontopolku (es-n3) | Soukka | Suvisaaristo | Soukka | Soukanniemi | 02380 |
| Saaristomuseo Pentala (es-b2) | Espoo | Suvisaaristo | – | – | 02380 |
| Lastentarhamuseo (x18) | Alppiharju | Sörnäinen | Alppiharju | Harju | 00500 |
| Lasten liikennekaupunki (h-lk1) | Laakso | Taka-Töölö | Laakso | – | 00250 |
| Töölön uimahalli (h-u4) | Meilahti | Taka-Töölö | Meilahti | – | 00250 |
| Kartanonkosken liikuntapuisto (v12) | Pakkala | Tammisto | Pakkala | – | 01520 |
| Ruutinkoski (v21) | Ylästö | Tammisto | Ylästö | – | 01520 |
| Fallkullan kotieläintila (a1) | Malmi | Tapanila | Malmi | Malmin lentokenttä | 00730 |
| Tiedekeskus Heureka (x2) | Tikkurila | Tapulikaupunki | Tikkurila | – | 00750 |
| Koivuhaan lammasaitaus (v15) | Koivuhaka | Tikkurila | Koivuhaka | – | 01300 |
| Lastenkulttuurikeskus Pessi (v22) | Jokiniemi | Tikkurila | Jokiniemi | – | 01300 |
| Leikkipaikka Sinirikonpuisto (pk1-3) | Viertola | Tikkurila | Viertola | – | 01300 |
| Tikkurilan uimahalli (h-u12) | Viertola | Tikkurila | Viertola | – | 01300 |
| Haltialan kotieläintila (n5) | Haltiala | Torpparinmäki | Haltiala | – | 00690 |
| Tuomarinkylän kartano ja Tuomarinkartanon ulkoilualue (hm3-8) | Tuomarinkylä | Torpparinmäki | Tuomarinkylä | Tuomarinkartano | 00690 |
| Annalan huvila ja puisto (hm1-6) | Vanhakaupunki | Toukola | Vanhakaupunki | – | 00560 |
| Kumpulan maauimala (pk1-15) | Kumpula | Toukola | Kumpula | – | 00560 |
| Kuusiluoto (pk1-16) | Viikki | Toukola | Viikki | Viikinranta | 00560 |
| Leikkipuisto Intia (hp1-11) | Kumpula | Toukola | Kumpula | – | 00560 |
| Tekniikan museo (hm3-6) | Vanhakaupunki | Toukola | Vanhakaupunki | – | 00560 |
| Vanhankaupunginkoski (hm3-11) | Vanhakaupunki | Toukola | Vanhakaupunki | – | 00560 |
| Suvelan asukaspuisto (es-p14) | Espoon Keskus | Tuomarila | Espoon Keskus | Suvela | 02760 |
| Vantaankosken luontopolku (pk3-14) | Viinikkala | Vantaanlaakso | Viinikkala | – | 01670 |
| Katrinebergin 4H-kotieläinpiha (a2) | Piispankylä | Vantaanpuisto | Piispankylä | – | 01730 |
| Kvartsijuonenpuisto (v9) | Kivistö | Vantaanpuisto | Kivistö | – | 01730 |
| Helsinki-Vantaan näköalaterassi (x1) | Lentokenttä | Veromiehenkylä | Lentokenttä | – | 01530 |
| Suomen Ilmailumuseo (v4) | Veromies | Veromiehenkylä | Veromies | – | 01530 |
