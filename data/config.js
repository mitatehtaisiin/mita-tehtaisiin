    // Asetukset ja vakiot: sivuston osoitteet, kategoriat, alalajit, iät, kaupungit. Ladataan ennen js/app.js:ää (index.html); globaalit nimet kuten ennen.
    // Palautelomakkeen osoite (esim. Google Forms, Microsoft Forms tai sähköposti mailto:). Tyhjä = Anna palautetta -rivi piilossa.
    const FEEDBACK_URL = "https://docs.google.com/forms/d/e/1FAIpQLSdUPlV_hyAHPpO8CAokAOSBtmaYq5d_b73KfI7YHNlm583D-w/viewform";
    // Sivuston julkinen osoite kauttaviivaan päättyvänä, esim. "https://esimerkki.fi/lapset/". Käytetään jakolinkeissä
    // (myös file://-osoitteesta avattuna). Täytön jälkeen aja python3 tools/set-site-url.py, joka kirjoittaa osoitteen
    // og:url- ja og:image-tageihin. Tyhjä = jakolinkki on selaimen nykyinen osoite.
    const SITE_URL = "https://mitatehtaisiin.github.io/mita-tehtaisiin/";
    // GoatCounter-käyttötilastot (ei evästeitä, ei henkilötietoja): sivuston koodi, esim. "mitatehtaisiin" →
    // https://mitatehtaisiin.goatcounter.com. Tyhjä = seurantaa ei ladata lainkaan. Ei ladata file://- eikä localhost-osoitteista.
    const GOATCOUNTER_CODE = "mitatehtaisiin";
    const CATS = [
      { id: "all", label: "Kaikki", emoji: "🌈", color: "#a78bfa", icon: "layout-grid" },
      { id: "events", label: "Tapahtumat", emoji: "🎈", color: "#ff8a73", icon: "calendar" },
      { id: "playground", label: "Leikki&shy;puistot", emoji: "🛝", color: "#f6c445", icon: "castle" },
      { id: "nature", label: "Luonto ja retket", emoji: "🌲", color: "#7ccf63", icon: "trees" },
      { id: "sport", label: "Liikunta", emoji: "⛸️", color: "#60a5fa", icon: "bike" },
      { id: "boat", label: "Saaret ja veneily", emoji: "⛴️", color: "#2dd4bf", icon: "ship" },
      { id: "pool", label: "Uima&shy;hallit ja kylpylät", emoji: "🏊", color: "#5bb8f5", icon: "waves" },
      { id: "beach", label: "Uima&shy;rannat", emoji: "🏖️", color: "#fdba74", icon: "umbrella" },
      { id: "library", label: "Kirjastot", emoji: "📚", color: "#c4b5fd", icon: "book-open" },
      { id: "animals", label: "Eläimet", emoji: "🦁", color: "#4fd1a1", icon: "paw-print" },
      { id: "museum", label: "Museot ja tiede", emoji: "🏛️", color: "#f9a8d4", icon: "landmark" },
      { id: "fun", label: "Huvi&shy;puistot ja seikkailu", emoji: "🎢", color: "#fb7185", icon: "ferris-wheel" },
      { id: "indoor", label: "Sisä&shy;leikki&shy;paikat", emoji: "🎪", color: "#f0abfc", icon: "toy-brick" },
      { id: "sights", label: "Näköalat ja kaupunki&shy;retket", emoji: "🗼", color: "#93c5fd", icon: "binoculars" }
    ];
    const CAT = Object.fromEntries(CATS.map(c => [c.id, c]));

    const QUICK = [
      { id: "free", label: "Ilmainen", emoji: "🆓" },
      { id: "indoor", label: "Sisällä", emoji: "🏠" },
      { id: "outdoor", label: "Ulkona", emoji: "🌳" },
      { id: "stroller", label: "Rattaillakin pääsee", emoji: "🚸" },
      { id: "wc", label: "Vessa / hoitopöytä", emoji: "🚼" }
    ];
    // Uimapaikan tyypit: kohteella voi olla useita (esim. uimahalli, jossa on lastenallas ja liukumäki).
    const POOL_KINDS = [
      { id: "kids", short: "Lastenallas", label: "Lastenallas", emoji: "🐣", hint: "Matala ja lämmin allas pienille – usein myös vauva- tai kahluuallas." },
      { id: "slide", short: "Liukumäki", label: "Liukumäet", emoji: "🌀", hint: "Vesiliukumäkiä ja hyppypaikkoja vähän isommille." },
      { id: "spa", short: "Kylpylä", label: "Kylpylät", emoji: "🌴", hint: "Kylpylät ja vesipuistot: monta allasta, liukumäkiä ja koko päivän tekemistä." },
      { id: "outdoor", short: "Maauimala", label: "Maauimalat", emoji: "☀️", hint: "Ulkoaltaat, useimmat auki kesäkaudella." }
    ];
    // Luonto ja retket -kategorian tyypit. Ulkoilukeskus = tukikohta, jossa on pysäköinti, maja tai kahvila, polut ja ladut sekä usein uimaranta.
    const NATURE_KINDS = [
      { id: "hub", short: "Ulkoilukeskus", label: "Ulkoilukeskukset", emoji: "🏡", hint: "Ulkoilualueen tukikohta: maja tai kahvila, vessat, polut ja ladut, kesällä usein uimaranta. Hyvä koko päivän kohde.", match: i => !!i.hub },
      { id: "fire", short: "Tulipaikka", label: "Tulipaikat", emoji: "🔥", hint: "Laavut, kodat, grilli- ja keittopaikat.", match: i => !!i.fire },
      { id: "trail", short: "Luontopolku", label: "Luontopolut", emoji: "🥾", hint: "Merkityt polut ja pitkospuut.", match: i => !!i.trail },
      { id: "winter", short: "Talvi", label: "Ladut ja mäet", emoji: "🛷", hint: "Pulkkamäet ja ladut.", match: i => !!i.sled || !!(i.hub && (i.hub.winter || []).some(x => /latu|ladu/i.test(x))) }
    ];
    const SPORT_KINDS = [
      { id: "skate", label: "Luistelu", emoji: "⛸️", hint: "Tekojäät, luistelukentät ja jäähallien yleisövuorot. Pääkaupunkiseudun kenttien kunto päivittyy ulkoliikunta.fi:stä.", match: i => i.sport === "skate" },
      { id: "ski", label: "Hiihto", emoji: "⛷️", hint: "Ladut ja niiden kunto. Lapsille sopivat parhaiten lyhyet ja valaistut ladut.", match: i => i.sport === "ski" },
      { id: "try", label: "Lajikokeilut", emoji: "🤸", hint: "Ohjattua perheliikuntaa ja lajikokeiluja, usein edullisia tai maksuttomia.", match: i => i.sport === "try" }
    ];
    // Eläimet: animal = "zoo" (eläintarha, akvaario, eläintalo), "farm" (kotieläintila tai -piha) tai "pasture" (laidunlampaat).
    const ANIMAL_KINDS = [
      { id: "zoo", label: "Eläintarhat ja akvaariot", emoji: "🐠", hint: "Eläintarha, akvaario ja trooppinen eläintalo. Auki ympäri vuoden, ja sisätiloissa on lämmintä myös talvella.", match: i => i.animal === "zoo" },
      { id: "farm", label: "Kotieläintilat", emoji: "🐐", hint: "Kotieläintilat, 4H-kotieläinpihat, tallit ja poropuisto. Moni on maksuton, ja osa on auki vain kesällä.", match: i => i.animal === "farm" },
      { id: "pasture", label: "Laidunlampaat", emoji: "🐑", hint: "Kaupungin laitumet, joilla lampaat ovat kesällä. Lampaita katsotaan aidan takaa, ja käynti on maksuton.", match: i => i.animal === "pasture" }
    ];
    // Museot ja tiede: museumKind = "kids" (oma lastennäyttely tai -osasto), "art" (taide) tai "history" (historia, tiede ja tekniikka).
    const MUSEUM_KINDS = [
      { id: "kids", label: "Lapsille tehdyt", emoji: "🧸", hint: "Museot ja keskukset, joissa on oma lastennäyttely tai -osasto: saa koskea, kokeilla ja leikkiä.", match: i => i.museumKind === "kids" },
      { id: "art", label: "Taide", emoji: "🎨", hint: "Taidemuseot. Alaikäiset pääsevät usein ilmaiseksi, ja monessa on perhepäiviä ja työpajoja.", match: i => i.museumKind === "art" },
      { id: "history", label: "Historia ja tekniikka", emoji: "🚂", hint: "Historian, luonnontieteen ja tekniikan museot: koneita, kulkuneuvoja, eläinnäyttelyitä ja vanhan ajan elämää.", match: i => i.museumKind === "history" }
    ];
    // Huvipuistot ja seikkailu: ulkona (yleensä kesäkausi) tai sisällä (ympäri vuoden), kohteen indoor-tiedon mukaan.
    const FUN_KINDS = [
      { id: "out", label: "Ulkona", emoji: "☀️", hint: "Huvipuistot, seikkailupuistot, vesipuistot ja minigolf. Useimmat ovat auki vain kesäkaudella.", match: i => !i.indoor },
      { id: "in", label: "Sisällä", emoji: "🏢", hint: "Trampoliini- ja seikkailupuistot sekä maailmanpyörä. Auki ympäri vuoden, sopii sadepäivään.", match: i => !!i.indoor }
    ];
    // Tapahtumat: tyyppi (evKind) päätellään rajapinnan aiheesta sekä nimen ja avainsanojen sanoista (EV_KIND, js/app.js).
    const EVENT_KINDS = [
      { id: "baby", label: "Vauvoille ja taaperoille", emoji: "🍼", hint: "Vauva- ja taaperoperheiden tapaamiset, värikylvyt ja perhekahvilat.", match: i => i.evKind === "baby" },
      { id: "story", label: "Satu ja kirjat", emoji: "📚", hint: "Satutunnit, lorutuokiot ja kirjastojen lastentapahtumat.", match: i => i.evKind === "story" },
      { id: "music", label: "Musiikki ja tanssi", emoji: "🎶", hint: "Lastenkonsertit, muskarit sekä laulu- ja tanssihetket.", match: i => i.evKind === "music" },
      { id: "show", label: "Teatteri ja esitykset", emoji: "🎭", hint: "Lastenteatteri, nukketeatteri, sirkus ja elokuvat.", match: i => i.evKind === "show" },
      { id: "craft", label: "Askartelu ja pajat", emoji: "🎨", hint: "Taide- ja askartelupajat sekä kädentaidot.", match: i => i.evKind === "craft" },
      { id: "move", label: "Liikunta ja pelit", emoji: "🤸", hint: "Perheliikunta, temppuilu ja lajikokeilut sekä peli- ja digitapahtumat.", match: i => i.evKind === "move" }
    ];
    // Leikkipuistot: helmet (gem, why) ja ohjatut leikkipuistot (Helsingin leikkipuistot ja Espoon asukaspuistot, staffed).
    const PLAY_KINDS = [
      { id: "gem", label: "Helmet", emoji: "💎", hint: "Erityisen hyviä leikkipaikkoja: teema, vesileikit, iso kiipeilyteline tai uimaranta vieressä.", match: i => !!i.gem },
      { id: "staffed", label: "Ohjatut leikkipuistot", emoji: "🧑‍🤝‍🧑", hint: () => lx(...STAFFED_INFO[S.city === "espoo" ? "espoo" : "helsinki"]), match: i => !!i.staffed }
    ];
    // Kategoriat, joissa ideat näkyvät: Ideoita tekemiseen Luonnossa ja Eläimissä, Kokeile uutta lajia Liikunnassa.
    // Etusivun Kaikki-näkymässä ideoita ei näytetä, jotta ensimmäiset kortit näkyvät heti; haku löytää ideat aina.
    const IDEA_CATS = ["nature", "animals", "sport"];
    const SUBKINDS = { events: EVENT_KINDS, playground: PLAY_KINDS, pool: POOL_KINDS, nature: NATURE_KINDS, sport: SPORT_KINDS, animals: ANIMAL_KINDS, museum: MUSEUM_KINDS, fun: FUN_KINDS };
    const BUDGETS = [0, 20, 40, 60, 100];
    // Ikäryhmät. Jokaisella kohteella ja idealla on fit: { g0, g1, g3, g6, g9 }: 2 = paras, 1 = käy, 0 = ei.
    // Kohde näkyy, jos se on vähintään 1 jokaiselle valitulle ryhmälle ja 2 ainakin yhdelle (sisarussääntö).
    // Kovat rajat ohittavat fitin: minAge (v) ja minHeight (cm) → ryhmä, jonka vanhinkin on rajan alla, saa 0.
    // childish13 (oletus: g9 ≤ 1 ja g3 tai g6 = 2) = isommalle nolo; min13 = vain 13+ -vuotiaille.
    const AGE_GROUPS = [
      { id: "g0", lo: 0, hi: 0, label: "Vauva", ages: "0 v", note: "ei kävele; vaunut, hoitopöytä, vauvaohjelma" },
      { id: "g1", lo: 1, hi: 2, label: "Taapero", ages: "1–2 v", note: "kävelee, ei sääntöjä, päiväunet, aidattu, lyhyt" },
      { id: "g3", lo: 3, hi: 5, label: "Leikki-ikäinen", ages: "3–5 v", note: "mielikuvitusleikki, 1–2 h, ei lue, pituusrajat" },
      { id: "g6", lo: 6, hi: 8, label: "Pieni koululainen", ages: "6–8 v", note: "lukee, säännöt, pyöräilee, leikkipuisto kelpaa" },
      { id: "g9", lo: 9, hi: 12, label: "Varhaisnuori", ages: "9–12 v", note: "haaste ja taito, leikkipuisto jo lapsellinen" }
    ];
    // Profiilin "Lasten iät" -valinta: ikäryhmät ja 13+ (isompi sisarus), joka johdetaan g9:stä.
    const AGE_TEEN = { id: "g13", lo: 13, hi: 17, label: "13+ (isompi sisarus)", ages: "13+ v" };
    // Pituusraja iäksi: [pituuden mediaani cm, ikä v] (suomalaisten lasten kasvukäyrien likiarvo). Ikä, jona
    // mediaani ylittää rajan, on rajan ikäraja: esim. 90 cm → 3 v, 120 cm → 7 v.
    const HEIGHT_AGE = [[76, 1], [88, 2], [97, 3], [104, 4], [111, 5], [117, 6], [124, 7], [130, 8], [135, 9], [141, 10], [146, 11], [152, 12]];
    // Oletus-fit alalajin tai kategorian mukaan (ensimmäinen osuva). Kiinteiden kohteiden ja ideoiden fit on datassa;
    // oletusta käytetään live-kohteille (esim. ulkoliikunta.fi:n kentät ja ladut). Tapahtumilla ei ole oletusta:
    // ilman rajapinnan ikätietoa tai ikäsanaa tapahtuma näkyy kaikille ilman ikämerkintää.
    const FIT_DEFAULTS = [
      [i => i.cat === "pool" && (i.pool || []).some(p => p === "kids" || p === "spa"), [1, 2, 2, 2, 2]],
      [i => i.cat === "pool", [0, 1, 1, 2, 2]],
      [i => i.cat === "fun" && (i.pool || []).includes("kids"), [1, 2, 2, 2, 2]],
      [i => i.cat === "playground", [1, 2, 2, 2, 1]],
      [i => !!i.pump || !!i.disc, [0, 0, 1, 2, 2]],
      [i => i.sport === "skate" || i.sport === "ski", [0, 1, 2, 2, 2]],
      [i => i.sport === "try", [0, 1, 2, 2, 1]],
      [i => i.cat === "sport", [0, 1, 2, 2, 2]],
      [i => !!i.sled && i.cat !== "playground", [0, 1, 2, 2, 2]],
      [i => !!i.hub, [1, 2, 2, 2, 2]],
      [i => i.cat === "nature", [1, 1, 2, 2, 2]],
      [i => i.cat === "beach", [1, 2, 2, 2, 2]],
      [i => i.cat === "library", [1, 2, 2, 2, 2]],
      [i => i.museumKind === "kids", [1, 2, 2, 2, 1]],
      [i => i.cat === "museum", [1, 1, 1, 2, 2]],
      [i => i.animal === "zoo", [1, 2, 2, 2, 2]],
      [i => i.animal === "farm", [1, 2, 2, 2, 1]],
      [i => i.animal === "pasture", [1, 2, 2, 1, 1]],
      [i => i.cat === "indoor", [1, 2, 2, 2, 1]],
      [i => i.cat === "fun", [0, 1, 2, 2, 2]],
      [i => i.cat === "boat", [1, 2, 2, 2, 2]],
      [i => i.cat === "sights", [1, 1, 2, 2, 2]]
    ];
    // Kaupungit: lähtöpaikat, lähteet ja lisävinkkien sivu.
    // center = piste, joka osuu kartan kohtaan y=390; valittu niin, että lähtöpaikka näkyy n. y=290:ssa alapaneelin yläpuolella.
    const CITIES = {
      helsinki: {
        label: "Helsinki", in: "Helsingissä", center: { lat: 60.158, lon: 24.945 }, region: "pks",
        // group: lähtöpaikkalistan ryhmä pääkaupunkiseudulla (Vantaan kohteet ovat Helsingin alla). Vantaan koordinaatit: asemat Nominatimista.
        origins: {
          tori: { label: "Rautatientori", lat: 60.1710, lon: 24.9414 },
          kallio: { label: "Kallio", lat: 60.1843, lon: 24.9506 },
          toolo: { label: "Töölö", lat: 60.1766, lon: 24.9215 },
          kaivo: { label: "Kaivopuisto", lat: 60.1580, lon: 24.9560 },
          tikkurila: { label: "Tikkurila", group: "Vantaa", lat: 60.2928, lon: 25.0446 },
          myyrmaki: { label: "Myyrmäki", group: "Vantaa", lat: 60.2614, lon: 24.8559 }
        },
        sources: ["hel", "urheiluhallit", "vantaauinti", "lipas", "lapsihel", "helmet", "myhel", "timeout", "pienten", "helretki", "helpolut", "heluinti", "helmaa", "flamingo", "ursa", "suomenlinna", "hsl", "jtpihlaja", "jtvalli", "haltiala", "katrineberg", "kuusijarvi", "pks4h", "ulkoliikunta", "liikuntahel", "myhelluistelu", "suomenlatu10", "finaviafi", "finavia", "heureka", "sealife", "linnanmaki", "linnanmakiliput", "ratikkamuseo", "merkki", "teatterimuseo", "teatterimuseoliput", "paradox", "stadiontorni", "stadionauki", "korkee", "korkeehinnat", "laguunimustikkamaa", "laguuniinfo", "naturavivavuosaari", "naturavivasauna", "myhelsade", "myhelurbaani", "tropicario", "talvipuutarha", "kaisaniemi", "palomuseo", "lastentarhamuseo", "nkkkirjasto", "suvilahtigraffiti", "teurastamo", "bryga", "sisahattu", "uutela", "leikkiluola", "myhelleikki", "lpruoholahti", "lpmellunmaki", "lpmaunula", "lpsibelius", "lpvenny", "lpkruunuvuori", "lptuhkimo", "palettilampi", "palettilampihel", "myhelpaiva", "skywheel", "allasliput", "allasinfo", "toolonlahtileikki", "vhistoria", "vhistoriauutinen", "artsi", "artsitapahtumat", "fazer", "visitvantaafazer", "ilmailumuseo", "ilmailumuseohinnat", "funpark", "funparkhinnat", "superparkvantaa", "superparkvantaafaq", "vleikkipaikat", "vleikkiavik", "vleikkiille", "vleikkikvartsi", "vleikkisipuli", "vleikkikenraali", "vkenraalipulkka", "vkartanonkoski", "vluistelukentat", "jumbokirjasto", "tikkurilakirjasto", "vkesalampaat", "vtammisto", "ombrarts", "ombra", "ombrabetoni", "pajutalli", "pajutallivisit", "leosoutlet", "leosfaq", "niskala", "haltialaluonto", "ruutinkoski", "hm1alakivi", "hm1albert", "hm1alppikyla", "hm1amosrex", "hm1amosrexvisit", "hm1amosrexsm", "hm1annala", "hm1annalasm", "hm1annantalo", "hm1annantalovisit", "hm1annantaloevents", "liikennekaupunki", "vtapahtumat", "vpessi", "vtoteemi", "vpyykkitupa", "vlumo", "vlumokirjasto", "vmosaiikki", "vmosaiikkikirjasto", "nuoripihlaja", "nuorikumpula", "nuoriluuppi", "nuorimalmi", "hm1aurinkolahti", "hm1fastholma", "hm1alppiruusu", "hm1harakka", "hm1harakkasm", "hm1merenkavijat", "hm1kalkkikallio", "hm1kalkkikalliosm", "hm1kanneltalo", "hm1kanneltalosm", "hm1lauttasaari", "hm1lauttasaarism", "hm1kaari", "hm1kaarihours", "hm1linnunlaulu", "hm2longinoja", "hm2malminkmyhel", "hm2malminkreitti", "hm2malminkuudistus", "hm2malmitalo", "hm2malmitalosaav", "hm2maunulamaja", "hm2maunulakahvila", "hm2maunulamajasm", "hm2maunulatalo", "hm2maunulatalosm", "hm2verkkokauppa", "hm2verkkokauppasm", "hm2minitripla", "hm2munkkiniemi", "hm2mustasaari", "hm2mustasaarism", "hm2mustasaariranta", "hm2mustikkamaa", "hm2sampo", "hm2samponayttelyt", "hm2samposaapuminen", "hm2kiasma", "hm2patterimaki", "hm2patterimakiuut", "hm2patterimakism", "hm2hiidenkirnut", "hm2hiidenkirnutsm", "hm2plotti", "hm2plottism", "hm2puotila", "hm2kirsikka", "hm2kirsikkasm", "hm3seurasaari", "hm3seuraulkomuseo", "hm3pk", "hm3syotava", "hm3mustikkamaa", "hm3tahto", "hm3tahtosaav", "hm3taivas", "hm3tali", "hm3tmliput", "hm3tmpoik", "hm3tmsaap", "hm3tm", "hm3terva", "hm3tuomari", "hm3tuomaripk", "hm3tuori", "hm3toolo", "hm3toolokirjastot", "hm3koski", "hm3kks", "hm3veija", "hm3vhuippu", "hm3vhuippupk", "hp1etupelto", "pk2palvelukartta", "hp1eugen", "hp1sahkottaja", "hp1telakka", "hp1arabia", "hp1brahe", "hp1filpus", "hp1haruspuisto", "hp1hilleri", "hp1ida", "hp1intia", "hp1isoantti", "hp1isonneva", "hp1kankare", "hp1kannelmaki", "hp1kesanto", "hp1kiikku", "hp1kiiltotahti", "hp1kimmo", "hp1kipina", "hp2kotinummi", "hp3smapi", "hp2kurranummi", "hp2lahnalahti", "hp2lampi", "hp2laurinniitty", "hp2lehdokki", "hp2linnunrata", "hp2lohikaarmepuisto", "hp2maasalpa", "hp2maatulli", "hp2munkki", "hp2mustakivi", "hp2myllynsiipi", "hp2makitorppa", "hp2nuoli", "hp2nurkka", "hp2orava", "hp2roihuvuori", "hp2loru", "hp2kurkimaki", "hp3rudolf", "hp3pihlajisto", "hp3santahamina", "hp3seppa", "pk3strombergleikki", "hp3taivallahti", "hp3viikkari", "hp3vahatupa", "hp3torpparinmaki", "hp3kajuutta", "hp3rusthollari", "hp3rusthollarilk", "hp3trumpetti", "hp3trumpettilk", "hp3tullinpuomi", "hp3tullinpuomilk", "hp3tuorinniemi", "hp3ulvila", "hp3ulvilalk", "hp3viiri", "hp3viirilk", "pk1vantaaleikki", "pk1arabiapk", "pk1arabiakirjastot", "pk1ateneumliput", "pk1ateneumlapset", "pk1isokallahti", "pk1kallahdenniemi", "pk1kivinokka", "pk1kontula", "pk1kormu", "pk1kumpula", "pk1kuusiluoto", "pk1laajasalo", "pk2lemmen", "pk2leos", "pk2leppakorpi", "pk2myllyhks", "pk2myllyesite", "pk2pilvipolku", "pk2pilviranta", "pk2salmi", "pk2sarvi", "pk2sarviluontoon", "pk3zippy", "pk3zippyhinnat", "pk3siimes", "pk3skata", "pk3skatasm", "pk3soltorp", "pk3soltorplsa", "pk3vantaaluonto", "pk3stortrask", "pk3stromberg", "pk3uutela", "pk3herppi", "pk3saaksi", "pk3tapaninvainio", "pk3vantaankoski", "pk3vetokannas"],
        ref: ["Pienten Helsinki: Minne tällä viikolla?", "https://www.pientenhelsinki.fi/categories/minne-talla-viikolla/"],
        algae: [["Helsingin uimaveden laatu ja sinilevät", "https://www.hel.fi/fi/kulttuuri-ja-vapaa-aika/ulkoilu-puistot-ja-luontokohteet/uimarannat/uimaveden-laatu-ja-sinilevat"], ["Ulkoliikunta.fi", "https://ulkoliikunta.fi"]]
      },
      espoo: {
        label: "Espoo", in: "Espoossa", center: { lat: 60.1627, lon: 24.800 }, region: "pks",
        origins: {
          tapiola: { label: "Tapiola", lat: 60.1755, lon: 24.8050 },
          otaniemi: { label: "Otaniemi", lat: 60.1860, lon: 24.8280 },
          niittykumpu: { label: "Niittykumpu", lat: 60.1710, lon: 24.7710 }
        },
        sources: ["kulttuuriespoo", "emma", "glims", "glimsliput", "glimsjoulu", "aurora", "auroraevents", "aurorainfo", "aurorajoulu", "kauniainenuinti", "visitespoo", "helmet", "espoouinti", "espoopolut", "nuuksio", "lohja", "espoosaaret", "vasikka", "pirttimaki", "oittaa", "oittaaranta", "pks4h", "ulkoliikunta", "espooluistelu", "espootekojaa", "leikijaliiku", "laguunikeilis", "laguuniinfo", "huippu", "huippuhinnat", "serena", "serenahinnat", "naturavivanuuksio", "museoleikki", "museotleikki", "maurikunnas", "poropuisto", "myhelporo", "leossuomenoja", "leoslaajalahti", "dapespoo", "dapliput", "esangry", "esniittypuisto", "esnoropuisto", "marketanpuisto", "esmarketta", "esmatinkylaap", "essoukkaap", "essuvelaap", "leikkikyla", "gallenkallela", "gallenkallelapalvelut", "matinniittyminigolf", "eshanikka", "estremanskarr", "luukki", "pentala", "espoosaaristo", "kirkuimahalli", "kirkkirjasto", "kirkmeiko", "kirkulkoilu", "porkkala", "kirkpahkina", "kantvik", "muurahaispolut", "kirkuimarannat", "kirkasukaspuistot", "kirkveikkolakirjasto", "kirkfyyriap", "retkivaransby", "pk2palvelukartta", "pk2punsulka", "pk3siikajarvi", "pk3vaakkoi", "pk3visitespoopulkka", "pk3westendportaat", "pk3westend"],
        ref: ["Visit Espoo: tapahtumat", "https://tapahtumat.visitespoo.fi"],
        algae: [["Ulkoliikunta.fi", "https://ulkoliikunta.fi"]]
      },
      tampere: {
        label: "Tampere", in: "Tampereella", center: { lat: 61.4852, lon: 23.765 },
        origins: {
          keskustori: { label: "Keskustori", lat: 61.4980, lon: 23.7610 },
          tammela: { label: "Tammela", lat: 61.5005, lon: 23.7820 },
          pyynikki: { label: "Pyynikki", lat: 61.4955, lon: 23.7380 }
        },
        sources: ["tampere", "tamuimahallit", "tamuinti", "visittampere", "piki", "tamnuotio", "tampereenursa", "viikinsaari", "niihama", "tamelaimet", "liikkuvatampere", "tamluistelu", "tamperhe", "treemil", "treemiln", "treflow", "treflowukk", "treflowpalv", "trearb", "treirti", "treirtih", "treiv", "treliik", "trerulla", "treluola", "treluolal", "trenayt", "trepk", "trepoliisi", "trepoliisipokela", "treransu", "tretiit", "trewerstas", "trevakoilu"],
        ref: ["Visit Tampere", "https://visittampere.fi"],
        algae: [["Ulkoliikunta.fi", "https://ulkoliikunta.fi"]]
      },
      turku: {
        label: "Turku", in: "Turussa", center: { lat: 60.4387, lon: 22.265 },
        origins: {
          tori: { label: "Kauppatori", lat: 60.4515, lon: 22.2670 },
          kupittaa: { label: "Kupittaa", lat: 60.4480, lon: 22.2900 },
          linna: { label: "Linnanniemi", lat: 60.4370, lon: 22.2330 }
        },
        sources: ["turku", "visitturku", "vaski", "turkuuinti", "caribia", "turunursa", "fori", "turkuladut", "turkujaa", "turkukartta", "turkuhallit", "turkuluistelukoulu", "turkuliikunta", "kurala", "tkuqwensel", "tkuqwenselhinnat", "tkuqwensellapset", "tkuqwenselesteet", "tkubiomuseo", "tkubiomuseohinnat", "tkubiomuseoesteet", "tkubiomuseodioraamat", "tkuluostarinmaki", "tkuluostarinmakihinnat", "tkuluostarinmakifaq", "tkuluostarinmakiesteet", "tkufuni", "tkufori", "tkujukupark", "tkujukuliput", "tkujukuhuvitukset", "tkukupittaa", "tkukupittaaaltaat", "tkuliikuntahinnat", "tkumaauimalat2026", "tkusamppalinna", "tkusamppalinnaaltaat", "tkuluolavuoripulkka", "tkuluolavuorirata", "tkuluolavuoriportaat", "tkumannerheimi", "tkunaulatehdas"],
        ref: ["Visit Turku: lapsiperheille", "https://www.visitturku.fi/lapsiperheet"],
        algae: [["Ulkoliikunta.fi", "https://ulkoliikunta.fi"]]
      }
    };
    const RADII = [500, 1000, 3000, 5000, 10000, 20000, 50000];
    // Ehdotukset painottuvat tälle säteelle: autolla 20 km, ilman autoa 10 km.
    const REACH = { car: 20000, nocar: 10000 };
    const LANGS = ["Suomi", "English"];
    // Tapahtuman ikä nimestä (nameBest → evFit). Ensin nimeen kirjoitettu ikä, sitten pienten lasten sanat (myös yhdyssanan osana).
    // Palauttaa { best, rule } tai null. Kuukaudet: alaraja alaspäin, yläraja ylöspäin vuosiksi (0–12 kk → 0–1, 4kk–2v → 0–2).
    const AGE_WORDS = [
      // Läksyapu ja koululaisten kerhot ovat kouluikäisille (7 v alkaen).
      [/alakoululai/, [7, 12], "alakoululaiset"],
      [/läksy|laksy|koululai/, [7, 15], "läksyapu/koululaiset"],
      [/vauva(teatter|sirkus|muskar|uinti|uinni)/, [0, 1], "vauvateatteri/-sirkus/-muskari/-uinti"],
      [/(vauva|baby|bebis).*(taapero|toddler)|(taapero|toddler).*(vauva|baby|bebis)/, [0, 3], "vauva ja taapero"],
      [/vauva|baby|bebis/, [0, 1], "vauva"],
      [/taapero|toddler/, [1, 3], "taapero"],
      [/värikylpy/, [0, 3], "värikylpy"],
      [/loru/, [0, 3], "loru"],
      [/satutun|satutuoki|satuhetk/, [3, 7], "satutunti/-tuokio/-hetki"],
      [/muskari/, [0, 5], "muskari"],
      [/perhekahvila|avoin päiväkoti|avoimen päiväkodin|perhekerho/, [0, 5], "perhekahvila/avoin päiväkoti/perhekerho"]
    ];
