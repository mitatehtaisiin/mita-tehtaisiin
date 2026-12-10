    // Lähteet (SOURCES) ja tapahtumarajapinnat. Ladataan ennen js/app.js:ää (index.html); globaalit nimet kuten ennen.
    const SOURCES = {
      hel: ["tapahtumat.hel.fi", "https://tapahtumat.hel.fi"],
      lapsihel: ["Lapsiperheiden Helsinki", "https://www.hel.fi/lapsiperheiden-helsinki"],
      helmet: ["Helmet-kirjastot", "https://helmet.fi/tapahtumat"],
      myhel: ["MyHelsinki: Helsinki lapsille", "https://www.myhelsinki.fi/fi/vieraile-helsingissa/nae-ja-koe/helsinki-lapsille/"],
      timeout: ["Time Out Helsinki", "https://www.timeout.com/fi/helsinki/lapsille/lasten-kanssa-helsingissa"],
      pienten: ["Pienten Helsinki", "https://www.pientenhelsinki.fi/"],
      kulttuuriespoo: ["Kulttuuri Espoo", "https://kulttuuriespoo.fi/tapahtumat"],
      visitespoo: ["Visit Espoo", "https://tapahtumat.visitespoo.fi"],
      tampere: ["Tampereen tapahtumat", "https://www.tampere.fi/tapahtumat"],
      visittampere: ["Visit Tampere", "https://visittampere.fi"],
      piki: ["PIKI-kirjastot", "https://piki.finna.fi"],
      turku: ["Turun tapahtumat", "https://www.turku.fi/tapahtumat"],
      visitturku: ["Visit Turku", "https://www.visitturku.fi/lapsiperheet"],
      vaski: ["Vaski-kirjastot", "https://vaski.finna.fi"],
      helretki: ["Helsinki: retkeily ja laavut", "https://www.hel.fi/fi/kulttuuri-ja-vapaa-aika/ulkoilu-puistot-ja-luontokohteet/retkeily"],
      helpolut: ["Helsinki: reitit ja luontopolut", "https://www.hel.fi/fi/kulttuuri-ja-vapaa-aika/ulkoilu-puistot-ja-luontokohteet/retkeily/reitit-ja-luontopolut"],
      heluinti: ["Helsingin uimahallit", "https://liikunta.hel.fi/fi/pages/liikuntapaikat/uimahallit"],
      helmaa: ["Helsingin maauimalat", "https://www.hel.fi/fi/kulttuuri-ja-vapaa-aika/ulkoilu-puistot-ja-luontokohteet/uimarannat/maauimalat"],
      espoouinti: ["Espoon uimahallit ja hinnat", "https://www.espoo.fi/en/sports-and-nature/indoor-sports-facilities/swimming-halls"],
      espoopolut: ["Espoon luontopolut", "https://www.espoo.fi/en/sports-and-nature/outdoor-recreation-routes/nature-trails"],
      nuuksio: ["Luontoon.fi: Nuuksio", "https://www.luontoon.fi/nuuksio"],
      lohja: ["Lohjan kaupunki", "https://www.lohja.fi/"],
      flamingo: ["Flamingo Spa", "https://www.flamingospa.fi/"],
      visitvantaa: ["Visit Vantaa", "https://visit.vantaa.fi/en/visit-vantaa/nae-koe/flamingo-spa"],
      tamnuotio: ["Visit Tampere: nuotiopaikat", "https://visittampere.fi/en/articles/campfire-sites-in-tampere/"],
      turkuuinti: ["Turun uimahallit", "https://www.turku.fi/uimahallit"],
      caribia: ["Holiday Club Caribia", "https://www.holidayclubresorts.com/en/resorts/caribia/spa"]
    };
    SOURCES.suomenlinna = ["Suomenlinnan lautan aikataulut", "https://suomenlinnanliikenne.fi/en/Timetables"];
    SOURCES.hsl = ["HSL: lasten liput", "https://hsl.fi/en/tickets-and-fares/discounted-travel/children"];
    SOURCES.jtpihlaja = ["JT-Line: Pihlajasaari", "https://www.jt-line.fi/pihlajasaari/"];
    SOURCES.jtvalli = ["JT-Line: Vallisaari", "https://www.jt-line.fi/vallisaari/"];
    SOURCES.espoosaaret = ["Espoo: saaristoreitit", "https://www.espoo.fi/en/sports-and-nature/archipelago/scheduled-archipelago-boats"];
    SOURCES.vasikka = ["Visit Espoo: Iso Vasikkasaari", "https://www.visitespoo.fi/en/visitor/see-do/seaside-archipelago/public-boats-espoo-islands/direct-boat-line-iso-vasikkasaari"];
    SOURCES.fori = ["Turku: Föri", "https://www.turku.fi/en/fori"];
    SOURCES.viikinsaari = ["Hopealinjat: Viikinsaaren reittiliikenne", "https://www.hopealinjat.fi/en/palvelut/viikinsaari-regular-service/"];
    SOURCES.pks4h = ["Pääkaupunkiseudun 4H", "https://www.pks4h.fi/"];
    SOURCES.katrineberg = ["MyHelsinki: Katrinebergin laidunvierailut", "https://www.myhelsinki.fi/fi/events/katrinebergin-kotielainpihan-laidunvierailut/katrinebergin-kotielainpihan-laidunvierailut-17/"];
    SOURCES.haltiala = ["MyHelsinki: Haltialan tila", "https://www.myhelsinki.fi/fi/activity/haltialan-tila-elamyksien-maatila/"];
    SOURCES.kuusijarvi = ["Vantaa: Kuusijärvi", "https://www.vantaa.fi/en/services/unit/vantaas-kuusijarvi"];
    SOURCES.pirttimaki = ["Helsinki: Pirttimäen ulkoilualue", "https://www.hel.fi/fi/kulttuuri-ja-vapaa-aika/ulkoilu-puistot-ja-luontokohteet/ulkoilualueet/pirttimaen-ulkoilualue"];
    SOURCES.oittaa = ["Visit Espoo: Oittaa", "https://www.visitespoo.fi/en/visitor/see-do/nuuksio-national-park/oittaa-area"];
    SOURCES.oittaaranta = ["Espoo: Oittaan uimaranta", "https://www.espoo.fi/en/units/39322"];
    SOURCES.niihama = ["Visit Tampere: Niihaman ulkoilumaja", "https://visittampere.fi/en/destination/niihaman-ulkoilumajas-cafe/"];
    SOURCES.tamelaimet = ["Visit Tampere: eläinpihat", "https://visittampere.fi/en/articles/animal-farms-and-petting-zoos-in-tampere-region/"];
    SOURCES.ulkoliikunta = ["Ulkoliikunta.fi: ladut ja jäät", "https://ulkoliikunta.fi"];
    SOURCES.liikuntahel = ["Helsinki: Liikuntahulinat", "https://liikunta.hel.fi/pages/target-groups/children-and-families/liikuntahulinat-sports-sessions"];
    SOURCES.myhelluistelu = ["MyHelsinki: Luistelemaan Helsingissä", "https://www.myhelsinki.fi/fi/vieraile/luistelemaan-helsingissa/"];
    SOURCES.espooluistelu = ["Espoo: yleisöluisteluvuorot", "https://www.espoo.fi/en/sports-and-nature/public-skating-times"];
    SOURCES.espootekojaa = ["Espoo: tekojäät", "https://www.espoo.fi/en/sports-and-nature/outdoor-exercise-facilities/artificial-ice-rinks"];
    SOURCES.leikijaliiku = ["Espoo: Leiki ja liiku", "https://www.espoo.fi/en/espoo-liikkuu/play-and-move"];
    SOURCES.liikkuvatampere = ["Liikkuva Tampere: ulkoliikuntapaikkojen kunto", "https://tampere.fi/en/sports-and-exercise/liikkuva-tampere-outdoor-sports-conditions-service"];
    SOURCES.tamluistelu = ["Tampere: luistelupaikat", "https://www.tampere.fi/en/sports-and-exercise/sports-and-exercise-facilities/skating-venues"];
    SOURCES.tamperhe = ["Tampere: perheliikunta", "https://tampere.fi/en/sports-and-exercise/exercise-children-and-families-children/family-exercise"];
    SOURCES.suomenlatu10 = ["Suomen Latu: 10 vinkkiä perheliikuntaan", "https://www.suomenlatu.fi/latu-ja-polku/10-vinkkia-perheliikuntaan/"];
    SOURCES.turkuladut = ["Turku: kuntoradat ja hiihtoladut", "https://www.turku.fi/liikunta/kuntoradat-ja-hiihtoladut"];
    SOURCES.turkujaa = ["Turku: teko- ja luonnonjäät", "https://www.turku.fi/en/sports/artificial-and-natural-ice-rinks"];
    SOURCES.turkukartta = ["Turun palvelukartta: liikuntapaikat", "https://palvelukartta.turku.fi/en/mobility/sports-facilities"];
    SOURCES.turkuhallit = ["Turku: jäähallien yleisövuorot (suomi.fi)", "https://www.suomi.fi/services/indoor-ice-rinks-city-of-turku/ba46034c-e398-47ae-9fed-14725d1b0975"];
    SOURCES.turkuluistelukoulu = ["Turku: lasten luistelukoulut", "https://www.turku.fi/en/childrens-ice-skating-schools"];
    SOURCES.turkuliikunta = ["Turku: liikunta", "https://www.turku.fi/liikunta"];
    SOURCES.kurala = ["Museot.fi: Kuralan Kylämäki", "https://museot.fi/en/museums/kuralan-kylamaki"];
    SOURCES.finaviafi = ["Finavia: katseluterassi", "https://www.finavia.fi/fi/lentoasemat/helsinki-vantaa/lentoasemalla/palvelut-ja-toiminnot/katseluterassi"];
    SOURCES.finavia = ["Finavia: näköalaterassi", "https://finavia.fi/en/airports/helsinki-airport/services/scenic-terrace"];
    SOURCES.heureka = ["Heureka", "https://www.heureka.fi/"];
    SOURCES.sealife = ["Sea Life Helsinki", "https://www.visitsealife.com/helsinki/"];
    SOURCES.linnanmaki = ["Linnanmäki: aukioloajat", "https://www.linnanmaki.fi/aukioloajat/"];
    SOURCES.linnanmakiliput = ["Linnanmäki: rannekkeet ja liput", "https://www.linnanmaki.fi/rannekkeet-ja-liput/"];
    SOURCES.ratikkamuseo = ["Ratikkamuseo: aukioloajat", "https://www.helsinginkaupunginmuseo.fi/aukioloajat/#ratikkamuseo"];
    SOURCES.merkki = ["Merkki: vierailu ja aukioloajat", "https://merkkiin.fi/vierailu/"];
    SOURCES.teatterimuseo = ["Teatterimuseo: aukioloajat", "https://teatterimuseo.fi/info/aukioloajat/"];
    SOURCES.teatterimuseoliput = ["Teatterimuseo: liput", "https://teatterimuseo.fi/info/liput/"];
    SOURCES.stadiontorni = ["Olympiastadion: Stadionin torni ja liput", "https://www.stadion.fi/fi/vieraile-stadionilla/stadionin-torni"];
    SOURCES.stadionauki = ["Olympiastadion: aukioloajat", "https://www.stadion.fi/fi/info/yhteystiedot-aukioloajat"];
    SOURCES.korkee = ["Korkee: aukioloajat", "https://korkee.fi/aukioloajat/"];
    SOURCES.korkeehinnat = ["Korkee: hinnasto", "https://korkee.fi/hinnasto/"];
    SOURCES.laguunimustikkamaa = ["Laguuni Mustikkamaa", "https://laguuniin.fi/mustikkamaa/"];
    SOURCES.laguunikeilis = ["Laguuni Keilaniemi", "https://laguuniin.fi/keilis/"];
    SOURCES.laguuniinfo = ["Laguuni: info ja usein kysyttyä", "https://laguuniin.fi/info-usein-kysytyt/"];
    SOURCES.naturavivavuosaari = ["Natura Viva: Vuosaaren melontakeskus", "https://naturaviva.fi/fi_FI/retkikohteet/vuosaaren-melontakeskus"];
    SOURCES.naturavivasauna = ["Natura Viva: Solid Sauna, yleiset vuorot", "https://naturaviva.fi/fi_FI/tutustu-palveluihin/solid-sauna-vuosaaren-melontakeskuksella-yleisetvuorot"];
    SOURCES.naturavivanuuksio = ["Natura Viva: Nuuksion Haukanpesä", "https://naturaviva.fi/fi_FI/retkikohteet/nuuksion-kansallispuisto"];
    SOURCES.huippu = ["Seikkailupuisto Huippu: aukioloajat", "https://seikkailupuisto.fi/aukioloajat/"];
    SOURCES.huippuhinnat = ["Seikkailupuisto Huippu: hinnasto", "https://seikkailupuisto.fi/hinnasto/"];
    SOURCES.serena = ["Serena: vesipuiston aukioloajat", "https://serena.fi/vesipuisto/vesipuiston-aukioloajat/"];
    SOURCES.serenahinnat = ["Serena: vesipuiston hinnat", "https://serena.fi/vesipuisto/hinnat/"];
    SOURCES.myhelsade = ["MyHelsinki: Tekemistä sadepäiville", "https://www.myhelsinki.fi/fi/vieraile/tekemista-sadepaiville-helsingissa/"];
    SOURCES.myhelurbaani = ["MyHelsinki: Urbaaneja seikkailuretkiä", "https://www.myhelsinki.fi/fi/vieraile/helsinki-lapsille/urbaaneja-seikkailuretkia-helsingissa/"];
    SOURCES.tropicario = ["Tropicario: aukiolo ja liput", "https://tropicario.com/"];
    SOURCES.talvipuutarha = ["Talvipuutarha (hel.fi)", "https://www.hel.fi/fi/kulttuuri-ja-vapaa-aika/ulkoilu-puistot-ja-luontokohteet/puistot/talvipuutarha"];
    SOURCES.kaisaniemi = ["Luomus: Kaisaniemen kasvitieteellinen puutarha", "https://www.helsinki.fi/fi/luomus/yleisokohteet/kaisaniemen-kasvitieteellinen-puutarha"];
    SOURCES.palomuseo = ["Helsingin pelastuslaitos: Palomuseo", "https://pelastustoimi.fi/helsinki/historia-ja-museot"];
    SOURCES.lastentarhamuseo = ["Lastentarhamuseo", "https://lastentarhamuseo.fi/"];
    SOURCES.nkkkirjasto = ["Palvelukartta: Pohjoismainen kulttuuripiste, kirjaston aukiolo", "https://palvelukartta.hel.fi/fi/unit/25787"];
    SOURCES.suvilahtigraffiti = ["Suvilahti: graffitiaita", "https://www.suvilahti.fi/fi/tapahtumia/graffitiaita"];
    SOURCES.teurastamo = ["Teurastamo: aukioloajat ja tapahtumat", "https://teurastamo.com/aukioloajat/"];
    SOURCES.teurastamotap = ["Teurastamo: tapahtumat", "https://teurastamo.com/"];
    SOURCES.bryga = ["REDI: Bryga-puistokansi", "https://www.redi.fi/en/stores-and-services/bryga-puistokansi/"];
    SOURCES.sisahattu = ["MyHelsinki: Sisä-Hattu", "https://www.myhelsinki.fi/fi/places/sisa-hattu-2/"];
    SOURCES.uutela = ["Palvelukartta: Uutela", "https://palvelukartta.hel.fi/fi/unit/45576"];
    SOURCES.leikkiluola = ["Leikkiluola: hinnat ja aukiolo", "https://leikkiluola.fi/"];
    SOURCES.myhelleikki = ["MyHelsinki: 7 x Helsingin parhaat leikkipaikat", "https://www.myhelsinki.fi/fi/vieraile/7-x-helsingin-parhaat-leikkipaikat/"];
    SOURCES.lpruoholahti = ["Leikkipuisto Ruoholahti (hel.fi)", "https://www.hel.fi/fi/kasvatus-ja-koulutus/leikkipuisto-ruoholahti"];
    SOURCES.lpmellunmaki = ["Leikkipuisto Mellunmäki (hel.fi)", "https://www.hel.fi/fi/kasvatus-ja-koulutus/leikkipuisto-mellunmaki"];
    SOURCES.lpmaunula = ["Leikkipuisto Maunula (hel.fi)", "https://www.hel.fi/fi/kasvatus-ja-koulutus/leikkipuisto-maunula"];
    SOURCES.lpsibelius = ["Palvelukartta: Leikkipaikka Sibeliuksen puisto", "https://palvelukartta.hel.fi/fi/unit/26043"];
    SOURCES.lpvenny = ["Palvelukartta: Leikkipaikka Vennynpuisto", "https://palvelukartta.hel.fi/fi/unit/67772"];
    SOURCES.lpkruunuvuori = ["Palvelukartta: Kruunuvuorenrannan liikuntapuisto", "https://palvelukartta.hel.fi/fi/unit/72637"];
    SOURCES.lptuhkimo = ["Palvelukartta: Leikkipaikka Tuhkimo", "https://palvelukartta.hel.fi/fi/unit/25957"];
    SOURCES.palettilampihel = ["Helsingin kaupunki: Palettilammen uimaranta", "https://www.hel.fi/fi/kulttuuri-ja-vapaa-aika/ulkoilu-puistot-ja-luontokohteet/uimarannat/helsingin-uimarannat/palettilammen-uimaranta"];
    SOURCES.palettilampi = ["Palvelukartta: Palettilammen uimaranta", "https://palvelukartta.hel.fi/fi/unit/75262"];
    SOURCES.myhelpaiva = ["MyHelsinki: Päivä Helsingissä lasten kanssa", "https://www.myhelsinki.fi/fi/vieraile/paiva-helsingissa-lasten-kanssa/"];
    SOURCES.skywheel = ["SkyWheel Helsinki: aukiolo ja liput", "https://skywheel.fi/en/home/"];
    SOURCES.allasliput = ["Allas Pool: altaat, saunat ja liput", "https://www.allaspool.fi/altaat-ja-saunat/"];
    SOURCES.allasinfo = ["Allas Pool: aukioloajat ja poikkeukset", "https://www.allaspool.fi/info/"];
    SOURCES.toolonlahtileikki = ["Palvelukartta: Töölönlahden leikkipaikka", "https://palvelukartta.hel.fi/fi/unit/56106"];
    SOURCES.museoleikki = ["Museo Leikki: aukiolo ja liput", "https://www.museoleikki.fi/en/"];
    SOURCES.museoleikkiohjelmisto = ["Museo Leikki: ohjelmisto", "https://museoleikki.fi/ohjelmisto/"];
    SOURCES.aurora = ["Espoon kaupunki: Lasten kulttuurikeskus Aurora", "https://www.espoo.fi/fi/lasten-kulttuurikeskus-aurora"];
    SOURCES.auroraevents = ["Espoon kaupunki: Auroran tapahtumat", "https://www.espoo.fi/fi/lasten-kulttuurikeskus-auroran-tapahtumat"];
    SOURCES.aurorainfo = ["Espoon kaupunki: Auroran yhteystiedot ja aukiolo", "https://www.espoo.fi/fi/lasten-kulttuurikeskus-auroran-yhteystiedot-ja-henkilokunta"];
    SOURCES.aurorajoulu = ["Espoon kaupunki: Auroran Joulukortteli 2026", "https://www.espoo.fi/fi/auroran-joulukortteli-2026"];
    SOURCES.museotleikki = ["Museot.fi: Museo Leikki", "https://museot.fi/en/museums/museo-leikki"];
    SOURCES.maurikunnas = ["Espoo: Mauri Kunnas -näyttely", "https://www.espoo.fi/en/mauri-kunnas-exhibition"];
    SOURCES.poropuisto = ["Nuuksion Poropuisto: aukioloajat ja hinnat", "https://www.nuuksioreindeerpark.fi/fi/aukioloajat/"];
    SOURCES.myhelporo = ["MyHelsinki: Nuuksion Poropuisto", "https://www.myhelsinki.fi/fi/places/nuuksion-poropuisto/"];
    SOURCES.leossuomenoja = ["Leo's Espoo Suomenoja", "https://www.leos.fi/en/our-playcenters/espoo/suomenoja"];
    SOURCES.leoslaajalahti = ["Leo's Espoo Laajalahti: aukiolo ja hinnat", "https://www.leos.fi/en/our-playcenters/espoo/laajalahti"];
    SOURCES.dapespoo = ["Duudsonit Activity Park: aukioloajat", "https://dap.fi/aukioloajat/"];
    SOURCES.dapliput = ["Duudsonit Activity Park: hinnat", "https://dap.fi/liput/"];
    SOURCES.hm1alakivi = ["Palvelukartta: Alakivenpuiston kuntoportaat", "https://palvelukartta.hel.fi/fi/unit/68542"];
    SOURCES.hm1albert = ["HelsinkiMissio: Albertin olohuone", "https://www.helsinkimissio.fi/hae-apua/perheille/albertin-olohuone/"];
    SOURCES.hm1alppikyla = ["Palvelukartta: Alppikylänhuipun kuntoportaat", "https://palvelukartta.hel.fi/fi/unit/72559"];
    SOURCES.hm1amosrex = ["Amos Rex: etusivu ja aukioloajat", "https://amosrex.fi/"];
    SOURCES.hm1amosrexvisit = ["Amos Rex: Tule meille ja liput", "https://amosrex.fi/tule-meille/"];
    SOURCES.hm1amosrexsm = ["Palvelukartta: Amos Rex", "https://palvelukartta.hel.fi/fi/unit/55959"];
    SOURCES.hm1annala = ["Annalan huvila", "https://annalanhuvila.fi/"];
    SOURCES.hm1annalasm = ["Palvelukartta: Annalan huvila", "https://palvelukartta.hel.fi/fi/unit/59446"];
    SOURCES.hm1annantalo = ["Annantalo", "https://www.annantalo.fi/"];
    SOURCES.hm1annantalovisit = ["Annantalo: Kävijälle", "https://www.annantalo.fi/fi/k%C3%A4vij%C3%A4lle"];
    SOURCES.hm1annantaloevents = ["Helsingin tapahtumat: Annantalo", "https://tapahtumat.hel.fi/fi/haku?places=tprek%3A7254"];
    SOURCES.nuoripihlaja = ["Helsingin nuorisopalvelut: Pihlajamäen nuorisopuisto", "https://nuorten.hel.fi/nuorisotalot/pihlajamaen-nuorisopuisto/"];
    SOURCES.nuorikumpula = ["Helsingin nuorisopalvelut: Kumpulan koulukasvitarha", "https://nuorten.hel.fi/nuorisotalot/kumpulan-koulukasvitarha/"];
    SOURCES.nuoriluuppi = ["Helsingin nuorisopalvelut: Luuppi skeittihalli", "https://nuorten.hel.fi/nuorisotalot/luuppi-skate/"];
    SOURCES.nuorimalmi = ["Helsingin nuorisopalvelut: Malminkartanon harrastushalli", "https://nuorten.hel.fi/nuorisotalot/malminkartanon-harrastushalli/"];
    SOURCES.liikennekaupunki = ["Helsingin nuorisopalvelut: Lasten liikennekaupunki", "https://nuorten.hel.fi/nuorisotalot/lasten-liikennekaupunki/"];
    SOURCES.hm1aurinkolahti = ["Helsingin kaupunki: Aurinkolahden uimaranta", "https://www.hel.fi/fi/kulttuuri-ja-vapaa-aika/ulkoilu-puistot-ja-luontokohteet/uimarannat/helsingin-uimarannat/aurinkolahden-uimaranta"];
    SOURCES.hm1fastholma = ["Helsingin kaupunki: Fastholman lintutorni", "https://www.hel.fi/fi/kulttuuri-ja-vapaa-aika/ulkoilu-puistot-ja-luontokohteet/ulkoilualueet/viikin-luontoalue/fastholman-lintutorni"];
    SOURCES.hm1alppiruusu = ["Helsingin kaupunki: Alppiruusupuisto", "https://www.hel.fi/fi/kulttuuri-ja-vapaa-aika/ulkoilu-puistot-ja-luontokohteet/puistot/alppiruusupuisto"];
    SOURCES.hm1harakka = ["Helsingin kaupunki: Harakan luontokeskus", "https://www.hel.fi/fi/kaupunkiymparisto-ja-liikenne/ympariston-ja-luonnon-suojelu/ymparistokasvatus-ja-luontokeskus/harakan-luontokeskus"];
    SOURCES.hm1harakkasm = ["Palvelukartta: Harakan saari", "https://palvelukartta.hel.fi/fi/unit/7264"];
    SOURCES.hm1merenkavijat = ["Merenkävijät: yhteysvene", "https://www.merenkavijat.fi/yhteysveneen-aikataulu-ja-hinnasto.html"];
    SOURCES.hm1kalkkikallio = ["Vantaa: Kalkkikallion luonnonsuojelualue", "https://www.vantaa.fi/fi/palveluhakemisto/toimipiste/kalkkikallion-luonnonsuojelualue"];
    SOURCES.hm1kalkkikalliosm = ["Palvelukartta: Kalkkikallion luontopolku", "https://palvelukartta.hel.fi/fi/unit/74732"];
    SOURCES.hm1kanneltalo = ["Kanneltalo", "https://www.kanneltalo.fi/"];
    SOURCES.hm1kanneltalosm = ["Palvelukartta: Kanneltalo", "https://palvelukartta.hel.fi/fi/unit/7255"];
    SOURCES.hm1lauttasaari = ["Helsingin kaupunki: Lauttasaaren uimaranta", "https://www.hel.fi/fi/kulttuuri-ja-vapaa-aika/ulkoilu-puistot-ja-luontokohteet/uimarannat/helsingin-uimarannat/lauttasaaren-uimaranta"];
    SOURCES.hm1lauttasaarism = ["Palvelukartta: Lauttasaaren uimaranta", "https://palvelukartta.hel.fi/fi/unit/40098"];
    SOURCES.hm1kaari = ["Kauppakeskus Kaari: Lapsiperheet", "https://kauppakeskuskaari.fi/lapsiperheet/"];
    SOURCES.hm1kaarihours = ["Kauppakeskus Kaari: Aukioloajat", "https://kauppakeskuskaari.fi/info/aukioloajat/"];
    SOURCES.hm1linnunlaulu = ["Palvelukartta: Linnunlaulun silta", "https://palvelukartta.hel.fi/fi/unit/54875"];
    SOURCES.hm2longinoja = ["Palvelukartta: Longinojan luontopolku", "https://palvelukartta.hel.fi/fi/unit/77921"];
    SOURCES.hm2malminkmyhel = ["MyHelsinki: Malminkartanonhuippu", "https://www.myhelsinki.fi/fi/nae-ja-koe/nahtavyydet/malminkartanonhuippu-eli-malminkartanon-tayttomaki"];
    SOURCES.hm2malminkreitti = ["Palvelukartta: Malminkartanonhuipun ulkoilureitti", "https://palvelukartta.hel.fi/fi/unit/50936"];
    SOURCES.hm2malminkuudistus = ["hel.fi: Malminkartanonhuipun uudistus", "https://www.hel.fi/fi/kaupunkiymparisto-ja-liikenne/kaupunkisuunnittelu-ja-rakentaminen/suunnitelmat-ja-rakennushankkeet/malminkartanonhuipun-uudistus"];
    SOURCES.hm2malmitalo = ["Malmitalo", "https://www.malmitalo.fi/"];
    SOURCES.hm2malmitalosaav = ["Malmitalo: saavutettavuus", "https://www.malmitalo.fi/fi/saavutettavuus"];
    SOURCES.hm2maunulamaja = ["Helsingin Latu: Maunulan maja", "https://www.helsinginlatu.fi/yhdistyksen_esittely/yhteystiedot2/mm/"];
    SOURCES.hm2maunulakahvila = ["Maunulan ulkoilumajan kahvila", "https://maunulanulkoilumaja.fi/"];
    SOURCES.hm2maunulamajasm = ["Palvelukartta: Maunulan ulkoilumaja", "https://palvelukartta.hel.fi/fi/unit/40873"];
    SOURCES.hm2maunulatalo = ["hel.fi: Maunula-talo", "https://www.hel.fi/fi/kulttuuri-ja-vapaa-aika/kulttuuri/maunula-talo"];
    SOURCES.hm2maunulatalosm = ["Palvelukartta: Maunula-talo", "https://palvelukartta.hel.fi/fi/unit/74355"];
    SOURCES.hm2verkkokauppa = ["Verkkokauppa.com: Helsingin myymälä", "https://www.verkkokauppa.com/fi/myymalat/helsinki"];
    SOURCES.hm2verkkokauppasm = ["Palvelukartta: Verkkokauppa.com Helsinki", "https://palvelukartta.hel.fi/fi/unit/21196"];
    SOURCES.hm2minitripla = ["Mall of Tripla: Mini-Tripla", "https://malloftripla.fi/en/stores-services/palvelut/mini-tripla/-/1a9"];
    SOURCES.hm2munkkiniemi = ["Palvelukartta: Munkkiniemen uimaranta", "https://palvelukartta.hel.fi/fi/unit/41601"];
    SOURCES.hm2mustasaari = ["Mustasaaren toimintakeskus", "https://www.mustasaarentoimintakeskus.fi/"];
    SOURCES.hm2mustasaarism = ["Palvelukartta: Mustasaari", "https://palvelukartta.hel.fi/fi/unit/20735"];
    SOURCES.hm2mustasaariranta = ["Palvelukartta: Mustasaari / Uimaranta", "https://palvelukartta.hel.fi/fi/unit/41470"];
    SOURCES.hm2mustikkamaa = ["Palvelukartta: Mustikkamaan uimaranta", "https://palvelukartta.hel.fi/fi/unit/40559"];
    SOURCES.hm2sampo = ["Nukketeatteri Sampo", "https://nukketeatterisampo.fi/"];
    SOURCES.hm2sampoohjelmisto = ["Nukketeatteri Sampo: ohjelmisto", "https://nukketeatterisampo.fi/ohjelmisto/"];
    SOURCES.hm2samponayttelyt = ["Nukketeatteri Sampo: näyttelyt", "https://nukketeatterisampo.fi/nayttelyt"];
    SOURCES.hm2samposaapuminen = ["Nukketeatteri Sampo: saapuminen ja esteettömyys", "https://nukketeatterisampo.fi/saapuminen-esteettomyys/"];
    SOURCES.hm2kiasma = ["Kiasma: liput, aukiolo ja saapuminen", "https://kiasma.fi/liput-aukiolo-ja-saapuminen/"];
    SOURCES.hm2patterimaki = ["Vihreät sylit (Helsingin kaupunki): Patterimäki", "https://vihreatsylit.fi/patterimaki/"];
    SOURCES.hm2patterimakiuut = ["hel.fi: Patterimäen luonnonsuojelualueella uusitaan kalusteita", "https://www.hel.fi/fi/uutiset/patterimaen-luonnonsuojelualueella-uusitaan-kalusteita-ja-parannetaan-reitteja"];
    SOURCES.hm2patterimakism = ["Palvelukartta: Leikkipaikka Patterimäki", "https://palvelukartta.hel.fi/fi/unit/26003"];
    SOURCES.hm2hiidenkirnut = ["Vihreät sylit (Helsingin kaupunki): Aarnipata ja Rauninmalja", "https://vihreatsylit.fi/aarnipata-ja-rauninmalja/"];
    SOURCES.hm2hiidenkirnutsm = ["Palvelukartta: Pihlajamäen hiidenkirnut", "https://palvelukartta.hel.fi/fi/unit/57091"];
    SOURCES.hm2plotti = ["hel.fi: Pirkkolan Plotti", "https://www.hel.fi/fi/kulttuuri-ja-vapaa-aika/ulkoilu-puistot-ja-luontokohteet/uimarannat/maauimalat/pirkkolan-plotti-uimapaikka-pirkkolan-liikuntapuistossa"];
    SOURCES.hm2plottism = ["Palvelukartta: Pirkkolan liikuntapuisto / Uimapaikka (Plotti)", "https://palvelukartta.hel.fi/fi/unit/40476"];
    SOURCES.hm2puotila = ["Palvelukartta: Puotilan uimaranta", "https://palvelukartta.hel.fi/fi/unit/40020"];
    SOURCES.hm2kirsikka = ["Vihreät sylit (Helsingin kaupunki): Kirsikkapuisto", "https://vihreatsylit.fi/kirsikkapuisto/"];
    SOURCES.hm2kirsikkasm = ["Palvelukartta: Roihuvuoren Kirsikkapuisto", "https://palvelukartta.hel.fi/fi/unit/54683"];
    SOURCES.hm3seurasaari = ["Seurasaari, Helsingin kaupunki", "https://www.hel.fi/fi/kulttuuri-ja-vapaa-aika/ulkoilu-puistot-ja-luontokohteet/ulkoilualueet/seurasaari"];
    SOURCES.hm3seuraulkomuseo = ["Seurasaaren ulkomuseo, Suomen kansallismuseo", "https://suomenkansallismuseo.fi/kohde/seurasaaren-ulkomuseo/"];
    SOURCES.hm3pk = ["Seurasaari, palvelukartta", "https://palvelukartta.hel.fi/fi/unit/20837"];
    SOURCES.hm3mustikkamaa = ["Mustikkamaa, Helsingin kaupunki", "https://www.hel.fi/fi/kulttuuri-ja-vapaa-aika/ulkoilu-puistot-ja-luontokohteet/ulkoilualueet/mustikkamaa"];
    SOURCES.hm3tahto = ["TAHTO: aukioloajat ja pääsymaksut", "https://tahto.com/tule-meille/"];
    SOURCES.hm3tahtotapahtumat = ["TAHTO: tapahtumat ja yleisöopastukset", "https://tahto.com/category/tapahtumat-ja-yleisoopastukset/"];
    SOURCES.hm3tahtosaav = ["TAHTO: saavutettavuus ja palvelut", "https://tahto.com/tule-meille/saavutettavuus/"];
    SOURCES.hm3taivas = ["Taivaskallio, palvelukartta", "https://palvelukartta.hel.fi/fi/unit/56373"];
    SOURCES.hm3tali = ["Talin perhepolku, palvelukartta", "https://palvelukartta.hel.fi/fi/unit/50022"];
    SOURCES.hm3tmliput = ["Tekniikan museo: aukioloajat ja liput", "https://www.tekniikanmuseo.fi/aukioloajat-ja-liput/"];
    SOURCES.hm3tmpoik = ["Tekniikan museo: poikkeavat aukioloajat", "https://www.tekniikanmuseo.fi/aukioloajat-ja-liput/poikkeusaukiolot/"];
    SOURCES.hm3tmsaap = ["Tekniikan museo: saapuminen ja esteettömyys", "https://www.tekniikanmuseo.fi/aukioloajat-ja-liput/saapuminen-ja-esteettomyys/"];
    SOURCES.hm3tm = ["Tekniikan museo, etusivu", "https://www.tekniikanmuseo.fi/"];
    SOURCES.hm3tmtapahtumat = ["Tekniikan museo: tapahtumat", "https://www.tekniikanmuseo.fi/tapahtuma/"];
    SOURCES.hm3terva = ["Tervasaaren palvelut, palvelukartta", "https://palvelukartta.hel.fi/fi/unit/26062"];
    SOURCES.hm3tuomari = ["Tuomarinkartanon ulkoilualue, Helsingin kaupunki", "https://www.hel.fi/fi/kulttuuri-ja-vapaa-aika/ulkoilu-puistot-ja-luontokohteet/ulkoilualueet/tuomarinkartanon-ulkoilualue"];
    SOURCES.hm3tuomaripk = ["Tuomarinkylän kartano, palvelukartta", "https://palvelukartta.hel.fi/fi/unit/54524"];
    SOURCES.hm3tuori = ["Tuorinniemen uimaranta, Helsingin kaupunki", "https://www.hel.fi/fi/kulttuuri-ja-vapaa-aika/ulkoilu-puistot-ja-luontokohteet/uimarannat/helsingin-uimarannat/tuorinniemen-uimaranta"];
    SOURCES.hm3toolo = ["Töölön kirjasto, palvelukartta", "https://palvelukartta.hel.fi/fi/unit/8149"];
    SOURCES.hm3toolokirjastot = ["Töölön kirjasto, Kirjastohakemisto", "https://api.kirjastot.fi/v4/library/84851?with=services&lang=fi"];
    SOURCES.hm3koski = ["Vanhankaupunginkoski, palvelukartta", "https://palvelukartta.hel.fi/fi/unit/80739"];
    SOURCES.hm3kks = ["Kuninkaankartanonsaaren kunnostus, Helsingin kaupunki", "https://www.hel.fi/fi/uutiset/historiallisen-kuninkaankartanonsaaren-kunnostus-kaynnistyy"];
    SOURCES.hm3veija = ["Veijarivuoren uimaranta, Helsingin kaupunki", "https://www.hel.fi/fi/kulttuuri-ja-vapaa-aika/ulkoilu-puistot-ja-luontokohteet/uimarannat/helsingin-uimarannat/veijarivuoren-uimaranta"];
    SOURCES.hm3vhuippu = ["Vuosaarenhuippu, Helsingin kaupunki", "https://www.hel.fi/fi/kulttuuri-ja-vapaa-aika/ulkoilu-puistot-ja-luontokohteet/puistot/vuosaarenhuippu"];
    SOURCES.hm3vhuippupk = ["Pirjon polku (Vuosaarenhuippu), palvelukartta", "https://palvelukartta.hel.fi/fi/unit/77919"];
    SOURCES.hp1etupelto = ["Helsinki: Leikkipuisto Etupelto", "https://www.hel.fi/fi/kasvatus-ja-koulutus/leikkipuisto-etupelto"];
    SOURCES.hp1eugen = ["Palvelukartta: Leikkipaikka Eugen Schaumanin puisto", "https://palvelukartta.hel.fi/fi/unit/25828"];
    SOURCES.hp1sahkottaja = ["Palvelukartta: Leikkipaikka Sähköttäjänpuisto", "https://palvelukartta.hel.fi/fi/unit/26054"];
    SOURCES.hp1telakka = ["Palvelukartta: Leikkipaikka Telakanpuistikko", "https://palvelukartta.hel.fi/fi/unit/26060"];
    SOURCES.hp1arabia = ["Helsinki: Leikkipuisto Arabia", "https://www.hel.fi/fi/kasvatus-ja-koulutus/leikkipuisto-arabia"];
    SOURCES.hp1brahe = ["Helsinki: Leikkipuisto Brahe", "https://www.hel.fi/fi/kasvatus-ja-koulutus/leikkipuisto-brahe"];
    SOURCES.hp1filpus = ["Helsinki: Leikkipuisto Filpus", "https://www.hel.fi/fi/kasvatus-ja-koulutus/leikkipuisto-filpus"];
    SOURCES.hp1haruspuisto = ["Helsinki: Leikkipuisto Haruspuisto", "https://www.hel.fi/fi/kasvatus-ja-koulutus/leikkipuisto-haruspuisto"];
    SOURCES.hp1hilleri = ["Helsinki: Leikkipuisto Hilleri", "https://www.hel.fi/fi/kasvatus-ja-koulutus/leikkipuisto-hilleri"];
    SOURCES.hp1ida = ["Helsinki: Leikkipuisto Ida", "https://www.hel.fi/fi/kasvatus-ja-koulutus/leikkipuisto-ida"];
    SOURCES.hp1intia = ["Helsinki: Leikkipuisto Intia", "https://www.hel.fi/fi/kasvatus-ja-koulutus/leikkipuisto-intia"];
    SOURCES.hp1isoantti = ["Helsinki: Leikkipuisto Iso-Antti", "https://www.hel.fi/fi/kasvatus-ja-koulutus/leikkipuisto-iso-antti"];
    SOURCES.hp1isonneva = ["Helsinki: Leikkipuisto Isonneva", "https://www.hel.fi/fi/kasvatus-ja-koulutus/leikkipuisto-isoneva"];
    SOURCES.hp1kankare = ["Helsinki: Leikkipuisto Kankarepuisto", "https://www.hel.fi/fi/kasvatus-ja-koulutus/leikkipuisto-kankarepuisto"];
    SOURCES.hp1kannelmaki = ["Helsinki: Leikkipuisto Kannelmäki", "https://www.hel.fi/fi/kasvatus-ja-koulutus/leikkipuisto-kannelmaki"];
    SOURCES.hp1kesanto = ["Helsinki: Leikkipuisto Kesanto", "https://www.hel.fi/fi/kasvatus-ja-koulutus/leikkipuisto-kesanto"];
    SOURCES.hp1kiikku = ["Helsinki: Leikkipuisto Kiikku", "https://www.hel.fi/fi/kasvatus-ja-koulutus/leikkipuisto-kiikku"];
    SOURCES.hp1kiiltotahti = ["Helsinki: Leikkipuisto Kiiltotähti", "https://www.hel.fi/fi/kasvatus-ja-koulutus/leikkipuisto-kiiltotahti"];
    SOURCES.hp1kimmo = ["Helsinki: Leikkipuisto Kimmo", "https://www.hel.fi/fi/kasvatus-ja-koulutus/leikkipuisto-kimmo"];
    SOURCES.hp1kipina = ["Helsinki: Leikkipuisto Kipinäpuisto", "https://www.hel.fi/fi/kasvatus-ja-koulutus/leikkipuisto-kipinapuisto"];
    SOURCES.hp2kotinummi = ["Leikkipuisto Kotinummi, hel.fi", "https://www.hel.fi/fi/kasvatus-ja-koulutus/leikkipuisto-kotinummi"];
    SOURCES.hp2kurranummi = ["Leikkipuisto Kurranummi, hel.fi", "https://www.hel.fi/fi/kasvatus-ja-koulutus/leikkipuisto-kurranummi"];
    SOURCES.hp2lahnalahti = ["Leikkipuisto Lahnalahti, hel.fi", "https://www.hel.fi/fi/kasvatus-ja-koulutus/leikkipuisto-lahnalahti"];
    SOURCES.hp2lampi = ["Leikkipuisto Lampi, hel.fi", "https://www.hel.fi/fi/kasvatus-ja-koulutus/leikkipuisto-lampi"];
    SOURCES.hp2laurinniitty = ["Leikkipuisto Laurinniitty, hel.fi", "https://www.hel.fi/fi/kasvatus-ja-koulutus/leikkipuisto-laurinniitty"];
    SOURCES.hp2lehdokki = ["Leikkipuisto Lehdokki, hel.fi", "https://www.hel.fi/fi/kasvatus-ja-koulutus/leikkipuisto-lehdokki"];
    SOURCES.hp2linnunrata = ["Leikkipuisto Linnunrata, hel.fi", "https://www.hel.fi/fi/kasvatus-ja-koulutus/leikkipuisto-linnunrata"];
    SOURCES.hp2lohikaarmepuisto = ["Leikkipuisto Lohikäärmepuisto, hel.fi", "https://www.hel.fi/fi/kasvatus-ja-koulutus/leikkipuisto-lohikaarmepuisto"];
    SOURCES.hp2maasalpa = ["Leikkipuisto Maasälpä, hel.fi", "https://www.hel.fi/fi/kasvatus-ja-koulutus/leikkipuisto-maasalpa"];
    SOURCES.hp2maatulli = ["Leikkipuisto Maatulli, hel.fi", "https://www.hel.fi/fi/kasvatus-ja-koulutus/leikkipuisto-maatulli"];
    SOURCES.hp2munkki = ["Leikkipuisto Munkki, hel.fi", "https://www.hel.fi/fi/kasvatus-ja-koulutus/leikkipuisto-munkki"];
    SOURCES.hp2mustakivi = ["Leikkipuisto Mustakivi, hel.fi", "https://www.hel.fi/fi/kasvatus-ja-koulutus/leikkipuisto-mustakivi"];
    SOURCES.hp2myllynsiipi = ["Leikkipuisto Myllynsiipi, hel.fi", "https://www.hel.fi/fi/kasvatus-ja-koulutus/leikkipuisto-myllynsiipi"];
    SOURCES.hp2makitorppa = ["Leikkipuisto Mäkitorppa, hel.fi", "https://www.hel.fi/fi/kasvatus-ja-koulutus/leikkipuisto-makitorppa"];
    SOURCES.hp2nuoli = ["Leikkipuisto Nuoli, hel.fi", "https://www.hel.fi/fi/kasvatus-ja-koulutus/leikkipuisto-nuoli"];
    SOURCES.hp2nurkka = ["Leikkipuisto Nurkka, hel.fi", "https://www.hel.fi/fi/kasvatus-ja-koulutus/leikkipuisto-nurkka"];
    SOURCES.hp2orava = ["Leikkipuisto Orava, hel.fi", "https://www.hel.fi/fi/kasvatus-ja-koulutus/leikkipuisto-orava"];
    SOURCES.hp2roihuvuori = ["Leikkipuisto Roihuvuori, hel.fi", "https://www.hel.fi/fi/kasvatus-ja-koulutus/leikkipuisto-roihuvuori"];
    SOURCES.hp2loru = ["Leikkipuisto Loru, hel.fi", "https://www.hel.fi/fi/kasvatus-ja-koulutus/leikkipuisto-loru"];
    SOURCES.hp2kurkimaki = ["Leikkipaikka Kurkimäki, palvelukartta", "https://palvelukartta.hel.fi/fi/unit/75959"];
    SOURCES.hp3smapi = ["Helsingin seudun palvelukartta (rajapinta)", "https://api.hel.fi/servicemap/v2/"];
    SOURCES.hp3rudolf = ["Leikkipuisto Rudolf, hel.fi ja palvelukartta", "https://www.hel.fi/fi/kasvatus-ja-koulutus/leikkipuisto-rudolf"];
    SOURCES.hp3pihlajisto = ["Leikkipuisto Pihlajisto, hel.fi ja palvelukartta", "https://www.hel.fi/fi/kasvatus-ja-koulutus/leikkipuisto-pihlajisto"];
    SOURCES.hp3seppa = ["Leikkipuisto Seppä, hel.fi ja palvelukartta", "https://www.hel.fi/fi/kasvatus-ja-koulutus/leikkipuisto-seppa"];
    SOURCES.hp3taivallahti = ["Leikkipuisto Taivallahti, hel.fi ja palvelukartta", "https://www.hel.fi/fi/kasvatus-ja-koulutus/leikkipuisto-taivallahti"];
    SOURCES.hp3viikkari = ["Leikkipuisto Viikkari, hel.fi ja palvelukartta", "https://www.hel.fi/fi/kasvatus-ja-koulutus/leikkipuisto-viikkari"];
    SOURCES.hp3vahatupa = ["Leikkipuisto Vähätupa, hel.fi ja palvelukartta", "https://www.hel.fi/fi/kasvatus-ja-koulutus/leikkipuisto-vahatupa"];
    SOURCES.hp3torpparinmaki = ["Leikkipuisto Torpparinmäki, hel.fi ja palvelukartta", "https://www.hel.fi/fi/kasvatus-ja-koulutus/leikkipuisto-torpparinmaki"];
    SOURCES.hp3kajuutta = ["Perhetalo Kajuutta, hel.fi ja palvelukartta", "https://www.hel.fi/fi/kasvatus-ja-koulutus/perhetalo-kajuutta"];
    SOURCES.hp3rusthollari = ["Leikkipuisto Rusthollari, hel.fi ja palvelukartta", "https://www.hel.fi/fi/kasvatus-ja-koulutus/leikkipuisto-rusthollari"];
    SOURCES.hp3rusthollarilk = ["Leikkipuisto Rusthollari / Luistelukenttä, palvelukartta", "https://palvelukartta.hel.fi/fi/unit/47848"];
    SOURCES.hp3trumpetti = ["Leikkipuisto Trumpetti, hel.fi ja palvelukartta", "https://www.hel.fi/fi/kasvatus-ja-koulutus/leikkipuisto-trumpetti"];
    SOURCES.hp3trumpettilk = ["Leikkipuisto Trumpetti / Luistelukenttä, palvelukartta", "https://palvelukartta.hel.fi/fi/unit/42054"];
    SOURCES.hp3tullinpuomi = ["Leikkipuisto Tullinpuomi, hel.fi ja palvelukartta", "https://www.hel.fi/fi/kasvatus-ja-koulutus/leikkipuisto-tullinpuomi"];
    SOURCES.hp3tullinpuomilk = ["Leikkipuisto Tullinpuomi / Luistelukenttä, palvelukartta", "https://palvelukartta.hel.fi/fi/unit/40839"];
    SOURCES.hp3tuorinniemi = ["Leikkipuisto Tuorinniemi, hel.fi ja palvelukartta", "https://www.hel.fi/fi/kasvatus-ja-koulutus/leikkipuisto-tuorinniemi"];
    SOURCES.hp3ulvila = ["Leikkipuisto Ulvila, hel.fi ja palvelukartta", "https://www.hel.fi/fi/kasvatus-ja-koulutus/leikkipuisto-ulvila"];
    SOURCES.hp3ulvilalk = ["Leikkipuisto Ulvila / Luistelukenttä, palvelukartta", "https://palvelukartta.hel.fi/fi/unit/42191"];
    SOURCES.hp3viiri = ["Leikkipuisto Viiri, hel.fi ja palvelukartta", "https://www.hel.fi/fi/kasvatus-ja-koulutus/leikkipuisto-viiri"];
    SOURCES.hp3viirilk = ["Leikkipuisto Viiri / Luistelukenttä, palvelukartta", "https://palvelukartta.hel.fi/fi/unit/39986"];
    SOURCES.pk1vantaaleikki = ["Palvelukartta / Vantaa: puistoleikkipaikat", "https://www.vantaa.fi/fi/palveluhakemisto/palvelu/puistoleikkipaikat"];
    SOURCES.pk1arabiapk = ["Palvelukartta: Arabianrannan kirjasto", "https://palvelukartta.hel.fi/fi/unit/8254"];
    SOURCES.pk1arabiakirjastot = ["Kirjastot.fi: Arabianrannan kirjasto", "https://api.kirjastot.fi/v4/library?name=Arabianrannan&with=services&lang=fi"];
    SOURCES.pk1ateneumliput = ["Ateneum: aukioloajat ja liput", "https://ateneum.fi/aukioloajat-ja-liput/"];
    SOURCES.pk1ateneumlapset = ["Ateneum: lasten kanssa", "https://ateneum.fi/lasten-kanssa/"];
    SOURCES.pk1isokallahti = ["Palvelukartta: Ison Kallahden uimaranta", "https://palvelukartta.hel.fi/fi/unit/40950"];
    SOURCES.pk1kallahdenniemi = ["Palvelukartta: Kallahdenniemen uimaranta", "https://palvelukartta.hel.fi/fi/unit/40150"];
    SOURCES.pk1kivinokka = ["Palvelukartta: Kivinokan uimaranta", "https://palvelukartta.hel.fi/fi/unit/41031"];
    SOURCES.pk1kontula = ["Palvelukartta: Kontulan kelkkapuisto", "https://palvelukartta.hel.fi/fi/unit/54796"];
    SOURCES.pk1kormu = ["Palvelukartta / Vantaa: Kormuniityn lammasaitaus, kesälampaat", "https://palvelukartta.hel.fi/fi/unit/75310"];
    SOURCES.pk1kumpula = ["Palvelukartta: Kumpulan maauimala (aukiolo, hinnat, altaat)", "https://palvelukartta.hel.fi/fi/unit/40823"];
    SOURCES.pk1kuusiluoto = ["Palvelukartta: Kuusiluoto", "https://palvelukartta.hel.fi/fi/unit/57204"];
    SOURCES.pk1laajasalo = ["Palvelukartta: Laajasalon uimaranta", "https://palvelukartta.hel.fi/fi/unit/40802"];
    SOURCES.pk2palvelukartta = ["Pääkaupunkiseudun palvelukartta", "https://palvelukartta.hel.fi/"];
    SOURCES.pk2lemmen = ["Luontoon.fi: Lemmenlaakson luontopolku", "https://www.luontoon.fi/fi/reitit/lemmenlaakson-luontopolku-jarvenpaa-515544"];
    SOURCES.pk2leos = ["Leo's Helsinki, Roihupelto", "https://www.leos.fi/sisaleikkipuistot/helsinki/roihupelto"];
    SOURCES.pk2leppakorpi = ["Vantaa: Leppäkorven uimaranta", "https://www.vantaa.fi/fi/palveluhakemisto/toimipiste/leppakorven-uimaranta"];
    SOURCES.pk2myllyhks = ["Nurmijärvi: Myllykosken luonnonsuojelualueen hoito- ja käyttösuunnitelma 2026", "https://www.nurmijarvi.fi/wp-content/uploads/2026/08/Myllykosken_lsa_hoito_ja_kayttosuunnitelma_02022026.pdf"];
    SOURCES.pk2myllyesite = ["Nurmijärvi: Koskikara-luontopolun esite", "https://nurmijarvi.fi/wp-content/uploads/2019/10/Koskikara-luontopolku-esite.pdf"];
    SOURCES.pk2pilvipolku = ["Suomi.fi / Sipoon kunta: Luontopolku, Pilvijärventien lähtöpiste", "https://www.suomi.fi/services/servicepoint/nature-trail-pilvijarventie-starting-point-the-municipality-of-sipoo/a7a8939e-483c-4151-b644-aedb02b388ca"];
    SOURCES.pk2pilviranta = ["Sipoo: Pilvijärven uimaranta", "https://sipoo.fi/?p=91100"];
    SOURCES.pk2punsulka = ["Luontoon.fi: Punaisen sulan salaisuus -lasten luontopolku", "https://www.luontoon.fi/fi/reitit/punaisen-sulan-salaisuus-lasten-luontopolku-espoo-189716"];
    SOURCES.pk2salmi = ["Helsinki: Salmen ulkoilualue", "https://www.hel.fi/fi/kulttuuri-ja-vapaa-aika/ulkoilu-puistot-ja-luontokohteet/ulkoilualueet/salmen-ulkoilualue"];
    SOURCES.pk2sarvi = ["Uuvi: Sarvikallio", "https://uuvi.fi/fi/kohde/sarvikallio/"];
    SOURCES.pk2sarviluontoon = ["Luontoon.fi: Sarvikallio", "https://www.luontoon.fi/en/destinations/sarvikallio-outdoor-recreation-area-tuusula-528264-en"];
    SOURCES.pk3zippy = ["Seikkailupuisto Zippy – etusivu ja aukioloajat", "https://www.zippy.fi/aukioloajat"];
    SOURCES.pk3zippyhinnat = ["Seikkailupuisto Zippy – hinnat", "https://www.zippy.fi/hinnat-prices"];
    SOURCES.pk3siikajarvi = ["Palvelukartta: Siikajärven uimaranta (Espoo)", "https://palvelukartta.hel.fi/fi/unit/39412"];
    SOURCES.pk3siimes = ["hel.fi: Siimespolku", "https://www.hel.fi/fi/kulttuuri-ja-vapaa-aika/ulkoilu-puistot-ja-luontokohteet/ulkoilualueet/haltialan-luontoalue/siimespolku"];
    SOURCES.pk3skata = ["Pääkaupunkiseudun 4H: Skatan kotieläinpiha", "https://www.pks4h.fi/kotielainpihat/skatan-kotielainpiha/"];
    SOURCES.pk3skatasm = ["Palvelukartta: Skatan 4H-kotieläinpiha", "https://palvelukartta.hel.fi/fi/unit/64645"];
    SOURCES.pk3soltorp = ["Palvelukartta: Soltorpin lasten luontopolku", "https://palvelukartta.hel.fi/fi/unit/74353"];
    SOURCES.pk3soltorplsa = ["vantaa.fi: Soltorpin luonnonsuojelualue", "https://www.vantaa.fi/fi/palveluhakemisto/toimipiste/soltorpin-luonnonsuojelualue"];
    SOURCES.pk3vantaaluonto = ["vantaa.fi: Vantaan luontoalueet kutsuvat ulkoilemaan (28.5.2024)", "https://www.vantaa.fi/fi/ajankohtaista/artikkeli/vantaan-luontoalueet-kutsuvat-ulkoilemaan"];
    SOURCES.pk3stortrask = ["luontoon.fi: Storträsk, vaativa esteetön reitti", "https://www.luontoon.fi/en/trails/stortrask-demanding-accessible-trail-vantaa-191974-en"];
    SOURCES.pk3stromberg = ["Palvelukartta: Strömberginpuisto", "https://palvelukartta.hel.fi/fi/unit/57128"];
    SOURCES.pk3strombergleikki = ["hel.fi: Leikkipuisto Strömberg", "https://www.hel.fi/fi/kasvatus-ja-koulutus/leikkipuisto-stromberg"];
    SOURCES.pk3uutela = ["hel.fi: Uutelan ulkoilualue", "https://www.hel.fi/fi/kulttuuri-ja-vapaa-aika/ulkoilu-puistot-ja-luontokohteet/ulkoilualueet/uutelan-ulkoilualue"];
    SOURCES.pk3herppi = ["Palvelukartta: Uutelan herppipolku", "https://palvelukartta.hel.fi/fi/unit/72523"];
    SOURCES.pk3saaksi = ["nurmijarvi.fi: Sääksi – kirkkaasti kauneinta Suomea (2026)", "https://www.nurmijarvi.fi/teemasivut/tiedotuslehti/nurmijarvi-lehti-2026-1/matkailu/saaksi-kirkkaasti-kauneinta-suomea/"];
    SOURCES.pk3tapaninvainio = ["Palvelukartta: Tapaninvainion uimaranta", "https://palvelukartta.hel.fi/fi/unit/41326"];
    SOURCES.pk3vaakkoi = ["hel.fi: Vaakkoin ulkoilualue", "https://www.hel.fi/fi/kulttuuri-ja-vapaa-aika/ulkoilu-puistot-ja-luontokohteet/ulkoilualueet/vaakkoin-ulkoilualue"];
    SOURCES.pk3vantaankoski = ["vantaa.fi: Vantaankosken opastuspiste", "https://www.vantaa.fi/fi/palveluhakemisto/toimipiste/vantaankosken-opastuspiste"];
    SOURCES.pk3vetokannas = ["vantaa.fi: Vetokannaksen uimaranta", "https://www.vantaa.fi/fi/palveluhakemisto/toimipiste/vetokannaksen-uimaranta"];
    SOURCES.pienten2024 = ["Pienten Helsinki: Helsingin uusimmat leikkipaikat 2024", "https://pientenhelsinki.pages.dev/esittelyssa-helsingin-uusimmat-leikkipaikat-2024/"];
    SOURCES.es46222 = ["Espoo: Oittaan Angry Birds -puisto", "https://www.espoo.fi/fi/toimipisteet/46222"];
    SOURCES.es74810 = ["Espoo: Syvänsalmenpuisto valmistui", "https://www.espoo.fi/en/news/2023/12/new-syvansalmenpuisto-park-completed-finnoo"];
    SOURCES.es57272 = ["Espoo: Matinkylän uimarannan leikkipaikka", "https://www.espoo.fi/fi/toimipisteet/57272"];
    SOURCES.es35486 = ["Espoo: Tuohisniityn leikkipaikka", "https://www.espoo.fi/en/projects/tuohisniitty-playground"];
    SOURCES.va78269 = ["Vantaa: Leikkipaikka Timanttikiteenpuisto", "https://www.vantaa.fi/fi/palveluhakemisto/toimipiste/leikkipaikka-timanttikiteenpuisto"];
    SOURCES.va68645 = ["Vantaa: Kuusijärvi", "https://www.vantaa.fi/en/node/6950"];
    SOURCES.va56584 = ["Vantaa: Leikkipaikka Delfiiniaukio", "https://www.vantaa.fi/fi/palveluhakemisto/toimipiste/leikkipaikka-delfiiniaukio"];
    SOURCES.sm64122 = ["Espoo: Hiirisuon asukaspuisto", "https://www.espoo.fi/fi/kasvatus-ja-opetus/varhaiskasvatus/asukaspuistot/hiirisuon-asukaspuisto"];
    SOURCES.sm64123 = ["Espoo: Järvenperän asukaspuisto", "https://www.espoo.fi/fi/kasvatus-ja-opetus/varhaiskasvatus/asukaspuistot/jarvenperan-asukaspuisto"];
    SOURCES.sm20324 = ["Espoo: Karakallion asukaspuisto", "https://www.espoo.fi/fi/kasvatus-ja-opetus/varhaiskasvatus/asukaspuistot/karakallion-asukaspuisto"];
    SOURCES.sm20348 = ["Espoo: Kivenlahden asukaspuisto", "https://www.espoo.fi/fi/kasvatus-ja-opetus/varhaiskasvatus/asukaspuistot/kivenlahden-asukaspuisto"];
    SOURCES.sm20378 = ["Espoo: Kylätalo Palttinan asukaspuisto", "https://www.espoo.fi/fi/kasvatus-ja-opetus/varhaiskasvatus/asukaspuistot/kylatalo-palttinan-asukaspuisto"];
    SOURCES.sm20351 = ["Espoo: Latokasken asukaspuisto", "https://www.espoo.fi/fi/latokasken-asukaspuisto"];
    SOURCES.sm25 = ["Helsinki: Leikkipuisto Piika", "https://www.hel.fi/fi/kasvatus-ja-koulutus/leikkipuisto-piika"];
    SOURCES.sm80727 = ["Helsinki: Leikkipuisto Rusettipuisto", "https://www.hel.fi/fi/kasvatus-ja-koulutus/leikkipuisto-rusettipuisto"];
    SOURCES.sm141 = ["Helsinki: Leikkipuisto Sanna", "https://www.hel.fi/fi/kasvatus-ja-koulutus/leikkipuisto-sanna"];
    SOURCES.sm177 = ["Helsinki: Leikkipuisto Santahamina", "https://www.hel.fi/fi/kasvatus-ja-koulutus/leikkipuisto-santahamina"];
    SOURCES.sm285 = ["Helsinki: Leikkipuisto Traktori", "https://www.hel.fi/fi/kasvatus-ja-koulutus/leikkipuisto-traktori"];
    SOURCES.sm20325 = ["Espoo: Leppävaaran asukaspuisto", "https://www.espoo.fi/fi/kasvatus-ja-opetus/varhaiskasvatus/asukaspuistot/leppavaaran-asukaspuisto"];
    SOURCES.sm20236 = ["Espoo: Mankkaan asukaspuisto", "https://www.espoo.fi/fi/kasvatus-ja-opetus/varhaiskasvatus/asukaspuistot/mankkaan-asukaspuisto"];
    SOURCES.sm20268 = ["Espoo: Olarin asukaspuisto", "https://www.espoo.fi/fi/olarin-asukaspuisto"];
    SOURCES.sm20326 = ["Espoo: Perkkaan asukaspuisto", "https://www.espoo.fi/fi/kasvatus-ja-opetus/varhaiskasvatus/asukaspuistot/perkkaan-asukaspuisto"];
    SOURCES.sm20352 = ["Espoo: Pisan asukaspuisto", "https://www.espoo.fi/fi/kasvatus-ja-opetus/varhaiskasvatus/asukaspuistot/pisan-asukaspuisto"];
    SOURCES.sm20327 = ["Espoo: Viherkallion asukaspuisto", "https://www.espoo.fi/fi/kasvatus-ja-opetus/varhaiskasvatus/asukaspuistot/viherkallion-asukaspuisto"];
    SOURCES.myhelpulkka = ["MyHelsinki: Helsingin parhaat pulkkamäet", "https://www.myhelsinki.fi/fi/vieraile/helsingin-parhaat-pulkkamaet/"];
    SOURCES.pkoittaa = ["Palvelukartta: Oittaan pulkkamäki", "https://palvelukartta.hel.fi/fi/unit/79591"];
    SOURCES.pkleppavaara = ["Palvelukartta: Leppävaaran pulkkamäki", "https://palvelukartta.hel.fi/fi/unit/79627"];
    SOURCES.pkkuusijarvi = ["Vantaa: Kuusijärven pulkkamäki", "https://www.vantaa.fi/en/services/unit/kuusijarvi-sledging-slope"];
    SOURCES.pkkenraali = ["Palvelukartta: Kenraalinpuiston pulkkamäki", "https://palvelukartta.hel.fi/fi/unit/59978"];
    SOURCES.osm = ["OpenStreetMap", "https://www.openstreetmap.org/"];
    SOURCES.pk3visitespoopulkka = ["Visit Espoo: Pulkkamäet (Sledding hills)", "https://visitespoo.fi/en/visitor/see-do/activities/sledding-hills"];
    SOURCES.pk3westendportaat = ["Palvelukartta: Westendin kuntoportaat", "https://palvelukartta.hel.fi/fi/unit/57092"];
    SOURCES.pk3westend = ["Palvelukartta: Westendin uimaranta", "https://palvelukartta.hel.fi/fi/unit/52959"];
    SOURCES.tkuqwensel = ["Apteekkimuseo ja Qwenselin talo, etusivu", "https://qwensel.fi/"];
    SOURCES.tkuqwenselhinnat = ["Apteekkimuseo: aukioloajat ja hinnat", "https://qwensel.fi/aukioloajat-ja-hinnat/"];
    SOURCES.tkuqwensellapset = ["Apteekkimuseo: Lasten apteekki", "https://qwensel.fi/lasten-apteekki/"];
    SOURCES.tkuqwenselesteet = ["Apteekkimuseo: saapuminen ja esteettömyys", "https://qwensel.fi/saapuminen-ja-esteettomyys/"];
    SOURCES.tkubiomuseo = ["Biologinen museo, etusivu", "https://biologinenmuseo.fi/"];
    SOURCES.tkubiomuseohinnat = ["Biologinen museo: aukioloajat ja hinnat", "https://biologinenmuseo.fi/aukioloajat-ja-hinnat/"];
    SOURCES.tkubiomuseoesteet = ["Biologinen museo: saapuminen ja esteettömyys", "https://biologinenmuseo.fi/saapuminen-ja-esteettomyys/"];
    SOURCES.tkubiomuseodioraamat = ["Biologinen museo: Dioraamat", "https://biologinenmuseo.fi/nayttely/dioraamanayttely/"];
    SOURCES.tkuluostarinmaki = ["Luostarinmäen museokortteli, etusivu", "https://luostarinmaki.fi/"];
    SOURCES.tkuluostarinmakihinnat = ["Luostarinmäki: aukioloajat ja hinnat", "https://luostarinmaki.fi/aukioloajat-ja-hinnat/"];
    SOURCES.tkuluostarinmakifaq = ["Luostarinmäki: usein kysytyt kysymykset", "https://luostarinmaki.fi/usein-kysytyt-kysymykset/"];
    SOURCES.tkuluostarinmakiesteet = ["Luostarinmäki: saapuminen ja esteettömyys", "https://luostarinmaki.fi/saapuminen-ja-esteettomyys/"];
    SOURCES.tkufuni = ["Turun kaupunki: Rinnehissi Funikulaari", "https://www.turku.fi/liikenne-kadut-ja-kunnossapito/rinnehissi-funikulaari"];
    SOURCES.tkufori = ["Turun kaupunki: Föri", "https://www.turku.fi/fori"];
    SOURCES.tkujukupark = ["JukuPark, etusivu", "https://www.jukupark.fi/"];
    SOURCES.tkujukuliput = ["JukuPark Turku: liput ja hinnat", "https://www.jukupark.fi/turku/liput-ja-hinnat/"];
    SOURCES.tkujukuhuvitukset = ["JukuPark Turku: huvitukset ja usein kysyttyä", "https://www.jukupark.fi/turku/huvitukset/"];
    SOURCES.tkukupittaa = ["Turun kaupunki: Kupittaan maauimala", "https://www.turku.fi/kupittaan-maauimala"];
    SOURCES.tkukupittaaaltaat = ["Turun kaupunki: Kupittaan maauimalan altaat, tilat ja palvelut", "https://www.turku.fi/kupittaan-maauimala/kupittaan-maauimalan-altaat-tilat-ja-palvelut"];
    SOURCES.tkusamppalinna = ["Turun kaupunki: Samppalinnan maauimala", "https://www.turku.fi/samppalinnan-maauimala"];
    SOURCES.tkusamppalinnaaltaat = ["Turun kaupunki: Samppalinnan maauimalan altaat, tilat ja palvelut", "https://www.turku.fi/samppalinnan-maauimala/samppalinnan-maauimalan-altaat-tilat-ja-palvelut"];
    SOURCES.tkuliikuntahinnat = ["Turun kaupunki: liikuntapalveluiden hinnasto", "https://www.turku.fi/liikunta/liikuntapalveluiden-hinnasto"];
    SOURCES.tkumaauimalat2026 = ["Turun kaupunki: uutinen maauimalakaudesta 2026 (6.5.2026)", "https://www.turku.fi/en/news/turku-enjoys-longer-outdoor-swimming-pool-season"];
    SOURCES.tkuluolavuoripulkka = ["Turun kaupunki: Luolavuoren pulkkamäki", "https://www.turku.fi/toimipaikat/luolavuoren-pulkkamaki"];
    SOURCES.tkuluolavuorirata = ["Turun kaupunki: Luolavuori–Ispoinen kuntorata", "https://www.turku.fi/toimipaikat/luolavuori-ispoinen-kuntorata-0"];
    SOURCES.tkuluolavuoriportaat = ["Suomi.fi (Turun kaupunki): Luolavuoren kuntoportaat", "https://www.suomi.fi/services/servicepoint/luolavuori-workout-stairs-city-of-turku/912e4cb3-2e9b-4d95-82b2-5c49574bc14e"];
    SOURCES.tkumannerheimi = ["Suomi.fi (Turun kaupunki): Mannerheimin kenttä", "https://www.suomi.fi/services/servicepoint/mannerheim-field-city-of-turku/2ea333d3-7f05-4e67-bf0c-228865881965"];
    SOURCES.tkunaulatehdas = ["Turun kaupunki: Uittamon ulkoleikkikerho, Naulapolku", "https://www.turku.fi/toimipaikat/uittamon-ulkoleikkikerho-naulapolku"];
    SOURCES.treemil = ["Tampereen kaupunki: Emil Aaltosen puiston leikkipaikka", "https://www.tampere.fi/luonto-ja-ymparisto/leikkipaikat/emil-aaltosen-puiston-leikkipaikka"];
    SOURCES.treemiln = ["Tampereen kaupunki: Emil Aaltosen puiston uudistettu leikkipaikka on valmistunut (4.12.2026)", "https://www.tampere.fi/ajankohtaista/2026/12/04/emil-aaltosen-puiston-uudistettu-leikkipaikka-on-valmistunut"];
    SOURCES.treflow = ["Flowpark Tampere: aukioloajat ja hinnasto", "https://www.flowpark.fi/tampere/"];
    SOURCES.treflowukk = ["Flowpark: Usein kysyttyä", "https://www.flowpark.fi/usein-kysyttya/"];
    SOURCES.treflowpalv = ["Flowpark Tampere: puiston palvelut ja yhteystiedot", "https://www.flowpark.fi/tampere/puiston-kartta-ja-palvelut/"];
    SOURCES.trearb = ["Tampereen kaupunki: Hatanpään arboretum", "https://www.tampere.fi/luonto-ja-ymparisto/puistot/hatanpaan-arboretum"];
    SOURCES.treirti = ["Irti Maasta Tampere", "https://irtimaasta.fi/tampere/"];
    SOURCES.treirtih = ["Irti Maasta: hinnasto", "https://irtimaasta.fi/hinnasto/"];
    SOURCES.treiv = ["Tampereen kaupunki: Iso-Vilusen skeittipuisto", "https://www.tampere.fi/liikunta/liikuntapaikat/iso-vilusen-skeittipuisto"];
    SOURCES.treliik = ["Tampereen kaupunki: Liikennepuisto", "https://www.tampere.fi/luonto-ja-ymparisto/leikkipaikat/liikennepuisto"];
    SOURCES.trerulla = ["Tampereen kaupunki: Lastenkulttuurikeskus Rulla", "https://www.tampere.fi/rulla"];
    SOURCES.treluola = ["Luolaseikkailu Tampere", "https://luolaseikkailu.fi/"];
    SOURCES.treluolal = ["Luolaseikkailu: liput", "https://luolaseikkailu.fi/liput/"];
    SOURCES.trenayt = ["Tampereen kaupunki: Näyttämönpuisto", "https://www.tampere.fi/luonto-ja-ymparisto/puistot/nayttamonpuisto"];
    SOURCES.trepk = ["Tampereen kaupunki: Pikku Kakkosen leikkipuisto", "https://www.tampere.fi/luonto-ja-ymparisto/leikkipaikat/pikku-kakkosen-leikkipuisto"];
    SOURCES.trepoliisi = ["Poliisimuseo: aukioloajat", "https://poliisimuseo.fi/aukioloajat"];
    SOURCES.trepoliisipokela = ["Poliisimuseo: lastenosasto Pokela", "https://poliisimuseo.fi/lastenosasto-pokela"];
    SOURCES.treransu = ["Visit Tampere: Pirkkalan leikkipaikat ja puistot, Ransupuisto", "https://visittampere.fi/kayntikohde/pirkkalan-leikkipaikat-ja-puistot-ransupuisto/"];
    SOURCES.tretiit = ["Tampereen kaupunki: Tiitiäisen satupuisto", "https://www.tampere.fi/luonto-ja-ymparisto/leikkipaikat/tiitiaisen-satupuisto"];
    SOURCES.trewerstas = ["Visit Tampere: Työväenmuseo Werstas", "https://visittampere.fi/kayntikohde/tyovaenmuseo-werstas/"];
    SOURCES.trevakoilu = ["Vakoilumuseo: aukioloajat ja liput", "https://www.vakoilumuseo.fi/aukioloajat-tampere-finlayson-nahtavyys-avoinna/"];
    SOURCES.kirkuimahalli = ["Kirkkonummen kunta: uimahalli", "https://kirkkonummi.fi/uimahalli/"];
    SOURCES.kirkkirjasto = ["Kirkkonummen kirjasto: verkkokirjasto", "https://www.kirkkonummi.verkkokirjasto.fi/"];
    SOURCES.kirkmeiko = ["Kirkkonummen kunta: Meikon luonnonsuojelualueet", "https://kirkkonummi.fi/meikon-luonnonsuojelualueet"];
    SOURCES.kirkulkoilu = ["Kirkkonummen kunta: ulkoilualueet", "https://kirkkonummi.fi/liikunta/ulkoilu-ja-virkistys/ulkoilualueet/"];
    SOURCES.porkkala = ["Luontoon.fi: Porkkalanniemen virkistys- ja luonnonsuojelualue", "https://www.luontoon.fi/fi/kohteet/porkkalanniemen-virkistys-ja-luonnonsuojelualue-kirkkonummi-510650"];
    SOURCES.kirkpahkina = ["Kirkkonummen kunta: Pähkinäpolku", "https://kirkkonummi.fi/pahkinapolku"];
    SOURCES.kantvik = ["Perhekohteet.com: Kantvikin leikki- ja urheilupuisto", "https://perhekohteet.com/kohde/13947"];
    SOURCES.muurahaispolut = ["Muurahaisten poluilla: Lapsiperheen helpot retkikohteet Kirkkonummella", "https://www.muurahaistenpoluilla.fi/lapsiperheen-helpot-retkikohteet-kirkkonummella/"];
    SOURCES.kirkveikkolakirjasto = ["Kirkkonummen kunta: Veikkolan kirjasto", "https://kirkkonummi.fi/kirjasto/veikkolan-kirjasto/"];
    SOURCES.kirkfyyriap = ["Kirkkonummen kunta: Asukaspuisto Fyyri", "https://kirkkonummi.fi/asukaspuistot_1/asukaspuisto-fyyri/"];
    SOURCES.retkivaransby = ["Retkipaikka: Esteetön Väransby, Kirkkonummi", "https://retkipaikka.fi/esteeton-varansby-kirkkonummi/"];
    SOURCES.kirkasukaspuistot = ["Kirkkonummen kunta: asukaspuistot", "https://www.kirkkonummi.fi/asukaspuistot_1"];
    SOURCES.kirkuimarannat = ["Kirkkonummen kunta: uimarannat", "https://kirkkonummi.fi/liikunta/ulkoilu-ja-virkistys/uimarannat-1/"];
    SOURCES.vhistoria = ["Vantaa: Vantaan historian museo", "https://www.vantaa.fi/fi/palveluhakemisto/toimipiste/vantaan-historian-museo"];
    SOURCES.vhistoriauutinen = ["Vantaan kaupunginmuseo: nimenmuutos", "https://kaupunginmuseo.vantaa.fi/fi/ajankohtaista/uutinen/vantaan-kaupunginmuseo-tikkurilassa-nyt-vantaan-historian-museo"];
    SOURCES.artsi = ["Artsi: aukiolo ja saapuminen", "https://www.artsimuseo.com/aukiolo-ja-saapuminen"];
    SOURCES.artsitapahtumat = ["Artsi: tapahtumat", "https://www.artsimuseo.com/tapahtumat"];
    SOURCES.fazer = ["Fazer Experience", "https://www.visitfazer.com/"];
    SOURCES.visitvantaafazer = ["Visit Vantaa: Fazer Experience", "https://visit.vantaa.fi/en/node/12888"];
    SOURCES.ilmailumuseo = ["Suomen Ilmailumuseo: info", "https://ilmailumuseo.fi/info/"];
    SOURCES.ilmailumuseohinnat = ["Suomen Ilmailumuseo: hinnasto", "https://ilmailumuseo.fi/hinnasto/"];
    SOURCES.funpark = ["Funpark by Flamingo Spa", "https://www.flamingospa.fi/funpark/"];
    SOURCES.funparkhinnat = ["Flamingo Spa: liput ja hinnat", "https://www.flamingospa.fi/info/liput-ja-hinnat/"];
    SOURCES.superparkvantaa = ["SuperPark Vantaa", "https://superpark.fi/park/vantaa/"];
    SOURCES.superparkvantaafaq = ["SuperPark Vantaa: usein kysyttyä", "https://superpark.fi/faq-superpark-vantaa/"];
    SOURCES.superparkvantaaauki = ["SuperPark Vantaa: aukioloajat ja poikkeukset", "https://superpark.fi/superpark-vantaa-aukioloajat/"];
    SOURCES.vleikkipaikat = ["Vantaa: leikkipaikat", "https://www.vantaa.fi/fi/palveluhakemisto/palvelu/leikkipaikat"];
    SOURCES.vleikkiavik = ["Vantaa: Leikkipaikka Åvik/Tikkurilanranta", "https://www.vantaa.fi/fi/palveluhakemisto/toimipiste/leikkipaikka-aviktikkurilanranta"];
    SOURCES.vleikkiille = ["Vantaa: Leikkipaikka Illenpuisto", "https://www.vantaa.fi/fi/palveluhakemisto/toimipiste/leikkipaikka-illenpuisto"];
    SOURCES.vleikkikvartsi = ["Vantaa: Leikkipaikka Kvartsijuonenpuisto", "https://www.vantaa.fi/fi/palveluhakemisto/toimipiste/leikkipaikka-kvartsijuonenpuisto"];
    SOURCES.vleikkisipuli = ["Vantaa: Leikkipaikka Sipulipuisto", "https://www.vantaa.fi/fi/palveluhakemisto/toimipiste/leikkipaikka-sipulipuisto"];
    SOURCES.vleikkikenraali = ["Vantaa: Leikkipaikka Kenraalinpuisto", "https://www.vantaa.fi/fi/palveluhakemisto/toimipiste/leikkipaikka-kenraalinpuisto"];
    SOURCES.vkenraalipulkka = ["Vantaa: Kenraalinpuiston pulkkamäki", "https://www.vantaa.fi/fi/palveluhakemisto/toimipiste/kenraalinpuiston-lahiliikuntapaikan-pulkkamaki"];
    SOURCES.helmalmikatu = ["Helsinki: Malminkentän katuliikuntapaikka on valmistunut (14.7.2025)", "https://www.hel.fi/fi/uutiset/malminkentan-katuliikuntapaikka-on-valmistunut-tarjolla-monipuolista-liikunnallista-tekemista"];
    SOURCES.pkpump54450 = ["Palvelukartta: Roihuvuoren liikuntapuisto / Pumptrack", "https://palvelukartta.hel.fi/fi/unit/54450"];
    SOURCES.pkpump78583 = ["Palvelukartta: Malmin kenttä / Väliaikainen Pumptrack", "https://palvelukartta.hel.fi/fi/unit/78583"];
    SOURCES.pkpump78809 = ["Palvelukartta: Leppävaaran urheilupuiston pump track rata", "https://palvelukartta.hel.fi/fi/unit/78809"];
    SOURCES.pkpump46188 = ["Palvelukartta: Espoonlahden urheilupuiston pumptrack-rata", "https://palvelukartta.hel.fi/fi/unit/46188"];
    SOURCES.pkpump63079 = ["Palvelukartta: Puolarmaarin ulkoilukeskuksen pumptrack", "https://palvelukartta.hel.fi/fi/unit/63079"];
    SOURCES.pkpump68849 = ["Palvelukartta: Kannelmäen liikuntapuisto / Skeittipaikka (pumptrack)", "https://palvelukartta.hel.fi/fi/unit/68849"];
    SOURCES.pkkannelmaki = ["Palvelukartta: Kannelmäen liikuntapuisto (aukioloajat)", "https://palvelukartta.hel.fi/fi/unit/79912"];
    SOURCES.bmxhelsinki = ["Bmx Helsinki: ryhmät ja lajikokeilu", "https://bmxhelsinki.net/"];
    SOURCES.pkpump57289 = ["Palvelukartta: Matinkylän urheilupuiston BMX-rata", "https://palvelukartta.hel.fi/fi/unit/57289"];
    SOURCES.pkdisc68830 = ["Palvelukartta: Talin puttirata / Mini-Tali", "https://palvelukartta.hel.fi/fi/unit/68830"];
    SOURCES.pkdisc41022 = ["Palvelukartta: Munkkiniemen frisbeegolfrata", "https://palvelukartta.hel.fi/fi/unit/41022"];
    SOURCES.pkdisc68854 = ["Palvelukartta: Vuosaaren liikuntapuisto / Frisbeegolfrata", "https://palvelukartta.hel.fi/fi/unit/68854"];
    SOURCES.pkdisc81039 = ["Palvelukartta: Oittaan frisbeegolfrata RANTAPUISTO", "https://palvelukartta.hel.fi/fi/unit/81039"];
    SOURCES.pkdisc45367 = ["Palvelukartta: Frisbeegolfrata Malminiitynpuisto", "https://palvelukartta.hel.fi/fi/unit/45367"];
    SOURCES.fgrtali = ["Frisbeegolfradat: Talin puttirata", "https://frisbeegolfradat.fi/rata/talin-puttirata"];
    SOURCES.fgrmunkki = ["Frisbeegolfradat: Munkkiniemi", "https://frisbeegolfradat.fi/rata/munkkiniemi"];
    SOURCES.fgrvuosaari = ["Frisbeegolfradat: Vuosaaren frisbeegolfrata", "https://frisbeegolfradat.fi/rata/vuosaaren-frisbeegolfrata"];
    SOURCES.fgroittaa = ["Frisbeegolfradat: Oittaa Rantapuisto", "https://frisbeegolfradat.fi/rata/oittaa-frisbeegolf-rantapuisto"];
    SOURCES.fgrpuolari = ["Frisbeegolfradat: Puolarin Parantola", "https://frisbeegolfradat.fi/rata/puolarin-parantola"];
    SOURCES.fgrmalminiitty = ["Frisbeegolfradat: Malminiityn frisbeegolfrata", "https://frisbeegolfradat.fi/rata/malminiityn-frisbeegolfrata"];
    SOURCES.fgrkartanonkoski = ["Frisbeegolfradat: Kartanonkoski MultiGolfPark", "https://frisbeegolfradat.fi/rata/kartanonkoski-multigolfpark"];
    SOURCES.fgrsavela = ["Frisbeegolfradat: Sävelänpuisto", "https://frisbeegolfradat.fi/rata/savelanpuisto"];
    SOURCES.fgrluokat = ["Frisbeegolfradat: ratojen luokitukset", "https://frisbeegolfradat.fi/luokitukset"];
    SOURCES.vkartanonkoski = ["Vantaa: Kartanonkosken liikuntapuisto", "https://www.vantaa.fi/fi/palveluhakemisto/palvelu/kartanonkosken-liikuntapuisto"];
    SOURCES.vluistelukentat = ["Vantaa: luistelukentät", "https://www.vantaa.fi/fi/palveluhakemisto/palvelu/luistelukentat"];
    SOURCES.jumbokirjasto = ["Helmet: Jumbon kirjasto", "https://www.helmet.fi/jumbonkirjasto"];
    SOURCES.tikkurilakirjasto = ["Helmet: Tikkurilan kirjasto", "https://www.helmet.fi/tikkurilankirjasto"];
    SOURCES.vkesalampaat = ["Vantaa: kesälampaat", "https://www.vantaa.fi/fi/asuminen-ja-ymparisto/elaimet/kesalampaat"];
    SOURCES.vtammisto = ["Vantaa: Tammiston luonnonsuojelualue", "https://www.vantaa.fi/fi/palveluhakemisto/toimipiste/tammiston-luonnonsuojelualue"];
    SOURCES.ombrarts = ["Taide rakentamisessa: Ombra", "https://taiderakentamisessa.fi/ombra/"];
    SOURCES.ombra = ["Artsin kokoelmat: Ombra", "https://artsi.finna.fi/Record/artsi.4f4ecd3c-d535-487c-8edb-d67d1a3dd191"];
    SOURCES.ombrabetoni = ["Betoni 2/2020: Keimolan valvontatorni", "https://betoni.com/wp-content/uploads/2020/05/BET2002_56-63.pdf"];
    SOURCES.pajutalli = ["Koiramäen Pajutalli", "https://koiramaenpajutalli.fi/"];
    SOURCES.pajutallivisit = ["Visit Tuusulanjärvi: Koiramäen Pajutalli", "https://www.visittuusulanjarvi.fi/en/eat-and-drink/koiramaen-pajutalli/"];
    SOURCES.leosoutlet = ["Leo's Helsinki Outlet", "https://www.leosleikkimaa.fi/sisaleikkipuistot/helsinki/outlet"];
    SOURCES.leosfaq = ["Leo's: usein kysyttyä", "https://www.leosleikkimaa.fi/tietoa-leos-leikkimaasta/asiakaspalvelu/faq"];
    SOURCES.niskala = ["Vihreät sylit: Niskalan arboretum", "https://vihreatsylit.fi/niskala-arboretum/"];
    SOURCES.haltialaluonto = ["Helsinki: Haltialan luontoalue", "https://www.hel.fi/fi/kulttuuri-ja-vapaa-aika/ulkoilu-puistot-ja-luontokohteet/ulkoilualueet/haltialan-luontoalue"];
    SOURCES.ruutinkoski = ["Vantaa: Ruutinkosken luonnonsuojelualue", "https://www.vantaa.fi/fi/palveluhakemisto/toimipiste/ruutinkosken-luonnonsuojelualue"];
    SOURCES.esangry = ["Espoo: Landbackan puisto (Suurpelto), Angry Birds -puisto", "https://www.espoo.fi/fi/toimipisteet/landbackan-puisto-suurpelto-angry-birds-puisto"];
    SOURCES.esniittypuisto = ["Espoo: Niittypuiston leikkipaikka", "https://www.espoo.fi/fi/toimipisteet/niittypuiston-leikkipaikka"];
    SOURCES.esnoropuisto = ["Espoo: Noropuiston leikkipaikka", "https://www.espoo.fi/fi/toimipisteet/noropuiston-leikkipaikka"];
    SOURCES.marketanpuisto = ["Marketanpuisto", "https://www.marketanpuisto.fi/"];
    SOURCES.esmarketta = ["Espoo: Marketanpuisto", "https://www.espoo.fi/fi/toimipisteet/marketanpuisto"];
    SOURCES.esmatinkylaap = ["Espoo: Matinkylän asukaspuisto", "https://www.espoo.fi/fi/toimipisteet/matinkylan-asukaspuisto"];
    SOURCES.essoukkaap = ["Espoo: Soukan asukaspuisto", "https://www.espoo.fi/fi/kasvatus-ja-opetus/varhaiskasvatus/asukaspuistot/soukan-asukaspuisto"];
    SOURCES.essuvelaap = ["Espoo: Suvelan asukaspuisto", "https://www.espoo.fi/fi/kasvatus-ja-opetus/varhaiskasvatus/asukaspuistot/suvelan-asukaspuisto"];
    SOURCES.leikkikyla = ["LeikkiKylä: aukiolo ja hinnat", "https://www.leikkikyla.fi/info"];
    SOURCES.gallenkallela = ["Gallen-Kallelan Museo: museovierailu", "https://gallen-kallela.fi/museovierailu/"];
    SOURCES.gallenkallelapalvelut = ["Gallen-Kallelan Museo: palvelut", "https://gallen-kallela.fi/palvelut/"];
    SOURCES.matinniittyminigolf = ["Matinniityn minigolf", "https://www.matinniitynminigolf.fi/"];
    SOURCES.eshanikka = ["Espoo: Hanikan luontopolku", "https://www.espoo.fi/fi/toimipisteet/hanikan-luontopolku"];
    SOURCES.estremanskarr = ["Espoo: Tremanskärrin luontopolku", "https://www.espoo.fi/fi/toimipisteet/tremanskarrin-luontopolku"];
    SOURCES.luukki = ["Helsinki: Luukin ulkoilualue", "https://www.hel.fi/fi/kulttuuri-ja-vapaa-aika/ulkoilu-puistot-ja-luontokohteet/ulkoilualueet/luukin-ulkoilualue"];
    SOURCES.pentala = ["Espoo: Saaristomuseo Pentala", "https://www.espoo.fi/fi/saaristomuseo-pentala"];
    SOURCES.espoosaaristo = ["Espoo: saaristoliikenne", "https://www.espoo.fi/fi/liikunta-ja-luonto/saaristo/saaristoliikenne"];
    SOURCES.paradox = ["Paradox Museum Helsinki: aukioloajat ja liput", "https://paradoxmuseum.fi/"];
    SOURCES.ursa = ["Ursa: Kaivopuiston tähtitorni", "https://www.ursa.fi/palvelut/tahtitornit/kaivopuiston-tahtitorni.html"];
    SOURCES.tampereenursa = ["Tampereen Ursa", "https://www.tampereenursa.fi/"];
    SOURCES.turunursa = ["Turun Ursa", "https://turunursa.fi/"];
    SOURCES.superpark = ["SuperPark Turku", "https://www.superpark.fi/en/turku"];
    SOURCES.turunlinna = ["Turun linna: aukioloajat ja hinnat", "https://turunlinna.fi/en/opening-times-and-prices/"];
    SOURCES.impivaara = ["Turku: Impivaaran uimahalli", "https://www.turku.fi/en/places/impivaara-swimming-centre"];
    SOURCES.tapiolaasukaspuisto = ["Espoo: Tapiolan asukaspuisto", "https://www.espoo.fi/en/units/20235"];
    SOURCES.leos = ["Leo's Espoo Laajalahti", "https://www.visitfinland.com/en/product/cc6cc4ac-391f-45a7-bd61-57850889ac70/leos-espoo-laajalahti/"];
    SOURCES.tapiolakirjasto = ["Espoo: Tapiolan kirjasto", "https://www.espoo.fi/en/units/15311"];
    SOURCES.sellokirjasto = ["Kirjastot.fi: Sellon kirjaston palvelut", "https://api.kirjastot.fi/v4/library/84925?with=services&lang=fi"];
    SOURCES.emma = ["EMMA: tapahtumat", "https://emmamuseum.fi/en/"];
    SOURCES.glims = ["Espoon kaupunki: Talomuseo Glims", "https://www.espoo.fi/fi/talomuseo-glims"];
    SOURCES.glimsliput = ["Espoon kaupunginmuseo: pääsyliput", "https://www.espoo.fi/fi/paasyliput"];
    SOURCES.glimsjoulu = ["Espoon tapahtumat: Joulutunnelmaa Glimsissä 12.12.2026", "https://www.espoo.fi/fi/tapahtumat/espooevents:agqwpjaqym"];
    SOURCES.vtapahtumat = ["Vantaan tapahtumakalenteri", "https://tapahtumat.vantaa.fi"];
    SOURCES.vpessi = ["Vantaa: Lastenkulttuurikeskus Pessi", "https://www.vantaa.fi/vapaa-aika/kulttuuri/lapset_ja_nuoret/lastenkulttuurikeskus_pessi"];
    SOURCES.vtoteemi = ["Vantaa: Lastenkulttuurikeskus Toteemi", "https://www.vantaa.fi/vapaa-aika/kulttuuri/lapset_ja_nuoret/lastenkulttuurikeskus_toteemi"];
    SOURCES.vpyykkitupa = ["Vantaa: Lastenkulttuurikeskus Pyykkitupa", "https://www.vantaa.fi/fi/palveluhakemisto/toimipiste/lastenkulttuurikeskus-pyykkitupa"];
    SOURCES.vlumo = ["Vantaa: Monitoimikeskus Lumo", "https://www.vantaa.fi/fi/palveluhakemisto/toimipiste/monitoimikeskus-lumo"];
    SOURCES.vlumokirjasto = ["Helmet: Lumon kirjasto", "https://www.helmet.fi/lumonkirjasto"];
    SOURCES.vmosaiikki = ["Vantaa: Kaupunkikulttuurikeskus Mosaiikki", "https://www.vantaa.fi/fi/kaupunkikulttuurikeskus-mosaiikki"];
    SOURCES.vmosaiikkikirjasto = ["Vantaa: Mosaiikin kirjasto", "https://www.vantaa.fi/fi/palveluhakemisto/toimipiste/mosaiikin-kirjasto"];
    SOURCES.weegee = ["Näyttelykeskus WeeGee: liput ja aukiolo", "https://www.espoo.fi/en/exhibition-centre-weegees-tickets-and-opening-hours"];
    SOURCES.haukilahtiranta = ["Espoo: Haukilahden uimaranta", "https://www.espoo.fi/en/units/39568"];
    SOURCES.matinkylauinti = ["Espoo: Matinkylän uimahalli", "https://www.espoo.fi/en/units/68426"];
    SOURCES.neidonkeidas = ["Neidonkeidas (Lohja)", "https://www.neidonkeidas.fi/"];
    SOURCES.muumimuseo = ["Muumimuseo: liput ja aukioloajat", "https://www.muumimuseo.fi/en/visit-us/tickets-and-opening-hours"];
    SOURCES.vapriikki = ["Vapriikki: aukioloajat ja pääsymaksut", "https://www.vapriikki.fi/en/visit-us/opening-hours-and-admission-fees"];
    SOURCES.urheiluhallit = ["Urheiluhallit: uinnin hinnasto", "https://www.urheiluhallit.fi/hinnasto/uinti/"];
    SOURCES.vantaauinti = ["Vantaan uimahallien hinnasto", "https://www.vantaa.fi/fi/hinnasto-uimahallit-ja-uimahallien-kuntosalit"];
    SOURCES.kauniainenuinti = ["Kauniaisten uimahalli", "https://www.kauniainen.fi/kulttuuri-ja-vapaa-aika/liikunta/uimahalli/"];
    SOURCES.tamuimahallit = ["Tampereen uimahallit: aukiolot ja altaat", "https://www.tampere.fi/liikunta/liikuntapaikat/uimahallit-ja-maauimala"];
    SOURCES.lipas = ["Lipas: liikuntapaikkojen tiedot", "https://www.lipas.fi/"];
    SOURCES.tamuinti = ["Tampere: uimahallien pääsymaksut", "https://www.tampere.fi/en/liikunta/liikuntapaikat/uimahallit-ja-maauimala/entrance-fees-swimming-pools-and-outdoor-swimming-pool"];
    SOURCES.holidayclubtre = ["Holiday Club Tampereen Kehräämö: kylpylä", "https://holidayclubresorts.com/en/hotels-resorts/tampereen-kehraamo/Spa-and-Treatments"];
    SOURCES.leostampere = ["Leo's Tampere", "https://www.leos.fi/en/our-playcenters/tampere"];
    SOURCES.doghill = ["Särkänniemi: Doghill", "https://sarkanniemi.fi/en/doghill"];
    SOURCES.sarkplanetaario = ["Särkänniemi: planetaario", "https://sarkanniemi.fi/en/nasinneula/planetarium"];
    SOURCES.joulutori = ["Tampereen joulutori", "https://joulutori.tampere.fi/en/info/"];
    SOURCES.leostripla = ["Leo's Helsinki Tripla", "https://www.leos.fi/en/our-playcenters/helsinki/tripla"];
    SOURCES.pomppulinna = ["Pomppulinnapark", "https://pomppulinnapark.fi/en/"];
    SOURCES.paloheina = ["Helsinki: Paloheinän ulkoilualue", "https://hel.fi/en/culture-and-leisure/outdoor-activities-parks-and-nature-destinations/outdoor-recreation-areas/paloheina-outdoor-recreation-area"];
    SOURCES.fallkulla = ["Nuorten Helsinki: Fallkullan kotieläintila", "https://nuorten.hel.fi/en/youth-centers/fallkulla"];
    SOURCES.korkeasaari = ["Korkeasaari: liput ja hinnasto", "https://korkeasaari.fi/vieraile/aukioloajat-ja-liput/hinnasto/"];
    SOURCES.luomus = ["Luomus: Luonnontieteellinen museo", "https://www.helsinki.fi/fi/luomus/yleisokohteet/luonnontieteellinen-museo"];
    SOURCES.kaupunginmuseo = ["Helsingin kaupunginmuseo: aukioloajat", "https://www.helsinginkaupunginmuseo.fi/aukioloajat/"];

    /* ---------- Latujen ja jäiden kunto (ulkoliikunta.fi) ---------- */
    // Tapahtumat päivittyvät itsestään kaupunkien avoimesta Linked Events -rajapinnasta (lapsi- ja perheavainsanat, ks. kw).
    // Helsingin rajapinnassa ovat myös Vantaan ja Helmet-kirjastojen tapahtumat, Espoon omassa Espoon kaupungin tapahtumat.
    // Tampereelle ja Turulle ei löytynyt avointa tuotantorajapintaa: niissä tapahtumaosio ohjaa kaupungin omalle tapahtumasivulle.
    // kw = rajapintakohtainen avainsanarajaus. Helsinki: lapset TAI lapsiperheet TAI vauvat TAI vauvaperheet TAI leikki-ikäiset
    // (keyword_OR_set1). Vauva-avainsanat lisättiin 10.12.2026: leikkipuistojen vauva-aamut ja kirjastojen lorutuokiot on usein
    // merkitty vain "vauvat"-avainsanalla.
    // Espoon rajapinta ei tue keyword_OR_set1-parametria (se ohitetaan hiljaa), mutta keyword=a,b,c on siellä TAI-haku:
    // espoo:a1 = lapsiperheet (kohderyhmä), yso:p13050 = lapsiperheet, yso:p4354 = lapset.
    const EVENT_APIS = [
      { base: "https://api.hel.fi/linkedevents/v1", kw: "keyword_OR_set1=yso:p4354,yso:p13050,yso:p15937,yso:p20513,yso:p6915", page: id => `https://tapahtumat.hel.fi/fi/events/${id}` },
      { base: "https://api.espoo.fi/events/v1", kw: "keyword=espoo:a1,yso:p13050,yso:p4354,yso:p15937,yso:p20513,yso:p6915", page: () => "https://www.espoo.fi/fi/tapahtumat" }
    ];
    // Paikkakohtaiset haut (location = toimipisterekisterin tprek-tunnus, publisher = julkaisijat pilkulla erotettuna).
    // Ne hakevat paikan kaikki tapahtumat, myös ilman lapset-avainsanaa, joten mukaan otetaan vain perheille sopivat (familyEvent).
    const EVENT_PLACES = [
      { api: EVENT_APIS[0], location: "tprek:8740", publisher: "ahjo:u48040010,ahjo:u480400" }, // Malmitalo
      { api: EVENT_APIS[0], location: "tprek:7254", publisher: "ahjo:u48040010,ahjo:u480400" }, // Annantalo
      { api: EVENT_APIS[0], location: "tprek:9302", publisher: "ytj:1789232-4" } // Helsingin Kaupunginteatteri: lastennäytelmillä ei ole avainsanoja, joten ne löytyvät vain nimestä (familyEvent)
    ];
    // Vantaan tapahtumakalenteri (tapahtumat.vantaa.fi): lasten ja perheiden tapahtumat seuraaville 90 päivälle tilannekuvana.
    // Kalenteri ei ole Linked Eventsissä, joten tools/event-watch.py (Tapahtumavahti-ajo maanantaisin) hakee ne kalenterin omasta
    // hausta ja päivittää tämän lohkon pull requestilla. Viikoittainen jatkuva toiminta (perhekahvilat, kerhot), vanhemmille
    // suunnatut infot, lounaat, leirit ja kurssit jätetään pois; säännöt skriptin alussa. Toistuvista näytetään seuraava kerta.
    // [kalenterin id, nimi, alkaa, päättyy klo, paikka, lat, lon, hinta (€, "0" = maksuton), ajankohtia, viimeinen päivä, kuvaus (kalenterin oma lyhyt kuvaus)]
    const VANTAA_SNAPSHOT = "10.12.2026";
    const VANTAA_EVENTS = [
      ["6b02b270200dfc4d42e0e898", "Håkansbölen tonttuaitta", "2026-12-10T09:30", "12:00", "Håkansbölen kartano", 60.27479, 25.11419, "0", 6, "2026-12-16", "Håkansbölen kartanon tontut touhuavat jälleen tonttuaitassa."],
      ["6ab44c59de8da67695ca1d39", "Vauvateatteriesitys Pumpuli / Tikkurila klo 10.00, Kulttuurilapset", "2026-12-10T10:00", "10:30", "Lastenkulttuurikeskus Pessi", 60.29047, 25.04446, "0", 1, "2026-12-10", "Ajankohta: Torstai 10.12.2026 klo 10.00 (Tapahtuma järjestetään myös seuraavina ajankohtina: (to 10.12.2026 klo 11.30, varaa liput täältä.) (to 1"],
      ["6ab44c5bde8da67695ca1dbc", "Vauvateatteriesitys Pumpuli / Tikkurila klo 11.30, Kulttuurilapset", "2026-12-10T11:30", "12:00", "Lastenkulttuurikeskus Pessi", 60.29047, 25.04446, "0", 1, "2026-12-10", "Ajankohta: Torstai 10.12.2026 klo 11.30 (Tapahtuma järjestetään myös seuraavina ajankohtina: (to 10.12.2026 klo 10.00, varaa liput täältä.) (to 1"],
      ["6ab44c5dde8da67695ca1e36", "Vauvateatteriesitys Pumpuli / Tikkurila klo 13.00, Kulttuurilapset", "2026-12-10T13:00", "13:30", "Lastenkulttuurikeskus Pessi", 60.29047, 25.04446, "0", 1, "2026-12-10", "Ajankohta: Torstai 10.12.2026 klo 13.00 (Tapahtuma järjestetään myös seuraavina ajankohtina: (to 10.12.2026 klo 10.00, varaa liput täältä.) (to 1"],
      ["6ab44c53de8da67695ca13c2", "Tööt tööt! – Menevät runoleikit / Kivistö klo 17.30, Kulttuurilapset", "2026-12-10T17:30", "18:00", "Mosaiikin kirjasto", 60.31295, 24.84609, "0", 1, "2026-12-10", "Ajankohta: Torstai 10.12.2026 klo 17.30 Mosaiikin kirjasto / Mosaiikkisali. (Tapahtuma järjestetään myös Jumbon, Tikkurilan, Myyrmäen ja Lumon"],
      ["6ab44c4ade8da67695ca0e25", "Tööt tööt! – Menevät runoleikit / Jumbo klo 17.30, Kulttuurilapset", "2026-12-11T17:30", "18:00", "Jumbon kirjasto", 60.29015, 24.97103, "0", 1, "2026-12-11", "Ajankohta: Perjantai 11.12.2026 klo 17.30 Jumbon kirjasto / tapahtumatila. (Tapahtuma järjestetään myös Tikkurilan, Myyrmäen, Lumon ja Mosaiiki"],
      ["6b0eae9f43e2174f5d46e5e1", "Ilmainen ulkojääluistelu- ja kiekkokoulu Vantaan tekojäillä!", "2026-12-12T10:00", "11:00", "Martinlaakson liikuntapuiston tekojääkenttä", 60.28336, 24.84907, "0", 6, "2026-12-19", "Maksuton luistelu- ja ulkojääkiekkokoulu tarjoavat lapsille hauskan ja matalan kynnyksen mahdollisuuden tutustua jäähän, luisteluun ja jääkiekkoon."],
      ["6a79d14be9621f271b6e321f", "Joulukuun lasten lauantait", "2026-12-12T10:00", "13:00", "Lastenkulttuurikeskus Pyykkitupa", 60.2754, 25.11336, "0", 2, "2026-12-19", "Joulukuun lasten lauantait"],
      ["6b03e32d200dfc4d42e34744", "MLL Tikkurilan perhekahvila la 12.12.", "2026-12-12T10:00", "12:00", "Avoin kohtaamispaikka Ukko-Pekka", 60.3006, 25.03443, "0", 1, "2026-12-12", "Tervetuloa MLL perhekahvilaan viettämään pikkulapsien kanssa mukava aamupäivä avoin päiväkoti Ukko-Pekan tiloissa!"],
      ["6aec6575e180f84a7c4a598c", "Mosaiikin Joulu - koko perheen tapahtuma!", "2026-12-12T10:00", "14:00", "Kaupunkikulttuurikeskus Mosaiikki", 60.31291, 24.84617, "0", 1, "2026-12-12", "Teatteria Työpajoja Yhdessäoloa"],
      ["6a856f265269594af2b29911", "Mosaiikin Joulu esittää: MATKALAUKKUSATUJA: Joulutarinoita", "2026-12-12T10:00", "10:30", "Kaupunkikulttuurikeskus Mosaiikki", 60.31291, 24.84617, "0", 1, "2026-12-12", "Lasten teatteri"],
      ["673329a8b0dab66691134a66", "Fazerilan joulu 12.12.", "2026-12-12T11:00", "16:00", "Fazer Experience Vierailukeskus", 60.25682, 25.10593, "12", 1, "2026-12-12", "Jännittävää joulun tunnelmaa, iloisia hetkiä ja unohtumattomia muistoja!"],
      ["6ac6328bf2e7ba04a3a00815", "Soivat joulumarkkinat", "2026-12-12T12:00", "15:00", "Kulttuurikeskus Orvokki", 60.29918, 25.03865, "0", 1, "2026-12-12", "Koko perheen tapahtumassa on musiikkiesityksiä, yhteisjoululaulua, soitinesittelyjä, myyjäiset ja kahvila. Pihalla voi nauttia liha- tai kasvismakkarasta ja kuumasta glögistä."],
      ["6a2272c4d8fdca645618ee72", "Hämärinkäinen", "2026-12-12T17:00", "18:00", "Tanssiteatteri Raatikko", 60.28878, 25.03716, "16.5", 2, "2026-12-19", "Tunnelmallinen joulumusikaali"],
      ["6a61ac741725120e0dbfc6f0", "Perhesunnuntai Flamingossa", "2026-12-13T09:00", "11:00", "Flamingo", 60.28984, 24.96739, "0", 1, "2026-12-13", "Iki-ihanat perhesunnuntait saavat jatkoa syyskaudella! Perheille pääsy Spa-osastolle perhesunnuntaisin klo 9–11.00: 6.9., 4.10., 1.11. & 13.12.2026."],
      ["6ab44ccbde8da67695ca4250", "Peikkojen aikamatka klo 10.15, Kulttuurilapset", "2026-12-13T10:15", "10:45", "Vantaan kaupunginmuseo", 60.29094, 25.04316, "0", 1, "2026-12-13", "Ajankohta: Sunnuntaina 13.12.2026 klo 10.15 Tapahtuman kuvaus Työpaja Ystävälliset peikkohahmot kulkevat läpi Vantaan pitkän histor"],
      ["6b000bb10d9e144d5584f543", "Vandas Luciaturné - Vantaan Luciakiertue", "2026-12-13T11:00", "18:00", "Talkootie 4", 60.30325, 25.04459, "0", 1, "2026-12-13", "Luciapäivän kiertuepaikat"],
      ["69a55d68131ef22a8a4c07cb", "Kulttuurikoto – luovan toiminnan perhekahvila", "2026-12-14T10:00", "13:00", "Lastenkulttuurikeskus Pessi", 60.2905, 25.04446, "0", 1, "2026-12-14", "Kulttuurikoto on Lastenkulttuurikeskuksissa järjestettävä avoin luovan toiminnan perhekahvila Suomeen muuttaneille lapsiperheille."],
      ["6ab44c8ade8da67695ca2dc4", "Tanssi mun pikkuinen! klo 17.00 (2–3 -vuotiaat), Kulttuurilapset", "2026-12-14T17:00", "18:00", "Vantaan Tanssiopisto", 60.25855, 24.85168, "0", 1, "2026-12-14", "Ajankohta: Maanantai 14.12.2026 klo 17.00 (2–3 -vuotiaat) (Tapahtuma järjestetään myös seuraavina ajankohtina: Tiistai 15.12.2026 klo 10.00"],
      ["6ab44c8cde8da67695ca2e3c", "Tanssi mun pikkuinen! klo 10.00 (1–2 -vuotiaat), Kulttuurilapset", "2026-12-15T10:00", "11:00", "Vantaan Tanssiopisto", 60.25855, 24.85168, "0", 1, "2026-12-15", "Ajankohta: Tiistai 15.12.2026 klo 10.00 (1–2 -vuotiaat) (Tapahtuma järjestetään myös seuraavina ajankohtina: Maanantai 14.12.2026 klo 17.00"],
      ["6ab44c8ede8da67695ca2ed0", "Tanssi mun pikkuinen! klo 11.00 (0–12 kk), Kulttuurilapset", "2026-12-15T11:00", "12:00", "Vantaan Tanssiopisto", 60.25855, 24.85168, "0", 1, "2026-12-15", "Ajankohta: Tiistai 15.12.2026 klo 11.00 (0–12 kk) (Tapahtuma järjestetään myös seuraavina ajankohtina: Maanantai 14.12.2026 klo 17.00 (2"],
      ["6aedc18ef006964a633ff31b", "Jamkidsin joulu - kiertue Vantaalla", "2026-12-15T18:00", "18:40", "Laajaniityntie 3", 60.27778, 24.85127, "0", 1, "2026-12-15", "Jamkidsin joulu-tuokiot ovat osallistavia musiikkihetkiä, joiden aikana lapset pääsevät soittamaan, laulamaan, leikkimään ja loruttelemaan mukavassa joulutunnelmassa."],
      ["6accc106f2e7ba04a3ae6a84", "Tulkaa meidän kanssa leikkimään!", "2026-12-16T10:00", "11:00", "Huvimaania Ry/Peremaja", 60.26851, 24.81901, "0", 1, "2026-12-16", "Tervetuloa Peremajaan leikkimään, laulamaan, liikkumaan ja löytämään uusia kavereita! Yhdessä vietämme mukavia hetkiä leikin, laulun ja ilon parissa. Tänne ovat tervetulleita kaikki lapset ja perheet"],
      ["6a79cb7ae3f6d8468d930579", "Pyykkituvan avoimet ovet", "2026-12-16T12:00", "16:00", "Lastenkulttuurikeskus Pyykkitupa", 60.2754, 25.11336, "0", 3, "2026-12-18", "Tervetuloa ajanviettoon Pyykkituvalle! Leikkikammarissamme voi leikkiä vapaasti ja salissa on tarjolla väritys-, askartelu- ja piirustustarvikkeita kävijöiden käyttöön."],
      ["6b17de44831a864c5956ac70", "Mingon ja Mangon pikkujoulut sisäleikkipuistossa", "2026-12-17T11:00", "13:00", "Funpark", 60.29091, 24.9685, "0", 1, "2026-12-17", "Tule viettämään hauskaa ja joulumielistä päivää kanssamme torstaina 17.12. 😍 Funparkin pikkujouluihin mahtuu monenlaista tekemistä - myös perheen pienimmille taaperoille. Mukana myös Mingo ja Mango."],
      ["6aab7a7fc6157367853df47e", "YMCA Vantaan Liikkuva kohtaamispaikka - Perheliikunta Hakunilan perhetalolla", "2026-12-17T13:30", "14:15", "Heporinne 2", 60.27331, 25.10364, "0", 1, "2026-12-17", "YMCA Vantaan liikkuvan kohtaamispaikan maksuttomat perheliikuntatunnit jalkautuvat Hakunilan perhetalolle liikuttamaan koko perhettä!"],
      ["6aab7e80c6157367853e02c4", "YMCA Vantaan Liikkuva kohtaamispaikka - Perheliikunta Martinlaakso Vihertien asukaspuisto", "2026-12-17T16:30", "17:15", "Vihertien asukaspuisto", 60.27313, 24.84687, "0", 1, "2026-12-17", "YMCA Vantaan liikkuvan kohtaamispaikan maksuttomat perheliikuntatunnit jalkautuvat SOS-Lapsikylän mummun ja vaarin tuvalle Martinlaaksoon Vihertien asukaspustoon liikuttamaan koko perhettä!"],
      ["6ab44c91de8da67695ca2f6f", "Pirttipuuhat: Jouluinen satuhetki klo 10.00, Kulttuurilapset", "2026-12-18T10:00", "11:00", "Kestikievari Övre Nybacka", 60.2876, 24.8745, "0", 1, "2026-12-18", "Ajankohta: Perjantai 18.12.2026 klo 10.00. Tapahtuman kuvaus Työpaja Joulu on ihan kohta! Onko tonttujen jälkiä näkynyt pihalla tai"],
      ["6971f2a241531922764f2f9d", "Ilmaisilta Suomen Ilmailumuseossa", "2026-12-18T16:00", "20:00", "Suomen Ilmailumuseo", 60.304, 24.96107, "0-14", 1, "2026-12-18", "Vuoden 2026 ilmaisillat tuovat piristystä kuun viimeiseen perjantaihin – tarjoamme ilmaisen sisäänpääsyn näyttelyymme klo 16-20:00 välillä."],
      ["6ab44c97de8da67695ca3195", "Salainen saari -sirkusesitys klo 16.00, Kulttuurilapset", "2026-12-18T16:00", "16:30", "Lumosali", 60.35167, 25.07661, "0", 1, "2026-12-18", "Ajankohta: Perjantai 18.12.2026 Klo 16.00 Tapahtuman kuvaus Sirkusesitys Yksinäinen hahmo sal"],
      ["6afed44af1dfda04b7736584", "Valon laulajaiset Kuusijärvellä", "2026-12-18T17:00", "19:00", "Kuusijärvi", 60.3137, 25.11329, "0", 1, "2026-12-18", "Tule laulamaan kauneimpia joululauluja Kuusijärvelle. Valon laulajaisissa Kuusijärveä ympäröivä polku valaistaan soihduin ja lyhdyin. Matkan varrella laulamme kauneimpia joululaluja."],
      ["6b12b154b650414f89dd72e1", "Tonttupolku", "2026-12-19T15:00", "16:00", "Epinkoskentie 5", 60.3272, 25.02617, "0", 1, "2026-12-19", "MLL Tikkurilan kokoperheen tonttupolku Ilolan koulun ja Epinkoskenpuiston alueella."],
      ["6aedbaebf172774729d698c9", "Joulukuun Lasten sunnuntai: Simpan pipari- ja kuusenkoristepaja", "2026-12-20T10:00", "17:00", "Suomen Ilmailumuseo", 60.304, 24.96107, "0-14", 1, "2026-12-20", "Ilmailumuseolla järjestetään Lasten sunnuntai kerran kuukaudessa vaihtuvalla teemalla ja ohjelmalla. Joulukuun 20.12. ohjelma virittää kävijät joulutunnelmaan erityisellä jouluteemalla!"],
      ["6afdb3cce0c9ee131de33e59", "Satuhahmojen joulu 21.12.", "2026-12-21T17:30", "19:00", "Läntinen Valkoisenlähteentie 54", 60.30046, 25.02808, "0-10", 1, "2026-12-21", "Satuhahmot liukuvat Tikkurilan Areenan jäälle TTK:n joulunäytöksessä!"],
      ["6b195491831a864c59599eef", "Jouluaaton hartaus lasten ja perheiden tapaan Korson kirkossa", "2026-12-24T13:00", "14:00", "Korson seurakunta", 60.3512, 25.07558, "0", 1, "2026-12-24", "Jouluaaton hartaus Korson kirkossa on perinteiseen tapaan toteutettu erityisesti lapsiperheitä ajatellen, siis kaikille sopivaksi!"],
      ["6afc4acae0c9ee131de04cb3", "Jääurheilupäivät", "2027-01-17T17:00", "19:30", "Hakunilan urheilupuisto", 60.27837, 25.12197, "0", 1, "2027-01-17", "Jääurheilupäivät kannustaa kaikki suomalaiset luistimille ja kokeilemaan erilaisia jäälajeja. Ensi talvena Jääurheilupäiviä vietetään 6.–17.1.2027."],
      ["6af705097033b73d8bdb7cc1", "Backaksen laskiaisrieha 6.2.2027", "2027-02-06T10:00", "13:00", "Ravintola Backas", 60.28622, 24.95618, "0", 1, "2027-02-06", "On taas jälleen aika kaivaa pulkat sekä liukurit matkaan ja suunnata Backaksen jo perinteeksi muodostuneeseen koko perheen laskiaisriehaan lauantaina 6.2. klo 10.00-13.00."]
    ];
