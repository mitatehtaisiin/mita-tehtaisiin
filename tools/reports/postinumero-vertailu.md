# Kaupunginosa postinumerosta: vertailu (8.12.2026)

Tilastokeskuksen Paavo-postinumeroalueiden nimet (WFS geo.stat.fi, taso postialue:pno_2026) Helsingille (091), Espoolle (049), Vantaalle (092) ja Kauniaiselle (235), yhteensä 167 postinumeroa. Taulukko: tools/data/postinumerot.json (postinumero → nimi).

Kohteiden postinumero on Palvelukartan address_zip-kentästä (kohteet, joilla on unitId). Kohteiden area-kentässä ei ole postinumeroita, joten muilla kohteilla ei ole postinumeroa. Dataan ei ole tehty muutoksia.

Ensimmäinen osa: yhdistelmänimi jaetaan ' - ' -kohdasta ja väliviivasta, jos väliviivan molemmin puolin on oma nimi (Lippajärvi-Järvenperä → Lippajärvi). Ilmansuuntaa tai sijaintia kuvaavat etuliitteet (Pohjois-, Etelä-, Itä-, Länsi-, Keski-, Taka-) eivät jaa nimeä (Etelä-Leppävaara pysyy kokonaisena).

Sama = nykyinen district on sama kuin koko Paavo-nimi tai sen ensimmäinen osa. Ulkoliikunta.fi:n dynaamiset kohteet ja tapahtumat eivät ole mukana, koska niitä ei ole ITEMS-datassa ennen latausta.

## Yhteenveto

- Kohteita yhteensä: 405
- Postinumero ja Paavo-nimi: 241
  - sama: 81
  - eri: 160
    - joista district on Paavo-nimen jokin myöhempi osa (esim. Kaivopuisto - Ullanlinna → Ullanlinna): 10
    - joista districtiä ei ole lainkaan: 6
- Postinumero, mutta ei pääkaupunkiseudun Paavo-taulussa (Kirkkonummi, Kauniainen ym. naapurikunnat): 7 (es-k1 02400, es-k2 02400, es-k6 02880, es-k8 02880, es-k9 02480, es-k12 02880, pk2-15 03300)
- Ilman postinumeroa: 157 (ei unitId:tä 156, unitId mutta Palvelukartassa ei postinumeroa 1)

### Huomio: kaupunginosa vai osa-alue

Ero johtuu suurelta osin tasosta. Helsingin district on virallinen kaupunginosa (esim. Kaarela, Mellunkylä), mutta Paavo-nimi on lähempänä osa-aluetta (Kannelmäki, Kontula). Eri-riveistä 63:ssa kohteen nykyinen osa-alue (subdistrict, näkyy vain avatussa kortissa) on sama kuin Paavo-nimi tai sen ensimmäinen osa, ja 7:ssa se on Paavo-nimen jokin muu osa.

### Ilman postinumeroa kaupungeittain

| Kaupunki | Kohteita |
|---|---|
| Helsinki | 60 |
| Tampere | 34 |
| Turku | 24 |
| Espoo | 18 |
| Kirkkonummi | 7 |
| Vantaa | 5 |
| Tuusula | 2 |
| Nurmijärvi | 2 |
| Sipoo | 2 |
| Järvenpää | 1 |
| Lohja | 1 |
| Kauniainen | 1 |

## Taulukko

Ensin erot, sitten samat; kaupungin ja nimen mukaan.

