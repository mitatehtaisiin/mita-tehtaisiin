# Kaupunginosat (district)

Täytetty tools/fill-area.py:llä. Kohteita 317, alun perin epävarmoja 77.

Päivitetty 7.12.2026 tools/resolve-area.py:llä: 55 monitulkintaista (useita ehdokkaita) on ratkaistu. Valittu on ehdokas, joka vastaa Palvelukartan osa-aluetta (tai kaupunginosaa) kohteen koordinaateissa, muuten Nominatimin pienin alue. Kauniaisten uimahalli näytetään kuntana. Muutoksia dataan 27, muut ehdokkaat olivat jo valittuina. Epävarmoiksi jäävät vain pk-seudun ulkopuoliset kohteet, joilla näytetään kunnan nimi (muni). Rivin viimeisessä sarakkeessa lukee "ratkaistu: syy (oli X); ehdokkaat". Lähteet: Palvelukartan aluejako (api.hel.fi/servicemap, osa-alue ennen kaupunginosaa) unit-id:llisille ja Nominatim (© OpenStreetMap-tekijät) muille.

Epävarma = tyhjä tulos, tulos sama kuin kaupunki, useita ehdokkaita (Nominatimin suburb / neighbourhood / quarter eroavat) tai kohde pk-seudun ulkopuolella (kunta kenttään muni, kaupunginosaa ei näytetä). Palvelukartan osa-alue ja kaupunginosa (esim. Ala-Malmi / Malmi) ovat sisäkkäisiä, eivät kilpailevia: valittu on osa-alue, ja pari näkyy sulkeissa.

