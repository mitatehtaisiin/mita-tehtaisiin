# Lasten tapahtumat pk-seudulla

## Tavoite
Selvittää, auttaisiko lasten tapahtumien ja perheille sopivien paikkojen kokoaminen yhteen paikkaan löytämään tekemistä ilman monien sivustojen läpikäyntiä — myös silloin, kun perhe vierailee uudessa kaupungissa.

## Keskeinen käyttäjätarve
Lasten vanhemmat ja isovanhemmat haluavat löytää helposti sopivaa tekemistä viikonlopuksi tai illaksi ja nähdä, missä ja milloin sitä on. Uudessa kaupungissa he saattavat haluta löytää myös lähistön leikkipuistoja, julkisia uimahalleja ja uimarantoja sekä arvioida paikkoja muiden suositusten avulla.

## Käyttäjän kertomat havainnot
- Tapahtumatietoa on hajallaan esimerkiksi HS:n menotiedoissa sekä Espoon, Helsingin ja Vantaan sivuilla.
- Nykyinen tapa on avata eri verkkosivuja ja hakea tapahtumia Googlen hakusanoilla.
- Toivottu arvo on nähdä lähialueen tapahtumat kartalla, hahmottaa aika ja paikka helposti sekä löytää muitakin tietolähteitä.

## Käyttäjän antamat lähteet
Käyttäjä antoi lisälähteiksi kaupunkien kalentereita (tapahtumat.hel.fi, Lapsiperheiden Helsinki, tapahtumat.vantaa.fi, Kulttuuri Espoo, Visit Espoo, Helmet-kirjastot), mediasivuja (MyHelsinki, Time Out Helsinki, HS:n menovinkit) sekä lastenkulttuuritaloja, seurakuntia ja Facebook-ryhmiä. Prototyypissä käytetään verkkosivuina kahdeksaa ensimmäistä; HS, seurakunnat, Facebook ja kulttuuritalojen omat ohjelmat jäävät myöhemmäksi.

Tarkistettu: seitsemän sivua vastasi (HTTP 200), ja kaksi MyHelsinki-sivua palautti 403 komentoriviltä. Sisältöjä, päivämääriä ja lapsiperheille kohdistettua rajausta ei ole vielä varmistettu. Esimerkiksi Vantaan Kulttuurilapsi-ehdot ja Lapsimessujen päivämäärät ovat käyttäjän kertomia.

Käyttäjä antoi myöhemmin referenssiksi Pienten Helsingin (pientenhelsinki.fi): lapsiperheille suunnattu opas, jossa on viikoittainen "Minne tällä viikolla?" -koonti tapahtumista ja menovinkeistä sekä kategorioita kuten Tapahtumat, Sadepäivän iloja, Retkellä Helsingissä ja Kaupunkipolut. Sisältöä ei ole kopioitu; sovellus linkittää sivustoon.

## Käyttäjän esittämä lisäidea
Tapahtumien lisäksi voisi selata lähistön leikkipuistoja ja niiden Google-arvioita tai suosituksia sekä löytää julkisia uimahalleja ja uimarantoja. Kaupungin voisi valita itse, jotta ominaisuus auttaisi myös uudessa kaupungissa. Tämä on käyttäjän tuoteidea, ei vielä vahvistettu havainto muiden käyttäjien tarpeesta.

## Päätökset prototyyppiä varten
- Haku alkaa läheltä käyttäjää, etäisyys näytetään metreinä ja oletusajankohta on heti.
- Tulokset järjestetään oletuksena "Sopii nyt" -periaatteella: matka-aika, odotus tapahtuman alkuun, aukiolo ja sää (kylmällä sisäpaikat ensin). Vaihtoehtoina ovat lähimmät, alkamisaika ja Google-arvio. (Aiemmin oletus oli Google-arvio, mutta arviot ovat niin lähellä toisiaan, ettei se erotellut kohteita.)
- Tapahtumat ja pysyvät paikat näytetään omina ryhminään ("Alkaa pian" / "Auki nyt lähellä"), koska niistä päätetään eri perustein.
- Kauden ulkopuoliset kohteet (uimarannat lokakuusta toukokuuhun) piilotetaan, ellei käyttäjä valitse niiden kategoriaa; piilotuksesta kerrotaan tulosten yläpuolella.
- Tapahtumilla on erillinen "Vain ilmaiset" -suodatin sekä aihe- ja ikäryhmärajaukset. Luokat perustuvat Helmetin tapahtumatyyppeihin (esim. satutunnit, musiikki, näyttelyt, opastukset ja kurssit) ja Helsingin kalenterin rajapinnan ikäryhmiin ja aiheisiin; Helsingin kalenterin rajapinnasta tarkistetussa otoksessa lähes kaikki lapsille kohdennetut tapahtumat olivat ilmaisia.
- Kohteen lähteet näytetään ja useammassa lähteessä esiintyvä kohde merkitään.
- Google-arviot ovat prototyypissä esimerkkiarvoja. Oikeiden arvioiden hakeminen vaatisi esimerkiksi Google Places API:n ja sen ehtojen tarkistamisen.

## Oletukset, jotka pitää tarkistaa
- Yhteen koottu näkymä säästäisi käyttäjän aikaa nykyiseen hakuun verrattuna.
- Käyttäjä haluaa rajata tapahtumia ajankohdan ja sijainnin mukaan; kartta on hyödyllinen tapa aloittaa haku.
- Tapahtuman lähde ja linkki alkuperäiseen ilmoitukseen lisäävät luottamusta.
- Tietoja eri lähteistä voidaan koota riittävän kattavasti ja ajantasaisesti. Tätä ei ole vielä varmistettu.
- Myös pysyvät paikat (leikkipuistot, julkiset uimahallit ja uimarannat) kuuluvat samaan löytämisen tarpeeseen.
- Google-arviot ja -suositukset ovat saatavilla, käyttökelpoisia ja luotettavia eri kaupungeissa; niiden näyttämisen lähde ja toteutustapa on vielä selvitettävä.
- Kaupungin valinta, etäisyys, aukioloajat ja mahdollinen kausiluonteisuus riittävät paikkojen sopivuuden arviointiin.

## Prototyyppipolku kolmessa ruudussa
1. **Valitse paikka ja tyyppi:** käyttäjä valitsee kaupungin (tai käyttää nykyistä sijaintia) ja valitsee leikkipuistot, uimahallit tai uimarannat.
2. **Selaa lähellä:** käyttäjä vertailee kartalta tai listasta lähellä olevia paikkoja, etäisyyksiä ja saatavilla olevia Google-arvioita.
3. **Tarkista kohde:** käyttäjä katsoo paikan perustiedot, arvostelulähteen ja tarvittaessa virallisen tietolähteen ennen päätöstä.

## Mitä haluamme oppia
- Löytääkö käyttäjä kiinnostavaa tekemistä helpommin kuin nykyisellä sivustojen ja Google-haun yhdistelmällä?
- Auttaako kartta vai kaipaako käyttäjä ensisijaisesti listaa tai muuta järjestystä?
- Mitkä tiedot ratkaisevat valinnan (esimerkiksi aika, sijainti, ikäsopivuus tai hinta)?
- Riittävätkö lähteiden linkit luottamukseen, ja mitä käyttäjä pitää hyväksyttävän ajantasaisena tietona?
- Auttaako kaupungin vaihtaminen löytämään tekemistä uudessa paikassa, ja miten käyttäjä haluaa rajata paikat?
- Ovatko Google-arviot päätöksenteossa hyödyllisiä, ja haluaako käyttäjä niiden rinnalle viralliset tiedot esimerkiksi aukioloista ja palveluista?