| kohde | nykyinen district | postinumero | Paavo-nimi | ensimmäinen osa | sama/eri |
|---|---|---|---|---|---|
| Gallen-Kallelan Museo, Tarvaspää (es-x9) | Laajalahti | 02600 | Etelä-Leppävaara | Etelä-Leppävaara | eri |
| Hanikan luontopolku (es-n3) | Soukka | 02380 | Suvisaaristo | Suvisaaristo | eri |
| Iso Vasikkasaari (es-b1) | – | 02230 | Matinkylä | Matinkylä | eri |
| Järvenperän asukaspuisto (lp-s2) | Järvenperä | 02940 | Lippajärvi-Järvenperä | Lippajärvi | eri |
| Lasten kulttuurikeskus Aurora (es-x11) | Järvenperä | 02940 | Lippajärvi-Järvenperä | Lippajärvi | eri |
| Leppävaaran asukaspuisto (lp-s12) | Leppävaara | 02660 | Lintuvaara | Lintuvaara | eri |
| Leppävaaran maauimala (es-s2) | Leppävaara | 02650 | Pohjois-Leppävaara | Pohjois-Leppävaara | eri |
| Leppävaaran pulkkamäki (sl6) | Karakallio | 02740 | Bemböle-Pakankylä | Bemböle | eri |
| Leppävaaran pumptrack (tp-3) | Leppävaara | 02650 | Pohjois-Leppävaara | Pohjois-Leppävaara | eri |
| Leppävaaran uimahalli (es-s1) | Leppävaara | 02650 | Pohjois-Leppävaara | Pohjois-Leppävaara | eri |
| Leppävaaran urheilupuiston Angry Birds -puisto (pk2-6) | Leppävaara | 02650 | Pohjois-Leppävaara | Pohjois-Leppävaara | eri |
| Luukin ulkoilualue (es-o3) | – | 02970 | Kalajärvi | Kalajärvi | eri |
| Maahisenkierros (es-n4) | Nuuksio | 02820 | Nupuri-Nuuksio | Nupuri | eri |
| Marketanpuisto (es-p11) | Högnäs | 02940 | Lippajärvi-Järvenperä | Lippajärvi | eri |
| Natura Viva Nuuksion Haukanpesä (es-x3) | Nuuksio | 02820 | Nupuri-Nuuksio | Nupuri | eri |
| Nuuksion Poropuisto (es-x5) | Nuuksio | 02820 | Nupuri-Nuuksio | Nupuri | eri |
| Oittaan Angry Birds -puisto (lp-g2) | Karhusuo | 02740 | Bemböle-Pakankylä | Bemböle | eri |
| Oittaan Rantapuiston frisbeegolfrata (tf-4) | Högnäs | 02740 | Bemböle-Pakankylä | Bemböle | eri |
| Oittaan pulkkamäki (sl5) | Högnäs | 02740 | Bemböle-Pakankylä | Bemböle | eri |
| Perkkaan asukaspuisto (lp-s15) | Leppävaara | 02600 | Etelä-Leppävaara | Etelä-Leppävaara | eri |
| Pirttimäen ulkoilualue (es-o2) | – | 02740 | Bemböle-Pakankylä | Bemböle | eri |
| Pisan asukaspuisto (lp-s16) | Latokaski | 02280 | Malminmäki-Eestinlaakso | Malminmäki | eri |
| Saaristomuseo Pentala (es-b2) | – | 02380 | Suvisaaristo | Suvisaaristo | eri |
| Seikkailupuisto Huippu (es-x2) | Leppävaara | 02650 | Pohjois-Leppävaara | Pohjois-Leppävaara | eri |
| Sellon kirjasto (es-p16) | Leppävaara | 02600 | Etelä-Leppävaara | Etelä-Leppävaara | eri |
| Suvelan asukaspuisto (es-p14) | Espoon Keskus | 02760 | Tuomarila-Suvela | Tuomarila | eri |
| Talomuseo Glims ja kotieläimet (es-a1) | Karvasmäki | 02740 | Bemböle-Pakankylä | Bemböle | eri |
| Allas Pool (x37) | Kaartinkaupunki | 00160 | Katajanokka | Katajanokka | eri |
| Amos Rex (hm1-4) | Kamppi | 00100 | Helsinki keskusta - Etu-Töölö | Helsinki keskusta | eri |
| Amos Rexin kummut, Lasipalatsin aukio (hm1-5) | Kamppi | 00100 | Helsinki keskusta - Etu-Töölö | Helsinki keskusta | eri |
| Annalan huvila ja puisto (hm1-6) | Vanhakaupunki | 00560 | Toukola - Kumpula - Vanhakaupunki | Toukola | eri |
| Annantalo (hm1-7) | Kamppi | 00100 | Helsinki keskusta - Etu-Töölö | Helsinki keskusta | eri |
| Ateneumin taidemuseo (pk1-7) | Kluuvi | 00100 | Helsinki keskusta - Etu-Töölö | Helsinki keskusta | eri |
| Aurinkolahden uimaranta (hm1-8) | Vuosaari | 00990 | Aurinkolahti | Aurinkolahti | eri |
| Fallkullan kotieläintila (a1) | Malmi | 00730 | Tapanila | Tapanila | eri |
| Fastholman lintutorni (hm1-9) | Herttoniemi | 00800 | Länsi-Herttoniemi | Länsi-Herttoniemi | eri |
| Haagan Alppiruusupuisto (hm1-10) | Haaga | 00320 | Etelä-Haaga | Etelä-Haaga | eri |
| Haltialan Siimespolku (pk3-3) | Haltiala | 00670 | Paloheinä | Paloheinä | eri |
| Harakan luontokeskus (hm1-11) | Suomenlinna | 00140 | Kaivopuisto - Ullanlinna | Kaivopuisto | eri |
| Ison Kallahden uimaranta (pk1-8) | Vuosaari | 00980 | Etelä-Vuosaari | Etelä-Vuosaari | eri |
| Itäkeskuksen uimahalli (s1) | Vartiokylä | 00900 | Puotinharju | Puotinharju | eri |
| Jakomäen uimahalli (h-u2) | Suurmetsä | 00770 | Jakomäki - Alppikylä | Jakomäki | eri |
| Kaisaniemen kasvitieteellinen puutarha (x16) | Kluuvi | 00170 | Kruununhaka | Kruununhaka | eri |
| Kalkkikallion luonnonsuojelualue (hm1-12) | Kuninkaala | 01380 | Kuusikko-Hakkila | Kuusikko | eri |
| Kallahdenniemen uimaranta (pk1-9) | Vuosaari | 00980 | Etelä-Vuosaari | Etelä-Vuosaari | eri |
| Kannelmäen pumptrack ja skeittipaikka (tp-7) | Kaarela | 00420 | Kannelmäki | Kannelmäki | eri |
| Kanneltalo (hm1-13) | Kaarela | 00420 | Kannelmäki | Kannelmäki | eri |
| Kivinokan uimaranta (pk1-11) | Kulosaari | 00810 | Herttoniemenranta | Herttoniemenranta | eri |
| Kontulan kelkkapuisto (pk1-12) | Mellunkylä | 00940 | Kontula - Vesala - Kivikko | Kontula | eri |
| Kontulan uimahalli (h-u7) | Mellunkylä | 00940 | Kontula - Vesala - Kivikko | Kontula | eri |
| Kumpulan maauimala (pk1-15) | Kumpula | 00560 | Toukola - Kumpula - Vanhakaupunki | Toukola | eri |
| Kuusiluoto (pk1-16) | Viikki | 00560 | Toukola - Kumpula - Vanhakaupunki | Toukola | eri |
| Laajasalon uimaranta (pk1-17) | Laajasalo | 00840 | Yliskylä | Yliskylä | eri |
| Lastentarhamuseo (x18) | Alppiharju | 00500 | Sörnäinen - Harju | Sörnäinen | eri |
| Lauttasaaren uimaranta (Kasinonranta) (hm1-14) | Lauttasaari | 00200 | Pohjois-Lauttasaari | Pohjois-Lauttasaari | eri |
| Leikkipuisto Brahe (hp1-6) | Alppiharju | 00510 | Alppila - Vallila | Alppila | eri |
| Leikkipuisto Etupelto (hp1-1) | Pakila | 00680 | Itä-Pakila | Itä-Pakila | eri |
| Leikkipuisto Haruspuisto (hp1-8) | Vuosaari | 00980 | Etelä-Vuosaari | Etelä-Vuosaari | eri |
| Leikkipuisto Hilleri (hp1-9) | Herttoniemi | 00800 | Länsi-Herttoniemi | Länsi-Herttoniemi | eri |
| Leikkipuisto Ida (hp1-10) | Haaga | 00400 | Pohjois-Haaga | Pohjois-Haaga | eri |
| Leikkipuisto Intia (hp1-11) | Kumpula | 00560 | Toukola - Kumpula - Vanhakaupunki | Toukola | eri |
| Leikkipuisto Iso-Antti (hp1-12) | Vartiokylä | 00930 | Itäkeskus - Marjaniemi | Itäkeskus | eri |
| Leikkipuisto Isonneva (hp1-13) | Haaga | 00320 | Etelä-Haaga | Etelä-Haaga | eri |
| Leikkipuisto Kankarepuisto (hp1-14) | Suurmetsä | 00770 | Jakomäki - Alppikylä | Jakomäki | eri |
| Leikkipuisto Kannelmäki (hp1-15) | Kaarela | 00420 | Kannelmäki | Kannelmäki | eri |
| Leikkipuisto Kesanto (hp1-16) | Suutarila | 00740 | Siltamäki | Siltamäki | eri |
| Leikkipuisto Kiikku (hp1-17) | Mellunkylä | 00940 | Kontula - Vesala - Kivikko | Kontula | eri |
| Leikkipuisto Kiiltotähti (hp1-18) | Laajasalo | 00840 | Yliskylä | Yliskylä | eri |
| Leikkipuisto Kipinäpuisto (hp1-20) | Mellunkylä | 00940 | Kontula - Vesala - Kivikko | Kontula | eri |
| Leikkipuisto Kotinummi (hp2-1) | Tapaninkylä | 00700 | Malmi | Malmi | eri |
| Leikkipuisto Kurranummi (hp2-2) | Tapaninkylä | 00730 | Tapanila | Tapanila | eri |
| Leikkipuisto Lahnalahti (hp2-3) | Lauttasaari | 00200 | Pohjois-Lauttasaari | Pohjois-Lauttasaari | eri |
| Leikkipuisto Lampi (hp2-4) | Mellunkylä | 00940 | Kontula - Vesala - Kivikko | Kontula | eri |
| Leikkipuisto Laurinniitty (hp2-5) | Haaga | 00440 | Lassila | Lassila | eri |
| Leikkipuisto Lehdokki (hp2-6) | Pasila | 00520 | Itä- ja Keski-Pasila | Itä- ja Keski-Pasila | eri |
| Leikkipuisto Linnunrata (hp2-7) | Suutarila | 00740 | Siltamäki | Siltamäki | eri |
| Leikkipuisto Lohikäärmepuisto (hp2-8) | Vuosaari | 00980 | Etelä-Vuosaari | Etelä-Vuosaari | eri |
| Leikkipuisto Loru (hp2-19) | Kluuvi | 00100 | Helsinki keskusta - Etu-Töölö | Helsinki keskusta | eri |
| Leikkipuisto Maasälpä (hp2-9) | Malmi | 00710 | Pihlajamäki - Viikinmäki | Pihlajamäki | eri |
| Leikkipuisto Maatulli (hp2-10) | Suutarila | 00750 | Tapulikaupunki | Tapulikaupunki | eri |
| Leikkipuisto Maunula (x34) | Oulunkylä | 00630 | Maunula | Maunula | eri |
| Leikkipuisto Mellunmäki (x32) | Mellunkylä | 00970 | Mellunmäki | Mellunmäki | eri |
| Leikkipuisto Mustakivi (hp2-12) | Vuosaari | 00980 | Etelä-Vuosaari | Etelä-Vuosaari | eri |
| Leikkipuisto Myllynsiipi (hp2-13) | Vartiokylä | 00920 | Myllypuro | Myllypuro | eri |
| Leikkipuisto Nuoli (hp2-15) | Pitäjänmäki | 00370 | Reimarla | Reimarla | eri |
| Leikkipuisto Nurkka (hp2-16) | Suurmetsä | 00760 | Puistola - Heikinlaakso | Puistola | eri |
| Leikkipuisto Orava (hp2-17) | Herttoniemi | 00800 | Länsi-Herttoniemi | Länsi-Herttoniemi | eri |
| Leikkipuisto Pihlajisto (hp3-2) | Malmi | 00710 | Pihlajamäki - Viikinmäki | Pihlajamäki | eri |
| Leikkipuisto Piika (lp-s7) | Kaarela | 00410 | Malminkartano | Malminkartano | eri |
| Leikkipuisto Roihuvuori (hp2-18) | Herttoniemi | 00820 | Roihuvuori | Roihuvuori | eri |
| Leikkipuisto Rudolf (hp3-1) | Laajasalo | 00870 | Gunillanmäki - Hevossalmi | Gunillanmäki | eri |
| Leikkipuisto Ruoholahti (x28) | Jätkäsaari | 00180 | Kamppi - Ruoholahti | Kamppi | eri |
| Leikkipuisto Rusettipuisto (lp-s8) | Vartiokylä | 00900 | Puotinharju | Puotinharju | eri |
| Leikkipuisto Rusthollari (hp3-11) | Vartiokylä | 00910 | Puotila | Puotila | eri |
| Leikkipuisto Sanna (lp-s9) | Pasila | 00240 | Länsi-Pasila | Länsi-Pasila | eri |
| Leikkipuisto Strömberg (hp3-5) | Pitäjänmäki | 00380 | Pitäjänmäen yritysalue | Pitäjänmäen yritysalue | eri |
| Leikkipuisto Taivallahti (hp3-6) | Etu-Töölö | 00260 | Keski-Töölö | Keski-Töölö | eri |
| Leikkipuisto Torpparinmäki (hp3-9) | Tuomarinkylä | 00690 | Torpparinmäki | Torpparinmäki | eri |
| Leikkipuisto Trumpetti (hp3-12) | Kaarela | 00420 | Kannelmäki | Kannelmäki | eri |
| Leikkipuisto Tullinpuomi (hp3-13) | Laakso | 00270 | Pohjois-Meilahti | Pohjois-Meilahti | eri |
| Leikkipuisto Tuorinniemi (hp3-14) | Herttoniemi | 00810 | Herttoniemenranta | Herttoniemenranta | eri |
| Leikkipuisto Ulvila (hp3-15) | Munkkiniemi | 00350 | Munkkivuori - Niemenmäki | Munkkivuori | eri |
| Leikkipuisto Viiri (hp3-16) | Haaga | 00300 | Pikku Huopalahti | Pikku Huopalahti | eri |
| Leo's Helsinki Outlet (v19) | Kuninkaala | 00760 | Puistola - Heikinlaakso | Puistola | eri |
| Leo's Helsinki, Roihupelto (pk2-4) | Vartiokylä | 00880 | Keski-Herttoniemi - Roihupelto | Keski-Herttoniemi | eri |
| Linnanmäki (x4) | Alppiharju | 00510 | Alppila - Vallila | Alppila | eri |
| Luonnontieteellinen museo (p6) | Etu-Töölö | 00100 | Helsinki keskusta - Etu-Töölö | Helsinki keskusta | eri |
| Luuppi skeittihalli (h-n3) | Mellunkylä | 00940 | Kontula - Vesala - Kivikko | Kontula | eri |
| Marjaniemen uimaranta (pk2-7) | Vartiokylä | 00930 | Itäkeskus - Marjaniemi | Itäkeskus | eri |
| Maunula-talo (hm2-5) | Oulunkylä | 00630 | Maunula | Maunula | eri |
| Mini-Tali, Talin puttirata (tf-1) | Pitäjänmäki | 00370 | Reimarla | Reimarla | eri |
| Mustikkamaan uimaranta (hm2-10) | Mustikkamaa-Korkeasaari | 00570 | Kulosaari | Kulosaari | eri |
| Natura Viva Vuosaaren melontakeskus (x13) | Vuosaari | 00980 | Etelä-Vuosaari | Etelä-Vuosaari | eri |
| Niskalan arboretum (v20) | Haltiala | 00670 | Paloheinä | Paloheinä | eri |
| Nykytaiteen museo Kiasma (hm2-12) | Kluuvi | 00100 | Helsinki keskusta - Etu-Töölö | Helsinki keskusta | eri |
| Palettilammen uimaranta (x35) | Kaarela | 00430 | Maununneva - Kuninkaantammi | Maununneva | eri |
| Paloheinän pulkkamäki (n7) | Haltiala | 00630 | Maunula | Maunula | eri |
| Paradox Museum (x8) | Kluuvi | 00100 | Helsinki keskusta - Etu-Töölö | Helsinki keskusta | eri |
| Perhetalo Kajuutta (hp3-10) | Vuosaari | 00980 | Etelä-Vuosaari | Etelä-Vuosaari | eri |
| Pihlajamäen hiidenkirnut (hm2-14) | Malmi | 00710 | Pihlajamäki - Viikinmäki | Pihlajamäki | eri |
| Pihlajamäen nuorisopuisto (h-n1) | Malmi | 00710 | Pihlajamäki - Viikinmäki | Pihlajamäki | eri |
| Pihlajasaari (b3) | – | 00150 | Punavuori - Eira - Hernesaari | Punavuori | eri |
| Pikkukosken uimaranta (pk2-10) | Oulunkylä | 00650 | Veräjämäki | Veräjämäki | eri |
| Puotilan uimaranta (hm2-16) | Vartiokylä | 00910 | Puotila | Puotila | eri |
| Roihuvuoren kirsikkapuisto (hm2-17) | Herttoniemi | 00880 | Keski-Herttoniemi - Roihupelto | Keski-Herttoniemi | eri |
| Roihuvuoren pumptrack (tp-1) | Herttoniemi | 00820 | Roihuvuori | Roihuvuori | eri |
| Sea Life Helsinki (x3) | Alppiharju | 00510 | Alppila - Vallila | Alppila | eri |
| Seikkailupuisto Korkee Mustikkamaa (x10) | Mustikkamaa-Korkeasaari | 00570 | Kulosaari | Kulosaari | eri |
| Seikkailupuisto Korkee Paloheinä (x11) | Haltiala | 00670 | Paloheinä | Paloheinä | eri |
| Seikkailupuisto Zippy (pk3-1) | Munkkiniemi | 00350 | Munkkivuori - Niemenmäki | Munkkivuori | eri |
| Siltamäen uimahalli (h-u8) | Suutarila | 00740 | Siltamäki | Siltamäki | eri |
| Sisä-Hattu (x23) | Lauttasaari | 00210 | Vattuniemi | Vattuniemi | eri |
| Skatan 4H-kotieläinpiha (pk3-4) | Vuosaari | 00990 | Aurinkolahti | Aurinkolahti | eri |
| Strömberginpuisto (pk3-7) | Pitäjänmäki | 00380 | Pitäjänmäen yritysalue | Pitäjänmäen yritysalue | eri |
| Suomen Ilmailumuseo (v4) | Veromies | 01530 | Veromiehenkylä | Veromiehenkylä | eri |
| Talin esteetön perhepolku (hm3-5) | Munkkiniemi | 00350 | Munkkivuori - Niemenmäki | Munkkivuori | eri |
| Tapaninvainion uimaranta (pk3-11) | Tapaninkylä | 00780 | Tapaninvainio | Tapaninvainio | eri |
| Teatterimuseo (x7) | Länsisatama | 00180 | Kamppi - Ruoholahti | Kamppi | eri |
| Tekniikan museo (hm3-6) | Vanhakaupunki | 00560 | Toukola - Kumpula - Vanhakaupunki | Toukola | eri |
| Teurastamo (x21) | Hermanni | 00580 | Kalasatama - Kyläsaari | Kalasatama | eri |
| Tikkurilan uimahalli (h-u12) | Viertola | 01300 | Tikkurila | Tikkurila | eri |
| Tuomarinkylän kartano ja Tuomarinkartanon ulkoilualue (hm3-8) | Tuomarinkylä | 00690 | Torpparinmäki | Torpparinmäki | eri |
| Tuorinniemen uimaranta (hm3-9) | Herttoniemi | 00810 | Herttoniemenranta | Herttoniemenranta | eri |
| Vallisaari (b2) | – | 00860 | Santahamina | Santahamina | eri |
| Vanhankaupunginkoski (hm3-11) | Vanhakaupunki | 00560 | Toukola - Kumpula - Vanhakaupunki | Toukola | eri |
| Veijarivuoren uimaranta (hm3-12) | Lauttasaari | 00210 | Vattuniemi | Vattuniemi | eri |
| Vuosaaren frisbeegolfrata (tf-3) | Vuosaari | 00980 | Etelä-Vuosaari | Etelä-Vuosaari | eri |
| Yrjönkadun uimahalli (p7) | Kamppi | 00100 | Helsinki keskusta - Etu-Töölö | Helsinki keskusta | eri |
| Funpark by Flamingo Spa (v5) | Pakkala | 01510 | Kirkonkylä-Veromäki | Kirkonkylä | eri |
| Jumbon kirjasto (v13) | Pakkala | 01510 | Kirkonkylä-Veromäki | Kirkonkylä | eri |
| Kartanonkosken liikuntapuisto (v12) | Pakkala | 01520 | Tammisto | Tammisto | eri |
| Koivuhaan lammasaitaus (v15) | Koivuhaka | 01300 | Tikkurila | Tikkurila | eri |
| Kuusijärven leikkipaikka (lp-g7) | Kuninkaanmäki | 01260 | Itä-Hakkila | Itä-Hakkila | eri |
| Kuusijärven pulkkamäki (sl7) | Kuninkaanmäki | 01260 | Itä-Hakkila | Itä-Hakkila | eri |
| Lastenkulttuurikeskus Pessi (v22) | Jokiniemi | 01300 | Tikkurila | Tikkurila | eri |
| Lastenkulttuurikeskus Pyykkitupa (v24) | Ojanko | 01200 | Hakunila | Hakunila | eri |
| Leikkipaikka Sinirikonpuisto (pk1-3) | Viertola | 01300 | Tikkurila | Tikkurila | eri |
| Leppäkorven uimaranta (pk2-5) | Leppäkorpi | 01450 | Korso | Korso | eri |
| Malminiityn frisbeegolfrata (tf-6) | Simonkylä | 01350 | Hiekkaharju | Hiekkaharju | eri |
| SuperPark Vantaa (v6) | Tammisto | 01510 | Kirkonkylä-Veromäki | Kirkonkylä | eri |
| Duudsonit Activity Park Espoo (es-x7) | Matinkylä | 02230 | Matinkylä | Matinkylä | sama |
| Espoonlahden pumptrack (tp-4) | Espoonlahti | 02320 | Espoonlahti | Espoonlahti | sama |
| Espoonlahden uimahalli (es-u6) | Espoonlahti | 02320 | Espoonlahti | Espoonlahti | sama |
| Haukilahden uimaranta (es-p5) | Haukilahti | 02170 | Haukilahti | Haukilahti | sama |
| Hiirisuon asukaspuisto (lp-s1) | Kalajärvi | 02970 | Kalajärvi | Kalajärvi | sama |
| Karakallion asukaspuisto (lp-s3) | Karakallio | 02620 | Karakallio | Karakallio | sama |
| Keski-Espoon uimahalli (es-u5) | Espoon Keskus | 02770 | Espoon Keskus | Espoon Keskus | sama |
| Kivenlahden asukaspuisto (lp-s4) | Espoonlahti | 02320 | Espoonlahti | Espoonlahti | sama |
| Kylätalo Palttinan asukaspuisto (lp-s5) | Kauklahti | 02780 | Kauklahti | Kauklahti | sama |
| Latokasken asukaspuisto (lp-s6) | Latokaski | 02340 | Latokaski | Latokaski | sama |
| Mankkaan asukaspuisto (lp-s13) | Mankkaa | 02180 | Mankkaa | Mankkaa | sama |
| Matinkylän BMX-rata (tp-6) | Matinkylä | 02230 | Matinkylä | Matinkylä | sama |
| Matinkylän asukaspuisto (es-p12) | Matinkylä | 02230 | Matinkylä | Matinkylä | sama |
| Matinkylän uimahalli (es-p4) | Matinkylä | 02230 | Matinkylä | Matinkylä | sama |
| Matinkylän uimarannan leikkipaikka (lp-g4) | Matinkylä | 02230 | Matinkylä | Matinkylä | sama |
| Museo Leikki (es-p2) | Tapiola | 02100 | Tapiola | Tapiola | sama |
| Näyttelykeskus WeeGee (EMMA ja KAMU) (es-p3) | Tapiola | 02100 | Tapiola | Tapiola | sama |
| Olarin asukaspuisto (lp-s14) | Olari | 02210 | Olari | Olari | sama |
| Puolarmaarin pumptrack (tp-5) | Olari | 02210 | Olari | Olari | sama |
| Siikajärven uimaranta (pk3-2) | Siikajärvi | 02860 | Siikajärvi | Siikajärvi | sama |
| Soukan asukaspuisto (es-p13) | Soukka | 02360 | Soukka | Soukka | sama |
| Syvänsalmenpuiston leikkipaikka (lp-g3) | Kaitaa | 02260 | Kaitaa | Kaitaa | sama |
| Tapiolan asukaspuisto (es-p6) | Pohjois-Tapiola | 02130 | Pohjois-Tapiola | Pohjois-Tapiola | sama |
| Tapiolan kirjasto (es-p1) | Tapiola | 02100 | Tapiola | Tapiola | sama |
| Tremanskärrin luontopolku (es-n5) | Kalajärvi | 02970 | Kalajärvi | Kalajärvi | sama |
| Tuohisniityn leikkipaikka (lp-g5) | Viherlaakso | 02710 | Viherlaakso | Viherlaakso | sama |
| Vaakkoin ulkoilualue ja Saarijärven uimapaikka (pk3-13) | Lakisto | 02980 | Lakisto | Lakisto | sama |
| Viherkallion asukaspuisto (lp-s17) | Viherlaakso | 02710 | Viherlaakso | Viherlaakso | sama |
| Westendin uimaranta (pk3-17) | Westend | 02160 | Westend | Westend | sama |
| Arabianrannan kirjasto (pk1-6) | Toukola | 00560 | Toukola - Kumpula - Vanhakaupunki | Toukola | sama |
| Fazer Experience -vierailukeskus (v3) | Vaarala | 01230 | Vaarala | Vaarala | sama |
| Hakunilan uimahalli (h-u11) | Hakunila | 01200 | Hakunila | Hakunila | sama |
| Kallion kirjasto (p3) | Kallio | 00530 | Kallio | Kallio | sama |
| Korson uimahalli (h-u14) | Korso | 01450 | Korso | Korso | sama |
| Kumpulan koulukasvitarha (h-n2) | Käpylä | 00610 | Käpylä | Käpylä | sama |
| Lasten kaupunki (p4) | Kruununhaka | 00170 | Kruununhaka | Kruununhaka | sama |
| Leikkiluola (x27) | Kallio | 00530 | Kallio | Kallio | sama |
| Leikkipuisto Arabia (hp1-5) | Toukola | 00560 | Toukola - Kumpula - Vanhakaupunki | Toukola | sama |
| Leikkipuisto Filpus (hp1-7) | Malmi | 00700 | Malmi | Malmi | sama |
| Leikkipuisto Kimmo (hp1-19) | Käpylä | 00610 | Käpylä | Käpylä | sama |
| Leikkipuisto Linja (p11) | Kallio | 00530 | Kallio | Kallio | sama |
| Leikkipuisto Munkki (hp2-11) | Munkkiniemi | 00330 | Munkkiniemi | Munkkiniemi | sama |
| Leikkipuisto Mäkitorppa (hp2-14) | Oulunkylä | 00640 | Oulunkylä - Patola | Oulunkylä | sama |
| Leikkipuisto Santahamina (lp-s10) | Santahamina | 00860 | Santahamina | Santahamina | sama |
| Leikkipuisto Seppä (hp3-4) | Punavuori | 00150 | Punavuori - Eira - Hernesaari | Punavuori | sama |
| Leikkipuisto Traktori (lp-s11) | Malmi | 00700 | Malmi | Malmi | sama |
| Leikkipuisto Viikkari (hp3-7) | Viikki | 00790 | Viikki | Viikki | sama |
| Leikkipuisto Vähätupa (hp3-8) | Konala | 00390 | Konala | Konala | sama |
| Linnunlaulun silta (hm1-16) | Kallio | 00530 | Kallio | Kallio | sama |
| Longinojan luontopolku (hm2-1) | Malmi | 00700 | Malmi | Malmi | sama |
| Malmin kentän pumptrack (tp-2) | Malmi | 00700 | Malmi | Malmi | sama |
| Malmin uimahalli (h-u6) | Malmi | 00700 | Malmi | Malmi | sama |
| Malminkartanon harrastushalli (h-n4) | Konala | 00390 | Konala | Konala | sama |
| Malmitalo (hm2-3) | Malmi | 00700 | Malmi | Malmi | sama |
| Martinlaakson uimahalli (h-u13) | Martinlaakso | 01620 | Martinlaakso | Martinlaakso | sama |
| Munkkiniemen frisbeegolfrata (tf-2) | Munkkiniemi | 00330 | Munkkiniemi | Munkkiniemi | sama |
| Munkkiniemen uimaranta (hm2-8) | Munkkiniemi | 00330 | Munkkiniemi | Munkkiniemi | sama |
| Myyrmäen uimahalli (h-u10) | Myyrmäki | 01600 | Myyrmäki | Myyrmäki | sama |
| Mäkelänrinteen uintikeskus (h-u3) | Vallila | 00550 | Vallila - Hermanni | Vallila | sama |
| Nukketeatteri Sampo (hm2-11) | Kaartinkaupunki | 00130 | Kaartinkaupunki | Kaartinkaupunki | sama |
| Ratikkamuseo (x5) | Taka-Töölö | 00250 | Taka-Töölö | Taka-Töölö | sama |
| Rikhardinkadun kirjasto (p2) | Kaartinkaupunki | 00130 | Kaartinkaupunki | Kaartinkaupunki | sama |
| SkyWheel Helsinki (x36) | Katajanokka | 00160 | Katajanokka | Katajanokka | sama |
| Stadionin torni (x9) | Taka-Töölö | 00250 | Taka-Töölö | Taka-Töölö | sama |
| Suvilahden graffitiaita ja skeittipuisto (x20) | Kalasatama | 00540 | Kalasatama - Sompasaari | Kalasatama | sama |
| Taivaskallio (hm3-4) | Käpylä | 00610 | Käpylä | Käpylä | sama |
| Talvipuutarha (x15) | Taka-Töölö | 00250 | Taka-Töölö | Taka-Töölö | sama |
| Tammiston luonnonsuojelualue (v16) | Tammisto | 01520 | Tammisto | Tammisto | sama |
| Tervasaari (hm3-7) | Kruununhaka | 00170 | Kruununhaka | Kruununhaka | sama |
| Töölön kirjasto (hm3-10) | Taka-Töölö | 00250 | Taka-Töölö | Taka-Töölö | sama |
| Kaupunkikulttuurikeskus Mosaiikki (v26) | Kivistö | 01700 | Kivistö | Kivistö | sama |
| Kormuniityn lammasaitaus (pk1-13) | Hakunila | 01200 | Hakunila | Hakunila | sama |
| Lastenkulttuurikeskus Toteemi (v23) | Myyrmäki | 01600 | Myyrmäki | Myyrmäki | sama |
| Leikkipaikka Delfiiniaukio (lp-g8) | Myyrmäki | 01600 | Myyrmäki | Myyrmäki | sama |
| Leikkipaikka Timanttikiteenpuisto (lp-g6) | Kivistö | 01700 | Kivistö | Kivistö | sama |
| Leikkipaikka Åvik (v7) | Tikkurila | 01300 | Tikkurila | Tikkurila | sama |
| Monitoimikeskus Lumo (v25) | Korso | 01450 | Korso | Korso | sama |
| Soltorpin lasten luontopolku (pk3-5) | Hämeenkylä | 01630 | Hämeenkylä | Hämeenkylä | sama |
| Tikkurilan kirjasto (v14) | Tikkurila | 01300 | Tikkurila | Tikkurila | sama |
| Vantaan historian museo (v1) | Tikkurila | 01300 | Tikkurila | Tikkurila | sama |
| Vetokannaksen uimaranta (pk3-15) | Kaivoksela | 01610 | Kaivoksela | Kaivoksela | sama |