| id | Kohde | district | Kunta | Lähde | Epävarma |
|---|---|---|---|---|---|
| a1 | Fallkullan kotieläintila | Malmin lentokenttä | Helsinki | Palvelukartta | (osa-alue / kaupunginosa: Malmi / Malmin lentokenttä) |
| a2 | Katrinebergin 4H-kotieläinpiha | Piispankylä | Vantaa | Nominatim | ratkaistu: Palvelukartan kaupunginosa; ehdokkaat: Piispankylä / Vantaanpuisto |
| es-k1 | Kirkkonummen uimahalli |  | Kirkkonummi | Nominatim (Palvelukartta tyhjä) | pk-seudun ulkopuolella (Kirkkonummi): kunta kenttään muni; useita ehdokkaita: Keskinen Kirkkonummi / Keskusta / Kirkkolaakso |
| es-k10 | Asukaspuisto Veikonvintti |  | Kirkkonummi | Nominatim | pk-seudun ulkopuolella (Kirkkonummi): kunta kenttään muni; useita ehdokkaita: Lillberga / Pohjoinen Kirkkonummi / Veikkola |
| es-k11 | Veikkolan kirjasto |  | Kirkkonummi | Nominatim | pk-seudun ulkopuolella (Kirkkonummi): kunta kenttään muni; useita ehdokkaita: Kuusela / Pohjoinen Kirkkonummi / Veikkola |
| es-k12 | Lamminjärven uimaranta |  | Kirkkonummi | Nominatim (Palvelukartta tyhjä) | pk-seudun ulkopuolella (Kirkkonummi): kunta kenttään muni; useita ehdokkaita: Lillberga / Pohjoinen Kirkkonummi / Veikkola |
| es-k13 | Asukaspuisto Fyyri |  | Kirkkonummi | Nominatim | pk-seudun ulkopuolella (Kirkkonummi): kunta kenttään muni; useita ehdokkaita: Keskinen Kirkkonummi / Keskusta / Pappilanmäki |
| es-k14 | Väransbyn virkistysalue |  | Kirkkonummi | Nominatim | pk-seudun ulkopuolella (Kirkkonummi): kunta kenttään muni |
| es-k2 | Kirjastotalo Fyyri |  | Kirkkonummi | Nominatim (Palvelukartta tyhjä) | pk-seudun ulkopuolella (Kirkkonummi): kunta kenttään muni; useita ehdokkaita: Keskinen Kirkkonummi / Keskusta / Pappilanmäki |
| es-k3 | Meikon luonnonsuojelualue |  | Kirkkonummi | Nominatim | pk-seudun ulkopuolella (Kirkkonummi): kunta kenttään muni; useita ehdokkaita: Keskinen Kirkkonummi / Myllykylä |
| es-k4 | Linlon saari |  | Kirkkonummi | Nominatim | pk-seudun ulkopuolella (Kirkkonummi): kunta kenttään muni; useita ehdokkaita: Eteläinen Kirkkonummi / Upinniemi |
| es-k5 | Porkkalanniemen virkistysalue |  | Kirkkonummi | Nominatim | pk-seudun ulkopuolella (Kirkkonummi): kunta kenttään muni; useita ehdokkaita: Eteläinen Kirkkonummi / Porkkala |
| es-k6 | Pähkinäpolku |  | Kirkkonummi | Nominatim (Palvelukartta tyhjä) | pk-seudun ulkopuolella (Kirkkonummi): kunta kenttään muni; useita ehdokkaita: Lillberga / Pohjoinen Kirkkonummi / Veikkola |
| es-k7 | Kantvikin leikki- ja urheilupuisto |  | Kirkkonummi | Nominatim | pk-seudun ulkopuolella (Kirkkonummi): kunta kenttään muni; useita ehdokkaita: Eteläinen Kirkkonummi / Kantvik |
| es-k8 | Kaarniaispolku |  | Kirkkonummi | Nominatim (Palvelukartta tyhjä) | pk-seudun ulkopuolella (Kirkkonummi): kunta kenttään muni; useita ehdokkaita: Kuusela / Pohjoinen Kirkkonummi / Veikkola |
| es-k9 | Syväjärven uimaranta |  | Kirkkonummi | Nominatim (Palvelukartta tyhjä) | pk-seudun ulkopuolella (Kirkkonummi): kunta kenttään muni; useita ehdokkaita: Eteläinen Kirkkonummi / Kantvik |
| es-n1 | Villa Elfvikin luontopolku | Ruukinranta | Espoo | Nominatim | ratkaistu: Palvelukartan osa-alue (oli Laajalahti); ehdokkaat: Elfvik / Laajalahti / Ruukinranta |
| es-n2 | Nuuksio ja luontokeskus Haltia | Nuuksionpää | Espoo | Nominatim | ratkaistu: Palvelukartan osa-alue (oli Nuuksio); ehdokkaat: Nuuksio / Nuuksionpää / Vanha-Espoo |
| es-n3 | Hanikan luontopolku | Soukanniemi | Espoo | Palvelukartta | (osa-alue / kaupunginosa: Soukanniemi / Soukka) |
| es-n4 | Maahisenkierros | Nuuksionpää | Espoo | Palvelukartta | (osa-alue / kaupunginosa: Nuuksio / Nuuksionpää) |
| es-p1 | Tapiolan kirjasto | Tapiolan Keskus | Espoo | Palvelukartta | (osa-alue / kaupunginosa: Tapiola / Tapiolan Keskus) |
| es-p12 | Matinkylän asukaspuisto | Matinlahti | Espoo | Palvelukartta | (osa-alue / kaupunginosa: Matinkylä / Matinlahti) |
| es-p13 | Soukan asukaspuisto | Soukanmäki | Espoo | Palvelukartta | (osa-alue / kaupunginosa: Soukanmäki / Soukka) |
| es-p14 | Suvelan asukaspuisto | Suvela | Espoo | Palvelukartta | (osa-alue / kaupunginosa: Espoon Keskus / Suvela) |
| es-p16 | Sellon kirjasto | Etelä-Leppävaara | Espoo | Palvelukartta | (osa-alue / kaupunginosa: Etelä-Leppävaara / Leppävaara) |
| es-p2 | Museo Leikki | Länsikorkee | Espoo | Palvelukartta | (osa-alue / kaupunginosa: Länsikorkee / Tapiola) |
| es-p3 | Näyttelykeskus WeeGee (EMMA ja KAMU) | Länsikorkee | Espoo | Palvelukartta | (osa-alue / kaupunginosa: Länsikorkee / Tapiola) |
| es-p4 | Matinkylän uimahalli | Matinkylän Keskus | Espoo | Palvelukartta | (osa-alue / kaupunginosa: Matinkylä / Matinkylän Keskus) |
| es-p7 | Leo's Espoo Laajalahti | Pohjois-Laajalahti | Espoo | Nominatim | ratkaistu: Palvelukartan osa-alue (oli Laajalahti); ehdokkaat: Laajalahti / Pohjois-Laajalahti |
| es-p8 | Angry Birds -puisto, Suurpelto | Henttaa | Espoo | Nominatim | ratkaistu: Palvelukartan kaupunginosa; ehdokkaat: Henttaa / Klaris |
| es-s1 | Leppävaaran uimahalli | Pohjois-Leppävaara | Espoo | Palvelukartta | (osa-alue / kaupunginosa: Leppävaara / Pohjois-Leppävaara) |
| es-s2 | Leppävaaran maauimala | Pohjois-Leppävaara | Espoo | Palvelukartta | (osa-alue / kaupunginosa: Leppävaara / Pohjois-Leppävaara) |
| es-s3 | Virkistysuimala Neidonkeidas |  | Lohja | Nominatim | pk-seudun ulkopuolella (Lohja): kunta kenttään muni; useita ehdokkaita: Liikekeskusta / Lohja |
| es-s4 | Serena-vesipuisto | Lahnus | Espoo | Nominatim | ratkaistu: Palvelukartan osa-alue; ehdokkaat: Lahnus / Pohjois-Espoo |
| es-sp1 | Yleisöluistelu Espoonlahden jäähallissa | Espoonlahden keskus | Espoo | Nominatim | ratkaistu: Palvelukartan osa-alue (oli Espoonlahti); ehdokkaat: Espoonlahden keskus / Espoonlahti |
| es-sp2 | Leiki ja liiku 5–6-vuotiaille | Länsikorkee | Espoo | Nominatim | ratkaistu: Palvelukartan osa-alue (oli Tapiola); ehdokkaat: Ahertaja / Länsikorkee / Tapiola |
| es-u5 | Keski-Espoon uimahalli | Kirkkojärvi | Espoo | Palvelukartta | (osa-alue / kaupunginosa: Espoon Keskus / Kirkkojärvi) |
| es-u6 | Espoonlahden uimahalli | Espoonlahden Keskus | Espoo | Palvelukartta | (osa-alue / kaupunginosa: Espoonlahden Keskus / Espoonlahti) |
| es-u7 | Kauniaisten uimahalli |  | Kauniainen | Nominatim | ratkaistu: Kauniainen näytetään kuntana (muni); ehdokkaat: 4. kaupunginosa / Mäntymäki |
| es-x1 | Laguunin vesipuisto Keilaniemi | Otaniemi | Espoo | Nominatim | ratkaistu: pienempi alue (OSM neighbourhood); ehdokkaat: Keilaniemi / Otaniemi |
| es-x10 | Matinniityn minigolf | Matinkylä | Espoo | Nominatim | ratkaistu: Palvelukartan kaupunginosa; ehdokkaat: Matinkylä / Matinlaakso |
| es-x2 | Seikkailupuisto Huippu | Pohjois-Leppävaara | Espoo | Palvelukartta | (osa-alue / kaupunginosa: Leppävaara / Pohjois-Leppävaara) |
| es-x3 | Natura Viva Nuuksion Haukanpesä | Nuuksionpää | Espoo | Palvelukartta | (osa-alue / kaupunginosa: Nuuksio / Nuuksionpää) |
| es-x4 | Mauri Kunnas -näyttely | Länsikorkee | Espoo | Nominatim | ratkaistu: Palvelukartan osa-alue (oli Tapiola); ehdokkaat: Ahertaja / Länsikorkee / Tapiola |
| es-x5 | Nuuksion Poropuisto | Nuuksionpää | Espoo | Palvelukartta | (osa-alue / kaupunginosa: Nuuksio / Nuuksionpää) |
| es-x6 | Leo's Espoo Suomenoja | Eestinmalmi | Espoo | Nominatim | ratkaistu: Palvelukartan osa-alue (oli Nöykkiö); ehdokkaat: Eestinmalmi / Nöykkiö |
| es-x7 | Duudsonit Activity Park Espoo | Matinkylän Keskus | Espoo | Palvelukartta | (osa-alue / kaupunginosa: Matinkylä / Matinkylän Keskus) |
| es-x8 | LeikkiKylä | Pohjois-Leppävaara | Espoo | Nominatim | ratkaistu: Palvelukartan osa-alue (oli Leppävaara); ehdokkaat: Gransinmäki / Leppävaara / Pohjois-Leppävaara |
| es-x9 | Gallen-Kallelan Museo, Tarvaspää | Ruukinranta | Espoo | Palvelukartta | (osa-alue / kaupunginosa: Laajalahti / Ruukinranta) |
| h-n1 | Pihlajamäen nuorisopuisto | Pihlajisto | Helsinki | Palvelukartta | (osa-alue / kaupunginosa: Malmi / Pihlajisto) |
| h-n3 | Luuppi skeittihalli | Kontula | Helsinki | Palvelukartta | (osa-alue / kaupunginosa: Kontula / Mellunkylä) |
| h-u2 | Jakomäen uimahalli | Jakomäki | Helsinki | Palvelukartta | (osa-alue / kaupunginosa: Jakomäki / Suurmetsä) |
| h-u5 | Kallion uimahalli | Harju | Helsinki | Nominatim | ratkaistu: Palvelukartan osa-alue (oli Alppiharju); ehdokkaat: Alppiharju / Harju / Kurvi |
| h-u6 | Malmin uimahalli | Ala-Malmi | Helsinki | Palvelukartta | (osa-alue / kaupunginosa: Ala-Malmi / Malmi) |
| h-u7 | Kontulan uimahalli | Kontula | Helsinki | Palvelukartta | (osa-alue / kaupunginosa: Kontula / Mellunkylä) |
| h-u8 | Siltamäen uimahalli | Siltamäki | Helsinki | Palvelukartta | (osa-alue / kaupunginosa: Siltamäki / Suutarila) |
| h-u9 | Vuosaaren uimahalli | Keski-Vuosaari | Helsinki | Nominatim | ratkaistu: Palvelukartan osa-alue (oli Vuosaari); ehdokkaat: Keski-Vuosaari / Vuosaari |
| hm1-1 | Alakivenpuisto | Vartiokylä | Helsinki | Nominatim | ratkaistu: Palvelukartan kaupunginosa; ehdokkaat: Puu-Myllypuro / Vartiokylä |
| hm1-10 | Haagan Alppiruusupuisto | Pohjois-Haaga | Helsinki | Palvelukartta | (osa-alue / kaupunginosa: Haaga / Pohjois-Haaga) |
| hm1-13 | Kanneltalo | Kannelmäki | Helsinki | Palvelukartta | (osa-alue / kaupunginosa: Kaarela / Kannelmäki) |
| hm1-14 | Lauttasaaren uimaranta (Kasinonranta) | Myllykallio | Helsinki | Palvelukartta | (osa-alue / kaupunginosa: Lauttasaari / Myllykallio) |
| hm1-16 | Linnunlaulun silta | Linjat | Helsinki | Palvelukartta | (osa-alue / kaupunginosa: Kallio / Linjat) |
| hm1-3 | Alppikylänhuippu | Alppikylä | Helsinki | Nominatim | ratkaistu: Palvelukartan osa-alue (oli Suurmetsä); ehdokkaat: Alppikylä / Suurmetsä |
| hm1-8 | Aurinkolahden uimaranta | Aurinkolahti | Helsinki | Palvelukartta | (osa-alue / kaupunginosa: Aurinkolahti / Vuosaari) |
| hm1-9 | Fastholman lintutorni | Länsi-Herttoniemi | Helsinki | Palvelukartta | (osa-alue / kaupunginosa: Herttoniemi / Länsi-Herttoniemi) |
| hm2-1 | Longinojan luontopolku | Ala-Malmi | Helsinki | Palvelukartta | (osa-alue / kaupunginosa: Ala-Malmi / Malmi) |
| hm2-13 | Patterimäki | Pajamäki | Helsinki | Nominatim | ratkaistu: Palvelukartan osa-alue (oli Pitäjänmäki); ehdokkaat: Pajamäki / Pitäjänmäki |
| hm2-14 | Pihlajamäen hiidenkirnut | Pihlajamäki | Helsinki | Palvelukartta | (osa-alue / kaupunginosa: Malmi / Pihlajamäki) |
| hm2-16 | Puotilan uimaranta | Puotila | Helsinki | Palvelukartta | (osa-alue / kaupunginosa: Puotila / Vartiokylä) |
| hm2-17 | Roihuvuoren kirsikkapuisto | Roihuvuori | Helsinki | Palvelukartta | (osa-alue / kaupunginosa: Herttoniemi / Roihuvuori) |
| hm2-3 | Malmitalo | Ala-Malmi | Helsinki | Palvelukartta | (osa-alue / kaupunginosa: Ala-Malmi / Malmi) |
| hm2-4 | Maunulan maja (Maunulan ulkoilumaja) | Maunulanpuisto | Helsinki | Nominatim | ratkaistu: Palvelukartan osa-alue (oli Oulunkylä); ehdokkaat: Maunulanpuisto / Oulunkylä |
| hm2-5 | Maunula-talo | Maunula | Helsinki | Palvelukartta | (osa-alue / kaupunginosa: Maunula / Oulunkylä) |
| hm2-6 | MiG-21BIS-hävittäjä Verkkokauppa.comin näköalatasanteella | Jätkäsaari | Helsinki | Nominatim | ratkaistu: Palvelukartan osa-alue; ehdokkaat: Jätkäsaari / Saukonpaasi |
| hm2-7 | Mini-Tripla | Keski-Pasila | Helsinki | Nominatim | ratkaistu: Palvelukartan osa-alue (oli Pasila); ehdokkaat: Keski-Pasila / Pasila |
| hm2-8 | Munkkiniemen uimaranta | Vanha Munkkiniemi | Helsinki | Palvelukartta | (osa-alue / kaupunginosa: Munkkiniemi / Vanha Munkkiniemi) |
| hm2-9 | Mustasaari | Lehtisaari | Helsinki | Nominatim | ratkaistu: Palvelukartan osa-alue (oli Lauttasaari); ehdokkaat: Lauttasaari / Lehtisaari |
| hm3-12 | Veijarivuoren uimaranta | Vattuniemi | Helsinki | Palvelukartta | (osa-alue / kaupunginosa: Lauttasaari / Vattuniemi) |
| hm3-13 | Vuosaarenhuippu | Niinisaari | Helsinki | Nominatim | ratkaistu: Palvelukartan osa-alue (oli Vuosaari); ehdokkaat: Niinisaari / Vuosaari |
| hm3-3 | TAHTO-urheilumuseo | Taka-Töölö | Helsinki | Nominatim | ratkaistu: Palvelukartan osa-alue; ehdokkaat: Eläintarha / Taka-Töölö |
| hm3-5 | Talin esteetön perhepolku | Munkkivuori | Helsinki | Palvelukartta | (osa-alue / kaupunginosa: Munkkiniemi / Munkkivuori) |
| hm3-8 | Tuomarinkylän kartano ja Tuomarinkartanon ulkoilualue | Tuomarinkartano | Helsinki | Palvelukartta | (osa-alue / kaupunginosa: Tuomarinkartano / Tuomarinkylä) |
| hm3-9 | Tuorinniemen uimaranta | Herttoniemenranta | Helsinki | Palvelukartta | (osa-alue / kaupunginosa: Herttoniemenranta / Herttoniemi) |
| hp1-1 | Leikkipuisto Etupelto | Itä-Pakila | Helsinki | Palvelukartta | (osa-alue / kaupunginosa: Itä-Pakila / Pakila) |
| hp1-10 | Leikkipuisto Ida | Pohjois-Haaga | Helsinki | Palvelukartta | (osa-alue / kaupunginosa: Haaga / Pohjois-Haaga) |
| hp1-12 | Leikkipuisto Iso-Antti | Itäkeskus | Helsinki | Palvelukartta | (osa-alue / kaupunginosa: Itäkeskus / Vartiokylä) |
| hp1-13 | Leikkipuisto Isonneva | Etelä-Haaga | Helsinki | Nominatim | ratkaistu: Palvelukartan osa-alue (oli Haaga); ehdokkaat: Etelä-Haaga / Haaga |
| hp1-14 | Leikkipuisto Kankarepuisto | Jakomäki | Helsinki | Palvelukartta | (osa-alue / kaupunginosa: Jakomäki / Suurmetsä) |
| hp1-15 | Leikkipuisto Kannelmäki | Kannelmäki | Helsinki | Palvelukartta | (osa-alue / kaupunginosa: Kaarela / Kannelmäki) |
| hp1-16 | Leikkipuisto Kesanto | Töyrynummi | Helsinki | Palvelukartta | (osa-alue / kaupunginosa: Suutarila / Töyrynummi) |
| hp1-17 | Leikkipuisto Kiikku | Kontula | Helsinki | Palvelukartta | (osa-alue / kaupunginosa: Kontula / Mellunkylä) |
| hp1-18 | Leikkipuisto Kiiltotähti | Yliskylä | Helsinki | Palvelukartta | (osa-alue / kaupunginosa: Laajasalo / Yliskylä) |
| hp1-20 | Leikkipuisto Kipinäpuisto | Kivikko | Helsinki | Palvelukartta | (osa-alue / kaupunginosa: Kivikko / Mellunkylä) |
| hp1-3 | Leikkipaikka Sähköttäjänpuisto | Itä-Pasila | Helsinki | Palvelukartta | (osa-alue / kaupunginosa: Itä-Pasila / Pasila) |
| hp1-5 | Leikkipuisto Arabia | Arabianranta | Helsinki | Palvelukartta | (osa-alue / kaupunginosa: Arabianranta / Toukola) |
| hp1-6 | Leikkipuisto Brahe | Harju | Helsinki | Palvelukartta | (osa-alue / kaupunginosa: Alppiharju / Harju) |
| hp1-7 | Leikkipuisto Filpus | Ala-Malmi | Helsinki | Palvelukartta | (osa-alue / kaupunginosa: Ala-Malmi / Malmi) |
| hp1-8 | Leikkipuisto Haruspuisto | Meri-Rastila | Helsinki | Palvelukartta | (osa-alue / kaupunginosa: Meri-Rastila / Vuosaari) |
| hp1-9 | Leikkipuisto Hilleri | Länsi-Herttoniemi | Helsinki | Palvelukartta | (osa-alue / kaupunginosa: Herttoniemi / Länsi-Herttoniemi) |
| hp2-1 | Leikkipuisto Kotinummi | Tapanila | Helsinki | Palvelukartta | (osa-alue / kaupunginosa: Tapanila / Tapaninkylä) |
| hp2-10 | Leikkipuisto Maatulli | Tapulikaupunki | Helsinki | Palvelukartta | (osa-alue / kaupunginosa: Suutarila / Tapulikaupunki) |
| hp2-11 | Leikkipuisto Munkki | Vanha Munkkiniemi | Helsinki | Palvelukartta | (osa-alue / kaupunginosa: Munkkiniemi / Vanha Munkkiniemi) |
| hp2-12 | Leikkipuisto Mustakivi | Kallahti | Helsinki | Palvelukartta | (osa-alue / kaupunginosa: Kallahti / Vuosaari) |
| hp2-13 | Leikkipuisto Myllynsiipi | Myllypuro | Helsinki | Palvelukartta | (osa-alue / kaupunginosa: Myllypuro / Vartiokylä) |
| hp2-14 | Leikkipuisto Mäkitorppa | Patola | Helsinki | Palvelukartta | (osa-alue / kaupunginosa: Oulunkylä / Patola) |
| hp2-15 | Leikkipuisto Nuoli | Reimarla | Helsinki | Palvelukartta | (osa-alue / kaupunginosa: Pitäjänmäki / Reimarla) |
| hp2-16 | Leikkipuisto Nurkka | Puistola | Helsinki | Palvelukartta | (osa-alue / kaupunginosa: Puistola / Suurmetsä) |
| hp2-17 | Leikkipuisto Orava | Länsi-Herttoniemi | Helsinki | Palvelukartta | (osa-alue / kaupunginosa: Herttoniemi / Länsi-Herttoniemi) |
| hp2-18 | Leikkipuisto Roihuvuori | Roihuvuori | Helsinki | Palvelukartta | (osa-alue / kaupunginosa: Herttoniemi / Roihuvuori) |
| hp2-2 | Leikkipuisto Kurranummi | Tapanila | Helsinki | Palvelukartta | (osa-alue / kaupunginosa: Tapanila / Tapaninkylä) |
| hp2-20 | Leikkipaikka Kurkimäki | Kurkimäki | Helsinki | Palvelukartta | (osa-alue / kaupunginosa: Kurkimäki / Mellunkylä) |
| hp2-3 | Leikkipuisto Lahnalahti | Kotkavuori | Helsinki | Palvelukartta | (osa-alue / kaupunginosa: Kotkavuori / Lauttasaari) |
| hp2-5 | Leikkipuisto Laurinniitty | Lassila | Helsinki | Palvelukartta | (osa-alue / kaupunginosa: Haaga / Lassila) |
| hp2-6 | Leikkipuisto Lehdokki | Itä-Pasila | Helsinki | Palvelukartta | (osa-alue / kaupunginosa: Itä-Pasila / Pasila) |
| hp2-7 | Leikkipuisto Linnunrata | Siltamäki | Helsinki | Palvelukartta | (osa-alue / kaupunginosa: Siltamäki / Suutarila) |
| hp2-8 | Leikkipuisto Lohikäärmepuisto | Keski-Vuosaari | Helsinki | Palvelukartta | (osa-alue / kaupunginosa: Keski-Vuosaari / Vuosaari) |
| hp2-9 | Leikkipuisto Maasälpä | Pihlajamäki | Helsinki | Palvelukartta | (osa-alue / kaupunginosa: Malmi / Pihlajamäki) |
| hp3-1 | Leikkipuisto Rudolf | Yliskylä | Helsinki | Palvelukartta | (osa-alue / kaupunginosa: Laajasalo / Yliskylä) |
| hp3-10 | Perhetalo Kajuutta | Kallahti | Helsinki | Palvelukartta | (osa-alue / kaupunginosa: Kallahti / Vuosaari) |
| hp3-11 | Leikkipuisto Rusthollari | Puotila | Helsinki | Palvelukartta | (osa-alue / kaupunginosa: Puotila / Vartiokylä) |
| hp3-12 | Leikkipuisto Trumpetti | Kannelmäki | Helsinki | Palvelukartta | (osa-alue / kaupunginosa: Kaarela / Kannelmäki) |
| hp3-14 | Leikkipuisto Tuorinniemi | Herttoniemenranta | Helsinki | Palvelukartta | (osa-alue / kaupunginosa: Herttoniemenranta / Herttoniemi) |
| hp3-15 | Leikkipuisto Ulvila | Munkkivuori | Helsinki | Palvelukartta | (osa-alue / kaupunginosa: Munkkiniemi / Munkkivuori) |
| hp3-16 | Leikkipuisto Viiri | Pikku Huopalahti | Helsinki | Palvelukartta | (osa-alue / kaupunginosa: Haaga / Pikku Huopalahti) |
| hp3-2 | Leikkipuisto Pihlajisto | Pihlajisto | Helsinki | Palvelukartta | (osa-alue / kaupunginosa: Malmi / Pihlajisto) |
| hp3-5 | Leikkipuisto Strömberg | Pitäjänmäen yritysalue | Helsinki | Palvelukartta | (osa-alue / kaupunginosa: Pitäjänmäen yritysalue / Pitäjänmäki) |
| hp3-7 | Leikkipuisto Viikkari | Latokartano | Helsinki | Palvelukartta | (osa-alue / kaupunginosa: Latokartano / Viikki) |
| hp3-9 | Leikkipuisto Torpparinmäki | Torpparinmäki | Helsinki | Palvelukartta | (osa-alue / kaupunginosa: Torpparinmäki / Tuomarinkylä) |
| n2 | Lammassaaren pitkospuut ja lintutorni | Viikinranta | Helsinki | Nominatim | ratkaistu: Palvelukartan osa-alue (oli Viikki); ehdokkaat: Viikinranta / Viikki |
| n3 | Kivinokan esteetön luontopolku | Länsi-Herttoniemi | Helsinki | Nominatim | ratkaistu: Palvelukartan osa-alue (oli Herttoniemi); ehdokkaat: Herttoniemi / Länsi-Herttoniemi |
| n4 | Paloheinän grillikota | Haltiala | Helsinki | Nominatim | ratkaistu: Palvelukartan osa-alue (oli Tuomarinkylä); ehdokkaat: Haltiala / Tuomarinkylä |
| n5 | Haltialan kotieläintila | Haltiala | Helsinki | Nominatim | ratkaistu: Palvelukartan osa-alue (oli Tuomarinkylä); ehdokkaat: Haltiala / Tuomarinkylä |
| n7 | Paloheinän pulkkamäki | Haltiala | Helsinki | Palvelukartta | (osa-alue / kaupunginosa: Haltiala / Tuomarinkylä) |
| p10 | Sinebrychoffin puiston leikkipaikka | Punavuori | Helsinki | Nominatim | ratkaistu: Palvelukartan osa-alue; ehdokkaat: Hietalahti / Punavuori / Telakkaranta |
| p11 | Leikkipuisto Linja | Linjat | Helsinki | Palvelukartta | (osa-alue / kaupunginosa: Kallio / Linjat) |
| p13 | Leo's Helsinki Tripla | Keski-Pasila | Helsinki | Nominatim | ratkaistu: Palvelukartan osa-alue (oli Pasila); ehdokkaat: Keski-Pasila / Pasila |
| p14 | Pomppulinnapark REDI | Kalasatama | Helsinki | Nominatim | ratkaistu: Palvelukartan osa-alue; ehdokkaat: Kalasatama / Verkkosaari |
| p3 | Kallion kirjasto | Torkkelinmäki | Helsinki | Palvelukartta | (osa-alue / kaupunginosa: Kallio / Torkkelinmäki) |
| p8 | Hietaranta | Etu-Töölö | Helsinki | Nominatim | ratkaistu: Palvelukartan osa-alue; ehdokkaat: Etu-Töölö / Leppäsuo |
| pk1-11 | Kivinokan uimaranta | Länsi-Herttoniemi | Helsinki | Palvelukartta | (osa-alue / kaupunginosa: Kulosaari / Länsi-Herttoniemi) |
| pk1-12 | Kontulan kelkkapuisto | Kontula | Helsinki | Palvelukartta | (osa-alue / kaupunginosa: Kontula / Mellunkylä) |
| pk1-16 | Kuusiluoto | Viikinranta | Helsinki | Palvelukartta | (osa-alue / kaupunginosa: Viikinranta / Viikki) |
| pk1-17 | Laajasalon uimaranta | Yliskylä | Helsinki | Palvelukartta | (osa-alue / kaupunginosa: Laajasalo / Yliskylä) |
| pk1-6 | Arabianrannan kirjasto | Arabianranta | Helsinki | Palvelukartta | (osa-alue / kaupunginosa: Arabianranta / Toukola) |
| pk1-8 | Ison Kallahden uimaranta | Kallahti | Helsinki | Palvelukartta | (osa-alue / kaupunginosa: Kallahti / Vuosaari) |
| pk1-9 | Kallahdenniemen uimaranta | Kallahti | Helsinki | Palvelukartta | (osa-alue / kaupunginosa: Kallahti / Vuosaari) |
| pk2-1 | Leikkipaikka Porthaninpuistikko | Linjat | Helsinki | Palvelukartta | (osa-alue / kaupunginosa: Kallio / Linjat) |
| pk2-10 | Pikkukosken uimaranta | Veräjämäki | Helsinki | Palvelukartta | (osa-alue / kaupunginosa: Oulunkylä / Veräjämäki) |
| pk2-11 | Pilvijärven luontopolku |  | Sipoo | Nominatim | pk-seudun ulkopuolella (Sipoo): kunta kenttään muni |
| pk2-12 | Pilvijärven uimaranta |  | Sipoo | Nominatim | pk-seudun ulkopuolella (Sipoo): kunta kenttään muni |
| pk2-14 | Punaisen sulan salaisuus -lasten luontopolku | Nuuksionpää | Espoo | Nominatim | ratkaistu: Palvelukartan osa-alue (oli Nuuksio); ehdokkaat: Nuuksio / Nuuksionpää / Vanha-Espoo |
| pk2-15 | Salmen ulkoilualue |  | Vihti | Nominatim (Palvelukartta tyhjä) | pk-seudun ulkopuolella (Vihti): kunta kenttään muni |
| pk2-16 | Sarvikallion ulkoilualue |  | Tuusula | Nominatim | pk-seudun ulkopuolella (Tuusula): kunta kenttään muni |
| pk2-2 | Leikkipaikka Rikun puisto | Töyrynummi | Helsinki | Palvelukartta | (osa-alue / kaupunginosa: Suutarila / Töyrynummi) |
| pk2-3 | Lemmenlaakson lehdon luonnonsuojelualue |  | Järvenpää | Nominatim | pk-seudun ulkopuolella (Järvenpää): kunta kenttään muni; useita ehdokkaita: Eturinne / Mikonkorpi |
| pk2-4 | Leo's Helsinki, Roihupelto | Roihupelto | Helsinki | Palvelukartta | (osa-alue / kaupunginosa: Roihupelto / Vartiokylä) |
| pk2-6 | Leppävaaran urheilupuiston Angry Birds -puisto | Pohjois-Leppävaara | Espoo | Palvelukartta | (osa-alue / kaupunginosa: Leppävaara / Pohjois-Leppävaara) |
| pk2-7 | Marjaniemen uimaranta | Marjaniemi | Helsinki | Palvelukartta | (osa-alue / kaupunginosa: Marjaniemi / Vartiokylä) |
| pk2-9 | Myllykoski ja Koskikaran luontopolku |  | Nurmijärvi | Nominatim | pk-seudun ulkopuolella (Nurmijärvi): kunta kenttään muni |
| pk3-1 | Seikkailupuisto Zippy | Munkkivuori | Helsinki | Palvelukartta | (osa-alue / kaupunginosa: Munkkiniemi / Munkkivuori) |
| pk3-11 | Tapaninvainion uimaranta | Tapaninvainio | Helsinki | Palvelukartta | (osa-alue / kaupunginosa: Tapaninkylä / Tapaninvainio) |
| pk3-3 | Haltialan Siimespolku | Haltiala | Helsinki | Palvelukartta | (osa-alue / kaupunginosa: Haltiala / Tuomarinkylä) |
| pk3-4 | Skatan 4H-kotieläinpiha | Uutela | Helsinki | Palvelukartta | (osa-alue / kaupunginosa: Uutela / Vuosaari) |
| pk3-7 | Strömberginpuisto | Pitäjänmäen yritysalue | Helsinki | Palvelukartta | (osa-alue / kaupunginosa: Pitäjänmäen yritysalue / Pitäjänmäki) |
| pk3-8 | Särkkäniemen luonnonsuojelualue | Uutela | Helsinki | Nominatim | ratkaistu: Palvelukartan osa-alue (oli Vuosaari); ehdokkaat: Uutela / Vuosaari |
| pk3-9 | Sääksin uimaranta |  | Nurmijärvi | Nominatim | pk-seudun ulkopuolella (Nurmijärvi): kunta kenttään muni |
| s1 | Itäkeskuksen uimahalli | Puotinharju | Helsinki | Palvelukartta | (osa-alue / kaupunginosa: Puotinharju / Vartiokylä) |
| s2 | Uimastadion | Taka-Töölö | Helsinki | Nominatim | ratkaistu: Palvelukartan osa-alue; ehdokkaat: Eläintarha / Taka-Töölö |
| sl2 | Sinebrychoffin puiston pulkkamäki | Punavuori | Helsinki | Nominatim | ratkaistu: Palvelukartan osa-alue; ehdokkaat: Hietalahti / Punavuori / Telakkaranta |
| sl4 | Matinkylän jätemäki | Matinlahti | Espoo | Nominatim | ratkaistu: Palvelukartan osa-alue (oli Matinkylä); ehdokkaat: Matinkylä / Matinlahti |
| sp1 | Liikuntahulinat | Vartiokylä | Helsinki | Nominatim | ratkaistu: Palvelukartan kaupunginosa; ehdokkaat: Puu-Myllypuro / Vartiokylä |
| sp2 | Yleisöluistelu Helsingin jäähallissa | Taka-Töölö | Helsinki | Nominatim | ratkaistu: Palvelukartan osa-alue; ehdokkaat: Eläintarha / Taka-Töölö |
| v17 | Ombra – soiva valvontatorni | Keimola | Vantaa | Nominatim | ratkaistu: Palvelukartan kaupunginosa; ehdokkaat: Keimola / Keimolanmäki |
| v18 | Koiramäen Pajutalli |  | Tuusula | Nominatim | pk-seudun ulkopuolella (Tuusula): kunta kenttään muni |
| v2 | Artsi – Vantaan taidemuseo | Myyrmäki | Vantaa | Nominatim | ratkaistu: Palvelukartan kaupunginosa; ehdokkaat: Kilterinmäki / Myyrmäki |
| v20 | Niskalan arboretum | Haltiala | Helsinki | Palvelukartta | (osa-alue / kaupunginosa: Haltiala / Tuomarinkylä) |
| v21 | Ruutinkoski | Ylästö | Vantaa | Nominatim | ratkaistu: Palvelukartan kaupunginosa; ehdokkaat: Tolkinkylä / Ylästö |
| x11 | Seikkailupuisto Korkee Paloheinä | Haltiala | Helsinki | Palvelukartta | (osa-alue / kaupunginosa: Haltiala / Tuomarinkylä) |
| x13 | Natura Viva Vuosaaren melontakeskus | Meri-Rastila | Helsinki | Palvelukartta | (osa-alue / kaupunginosa: Meri-Rastila / Vuosaari) |
| x14 | Tropicario | Vallila | Helsinki | Nominatim | ratkaistu: Palvelukartan osa-alue; ehdokkaat: Puu-Vallila / Vallila / Vallilan teollisuusalue |
| x18 | Lastentarhamuseo | Harju | Helsinki | Palvelukartta | (osa-alue / kaupunginosa: Alppiharju / Harju) |
| x19 | Pohjoismaisen kulttuuripisteen kirjasto | Kluuvi | Helsinki | Nominatim | ratkaistu: Palvelukartan osa-alue; ehdokkaat: Kaisaniemi / Kluuvi |
| x2 | Tiedekeskus Heureka | Tikkurila | Vantaa | Nominatim | ratkaistu: Palvelukartan kaupunginosa; ehdokkaat: Kukkaketo / Tikkurila |
| x20 | Suvilahden graffitiaita ja skeittipuisto | Kalasatama | Helsinki | Palvelukartta | (osa-alue / kaupunginosa: Kalasatama / Sörnäinen) |
| x21 | Teurastamo | Hermanninmäki | Helsinki | Palvelukartta | (osa-alue / kaupunginosa: Hermanni / Hermanninmäki) |
| x22 | Brygan kattopuisto REDI | Kalasatama | Helsinki | Nominatim | ratkaistu: Palvelukartan osa-alue; ehdokkaat: Kalasatama / Verkkosaari |
| x23 | Sisä-Hattu | Vattuniemi | Helsinki | Palvelukartta | (osa-alue / kaupunginosa: Lauttasaari / Vattuniemi) |
| x24 | Horisontti-näköalatasanne | Niinisaari | Helsinki | Nominatim | ratkaistu: Palvelukartan osa-alue (oli Vuosaari); ehdokkaat: Niinisaari / Vuosaari |
| x25 | Uutelan ulkoilualue | Aurinkolahti | Helsinki | Nominatim | ratkaistu: Palvelukartan osa-alue (oli Vuosaari); ehdokkaat: Aurinkolahti / Vuosaari |
| x26 | Kruunuvuorenlampi | Kruunuvuorenranta | Helsinki | Nominatim | ratkaistu: Palvelukartan osa-alue; ehdokkaat: Kruunuvuorenranta / Uusikylä |
| x27 | Leikkiluola | Siltasaari | Helsinki | Palvelukartta | (osa-alue / kaupunginosa: Kallio / Siltasaari) |
| x28 | Leikkipuisto Ruoholahti | Jätkäsaari | Helsinki | Palvelukartta | (osa-alue / kaupunginosa: Jätkäsaari / Länsisatama) |
| x29 | Sibeliuksen puiston leikkipaikka | Taka-Töölö | Helsinki | Nominatim | ratkaistu: Palvelukartan osa-alue; ehdokkaat: Eläintarha / Taka-Töölö |
| x3 | Sea Life Helsinki | Alppila | Helsinki | Palvelukartta | (osa-alue / kaupunginosa: Alppiharju / Alppila) |
| x30 | Vennynpuiston leikkipaikka | Kuninkaantammi | Helsinki | Nominatim | ratkaistu: Palvelukartan osa-alue; ehdokkaat: Kuninkaantammi / Lammenranta |
| x31 | Kruunuvuorenrannan liikuntapuiston leikkipaikka | Kruunuvuorenranta | Helsinki | Nominatim | ratkaistu: Palvelukartan osa-alue; ehdokkaat: Kruunuvuorenranta / Uusikylä |
| x32 | Leikkipuisto Mellunmäki | Mellunmäki | Helsinki | Palvelukartta | (osa-alue / kaupunginosa: Mellunkylä / Mellunmäki) |
| x34 | Leikkipuisto Maunula | Maunula | Helsinki | Palvelukartta | (osa-alue / kaupunginosa: Maunula / Oulunkylä) |
| x35 | Palettilammen uimaranta | Kuninkaantammi | Helsinki | Palvelukartta | (osa-alue / kaupunginosa: Kaarela / Kuninkaantammi) |
| x4 | Linnanmäki | Alppila | Helsinki | Palvelukartta | (osa-alue / kaupunginosa: Alppiharju / Alppila) |
| x7 | Teatterimuseo | Ruoholahti | Helsinki | Palvelukartta | (osa-alue / kaupunginosa: Länsisatama / Ruoholahti) |
| es-a1 | Talomuseo Glims ja kotieläimet | Karvasmäki | Espoo | Palvelukartta |  |
| es-n5 | Tremanskärrin luontopolku | Kalajärvi | Espoo | Palvelukartta |  |
| es-p10 | Noropuiston leikkipaikka | Kaupunginkallio | Espoo | Palvelukartta |  |
| es-p11 | Marketanpuisto | Högnäs | Espoo | Palvelukartta |  |
| es-p5 | Haukilahden uimaranta | Haukilahti | Espoo | Palvelukartta |  |
| es-p6 | Tapiolan asukaspuisto | Pohjois-Tapiola | Espoo | Palvelukartta |  |
| es-p9 | Niittypuiston leikkipaikka | Niittykumpu | Espoo | Palvelukartta |  |
| es-x11 | Lasten kulttuurikeskus Aurora | Järvenperä | Espoo | Palvelukartta |  |
| h-lk1 | Lasten liikennekaupunki | Laakso | Helsinki | Nominatim |  |
| h-n2 | Kumpulan koulukasvitarha | Käpylä | Helsinki | Palvelukartta |  |
| h-n4 | Malminkartanon harrastushalli | Konala | Helsinki | Palvelukartta |  |
| h-u1 | Pirkkolan uimahalli | Pirkkola | Helsinki | Nominatim |  |
| h-u10 | Myyrmäen uimahalli | Myyrmäki | Vantaa | Palvelukartta |  |
| h-u11 | Hakunilan uimahalli | Hakunila | Vantaa | Palvelukartta |  |
| h-u12 | Tikkurilan uimahalli | Viertola | Vantaa | Palvelukartta |  |
| h-u13 | Martinlaakson uimahalli | Martinlaakso | Vantaa | Palvelukartta |  |
| h-u14 | Korson uimahalli | Korso | Vantaa | Palvelukartta |  |
| h-u3 | Mäkelänrinteen uintikeskus | Vallila | Helsinki | Palvelukartta |  |
| h-u4 | Töölön uimahalli | Meilahti | Helsinki | Nominatim |  |
| hm1-11 | Harakan luontokeskus | Suomenlinna | Helsinki | Palvelukartta |  |
| hm1-12 | Kalkkikallion luonnonsuojelualue | Kuninkaala | Vantaa | Palvelukartta |  |
| hm1-15 | Kauppakeskus Kaari, lastenhoito- ja leikkihuone | Kannelmäki | Helsinki | Nominatim |  |
| hm1-2 | Albertin olohuone | Kamppi | Helsinki | Nominatim |  |
| hm1-4 | Amos Rex | Kamppi | Helsinki | Palvelukartta |  |
| hm1-5 | Amos Rexin kummut, Lasipalatsin aukio | Kamppi | Helsinki | Palvelukartta |  |
| hm1-6 | Annalan huvila ja puisto | Vanhakaupunki | Helsinki | Palvelukartta |  |
| hm1-7 | Annantalo | Kamppi | Helsinki | Palvelukartta |  |
| hm2-10 | Mustikkamaan uimaranta | Mustikkamaa-Korkeasaari | Helsinki | Palvelukartta |  |
| hm2-11 | Nukketeatteri Sampo | Kaartinkaupunki | Helsinki | Palvelukartta |  |
| hm2-12 | Nykytaiteen museo Kiasma | Kluuvi | Helsinki | Palvelukartta |  |
| hm2-15 | Pirkkolan Plotti | Pirkkola | Helsinki | Nominatim |  |
| hm2-2 | Malminkartanonhuippu | Malminkartano | Helsinki | Nominatim |  |
| hm3-1 | Seurasaari | Meilahti | Helsinki | Palvelukartta |  |
| hm3-10 | Töölön kirjasto | Taka-Töölö | Helsinki | Palvelukartta |  |
| hm3-11 | Vanhankaupunginkoski | Vanhakaupunki | Helsinki | Palvelukartta |  |
| hm3-4 | Taivaskallio | Käpylä | Helsinki | Palvelukartta |  |
| hm3-6 | Tekniikan museo | Vanhakaupunki | Helsinki | Palvelukartta |  |
| hm3-7 | Tervasaari | Kruununhaka | Helsinki | Palvelukartta |  |
| hp1-11 | Leikkipuisto Intia | Kumpula | Helsinki | Palvelukartta |  |
| hp1-19 | Leikkipuisto Kimmo | Käpylä | Helsinki | Palvelukartta |  |
| hp1-2 | Leikkipaikka Eugen Schaumanin puisto | Kulosaari | Helsinki | Palvelukartta |  |
| hp1-4 | Leikkipaikka Telakanpuistikko | Punavuori | Helsinki | Palvelukartta |  |
| hp2-19 | Leikkipuisto Loru | Kluuvi | Helsinki | Palvelukartta |  |
| hp2-4 | Leikkipuisto Lampi | Kontula | Helsinki | Nominatim |  |
| hp3-13 | Leikkipuisto Tullinpuomi | Laakso | Helsinki | Palvelukartta |  |
| hp3-4 | Leikkipuisto Seppä | Punavuori | Helsinki | Palvelukartta |  |
| hp3-6 | Leikkipuisto Taivallahti | Etu-Töölö | Helsinki | Palvelukartta |  |
| hp3-8 | Leikkipuisto Vähätupa | Konala | Helsinki | Palvelukartta |  |
| n1 | Mustikkamaan grillipaikat | Mustikkamaa-Korkeasaari | Helsinki | Nominatim |  |
| n6 | Kaivopuiston pulkkamäki | Ullanlinna | Helsinki | Nominatim |  |
| p1 | Oodi | Kluuvi | Helsinki | Nominatim |  |
| p12 | Kaivopuiston leikkipuisto | Kaivopuisto | Helsinki | Nominatim |  |
| p2 | Rikhardinkadun kirjasto | Kaartinkaupunki | Helsinki | Palvelukartta |  |
| p4 | Lasten kaupunki | Kruununhaka | Helsinki | Palvelukartta |  |
| p5 | Korkeasaari | Mustikkamaa-Korkeasaari | Helsinki | Nominatim |  |
| p6 | Luonnontieteellinen museo | Etu-Töölö | Helsinki | Palvelukartta |  |
| p7 | Yrjönkadun uimahalli | Kamppi | Helsinki | Palvelukartta |  |
| p9 | Uunisaaren ranta | Ullanlinna | Helsinki | Nominatim |  |
| pk1-13 | Kormuniityn lammasaitaus | Hakunila | Vantaa | Palvelukartta |  |
| pk1-15 | Kumpulan maauimala | Kumpula | Helsinki | Palvelukartta |  |
| pk1-2 | Leikkipaikka Bäckbynpuisto | Koivuhaka | Vantaa | Palvelukartta |  |
| pk1-3 | Leikkipaikka Sinirikonpuisto | Viertola | Vantaa | Palvelukartta |  |
| pk1-4 | Leikkipaikka Varistonniitty | Varisto | Vantaa | Palvelukartta |  |
| pk1-5 | Leikkipaikka Viertolanranta | Viertola | Vantaa | Palvelukartta |  |
| pk1-7 | Ateneumin taidemuseo | Kluuvi | Helsinki | Palvelukartta |  |
| pk2-5 | Leppäkorven uimaranta | Leppäkorpi | Vantaa | Palvelukartta |  |
| pk3-13 | Vaakkoin ulkoilualue ja Saarijärven uimapaikka | Lakisto | Espoo | Palvelukartta |  |
| pk3-14 | Vantaankosken luontopolku | Vantaanlaakso | Vantaa | Nominatim |  |
| pk3-15 | Vetokannaksen uimaranta | Kaivoksela | Vantaa | Palvelukartta |  |
| pk3-16 | Westendin alpit | Westend | Espoo | Nominatim |  |
| pk3-17 | Westendin uimaranta | Westend | Espoo | Palvelukartta |  |
| pk3-2 | Siikajärven uimaranta | Siikajärvi | Espoo | Palvelukartta |  |
| pk3-5 | Soltorpin lasten luontopolku | Hämeenkylä | Vantaa | Palvelukartta |  |
| pk3-6 | Storträsk, Sipoonkorven kansallispuisto | Sotunki | Vantaa | Nominatim |  |
| s3 | Flamingo Spa | Pakkala | Vantaa | Nominatim |  |
| sl1 | Tähtitorninvuoren pulkkamäki | Ullanlinna | Helsinki | Nominatim |  |
| sl3 | Olarin pulkkamäki | Henttaa | Espoo | Nominatim |  |
| sl5 | Oittaan pulkkamäki | Högnäs | Espoo | Palvelukartta |  |
| sl6 | Leppävaaran pulkkamäki | Karakallio | Espoo | Palvelukartta |  |
| sl7 | Kuusijärven pulkkamäki | Kuninkaanmäki | Vantaa | Palvelukartta |  |
| sl8 | Kenraalinpuiston pulkkamäki | Kivistö | Vantaa | Palvelukartta |  |
| v1 | Vantaan historian museo | Tikkurila | Vantaa | Palvelukartta |  |
| v10 | Sipulipuisto | Hiekkaharju | Vantaa | Nominatim |  |
| v11 | Kenraalinpuisto | Kivistö | Vantaa | Nominatim |  |
| v12 | Kartanonkosken liikuntapuisto | Pakkala | Vantaa | Palvelukartta |  |
| v13 | Jumbon kirjasto | Pakkala | Vantaa | Palvelukartta |  |
| v14 | Tikkurilan kirjasto | Tikkurila | Vantaa | Palvelukartta |  |
| v15 | Koivuhaan lammasaitaus | Koivuhaka | Vantaa | Palvelukartta |  |
| v16 | Tammiston luonnonsuojelualue | Tammisto | Vantaa | Palvelukartta |  |
| v19 | Leo's Helsinki Outlet | Kuninkaala | Vantaa | Palvelukartta |  |
| v22 | Lastenkulttuurikeskus Pessi | Jokiniemi | Vantaa | Palvelukartta |  |
| v23 | Lastenkulttuurikeskus Toteemi | Myyrmäki | Vantaa | Palvelukartta |  |
| v24 | Lastenkulttuurikeskus Pyykkitupa | Ojanko | Vantaa | Palvelukartta |  |
| v25 | Monitoimikeskus Lumo | Korso | Vantaa | Palvelukartta |  |
| v26 | Kaupunkikulttuurikeskus Mosaiikki | Kivistö | Vantaa | Palvelukartta |  |
| v3 | Fazer Experience -vierailukeskus | Vaarala | Vantaa | Palvelukartta |  |
| v4 | Suomen Ilmailumuseo | Veromies | Vantaa | Palvelukartta |  |
| v5 | Funpark by Flamingo Spa | Pakkala | Vantaa | Palvelukartta |  |
| v6 | SuperPark Vantaa | Tammisto | Vantaa | Palvelukartta |  |
| v7 | Leikkipaikka Åvik | Tikkurila | Vantaa | Palvelukartta |  |
| v8 | Leikkipaikka Illenpuisto | Pakkala | Vantaa | Palvelukartta |  |
| v9 | Kvartsijuonenpuisto | Kivistö | Vantaa | Nominatim |  |
| x1 | Helsinki-Vantaan näköalaterassi | Lentokenttä | Vantaa | Nominatim |  |
| x10 | Seikkailupuisto Korkee Mustikkamaa | Mustikkamaa-Korkeasaari | Helsinki | Palvelukartta |  |
| x12 | Laguunin vesipuisto Mustikkamaa | Mustikkamaa-Korkeasaari | Helsinki | Nominatim |  |
| x15 | Talvipuutarha | Taka-Töölö | Helsinki | Palvelukartta |  |
| x16 | Kaisaniemen kasvitieteellinen puutarha | Kluuvi | Helsinki | Palvelukartta |  |
| x17 | Palomuseo | Kaartinkaupunki | Helsinki | Nominatim |  |
| x33 | Tuhkimonpuiston leikkipaikka | Roihuvuori | Helsinki | Nominatim |  |
| x36 | SkyWheel Helsinki | Katajanokka | Helsinki | Palvelukartta |  |
| x37 | Allas Pool | Kaartinkaupunki | Helsinki | Palvelukartta |  |
| x38 | Töölönlahden puiston leikkipaikka | Kluuvi | Helsinki | Nominatim |  |
| x5 | Ratikkamuseo | Taka-Töölö | Helsinki | Palvelukartta |  |
| x6 | Merkki – median museo | Kaartinkaupunki | Helsinki | Nominatim |  |
| x8 | Paradox Museum | Kluuvi | Helsinki | Palvelukartta |  |
| x9 | Stadionin torni | Taka-Töölö | Helsinki | Palvelukartta |  |
