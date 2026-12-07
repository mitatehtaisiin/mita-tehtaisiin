# Harrastusryhmät tapahtumissa (viikko 7.–13.12.2026, haettu 7.12.2026)

Haut kuten sovelluksessa: Helsinki 412, Espoo 165 ja Malmitalo 21 tapahtumaa. eventItemin jälkeen jäi 482 tapahtumaa.

## 1. Raakatiedot

| Tapahtuma | type_id | super_event | Avainsanat | Hinta (offers) | Ilmoittautuminen |
|---|---|---|---|---|---|
| **Yleisurheilu**, Monilajihalli Kameleonten la 12.12. klo 10 | tyhjä | sarja espooevents:agqd3d2h5u | Leppävaara, harrastukset | "250 - 430 eur + jäsenmaksu 20 eur"; kuvaus: "Hinta perustuu ikäryhmän ja valittuun viikoittaiseen harjoitusmäärään." | enrolment-kentät tyhjät; event_registration_link on; hobby_categories on |
| Yleisurheilun kilpastartti Kannusillassa | tyhjä | sarja | alueet, harrastukset | "76€"; kuvaus: "Kausimaksu syksy 16 harjoitusta 76€ + jäsenmaksu 24€ + kilpailulisenssi 18€" | registration_link; hobby_categories |
| Jamkids-muskarit, Tapiola | tyhjä | sarja | Pohjois-Tapiola, harrastukset | "135 € - 245 €" | registration_link; hobby_categories |
| KAMUN TIEDEKERHO / SYKSY 2026 | tyhjä | sarja | alueet, harrastukset | "50 € / syyskausi" | registration_link; hobby_categories |
| JUMPPI-Voimistelu-7-9v | tyhjä | sarja | Matinkylä, harrastukset, liikunta | maksuton; kuvaus: "Tunnille tulee ilmoittautua" | ei linkkiä; hobby_categories |
| Temppukoulu | tyhjä | sarja | alueet, harrastukset | "230 EUR + jäsenmaksu 20 EUR" | registration_link; hobby_categories |
| Perhekuvis-kurssi Tapiolassa | tyhjä | sarja | kuvataide, kädentaidot, opetus | "99 €/lapsi" (3 kertaa) | ilmoittautuminen Eepoksessa (kuvaus); ei hobby_categories |
| *Luciajuhla ja -kulkue* | General | ei | Lucian päivä, joulu, lapset | maksuton | – |
| *Pienten aamu*, Malmin kirjasto | General | sarja | lorut, vauvat | maksuton; kuvaus "Syyskauden teemana…" | – |
| *Kirjastokerho*, Tapiola | General | sarja | lukeminen, opetus | maksuton; "Ei ilmoittautumista – tervetuloa mukaan!" | – |
| *Sepän soinnut*, leikkipuisto | General | sarja | musiikki, tanssi | maksuton | – |
| *Henna ja supersankarit*, Aurora | tyhjä | ei | musiikki | "10 € (+ tilausmaksut…)" | – |

Kursivoidut ovat tavallisia tapahtumia.

Koko viikon havainnot:
- `type_id`: Espoossa aina tyhjä, Helsingissä aina General. Course-arvoa ei esiinny.
- `super_event`: Helsingissä 339/412, Espoossa 120/165. Sarja ei erottele harrastusta.
- `registration` ja `enrolment_*` ovat lähes aina tyhjiä.
- Espoossa `hobby_categories` on 72 tapahtumalla ja avainsana yso:p2901 harrastukset 73:lla. Ne osuvat samoihin ryhmiin.
- Kuvausten sanat "kerho", "kurssi", "kausi" ja "ilmoittaudu" osuvat myös avoimiin tapahtumiin: Kirjastokerho, Cool Comic Club ("voit vain piipahtaa"), Pienten aamu ("Syyskauden teema"), leikkipuistojen Tiistain touhut ja Pako Muumilaaksoon -opastus.

## 2. Tunnistus (courseReason)

Harrastus, jos jokin seuraavista täyttyy:
1. type_id on Course. Säilytetty, mutta tällä viikolla 0 osumaa.
2. hobby_categories ei ole tyhjä. **Lisätty.**
3. Avainsana yso:p2901 harrastukset. **Lisätty.**
4. Hintatiedoissa (price ja offers.description) on kausi, lukukausi, syys-, kevät- tai kesäkausi, kausimaksu, jäsenmaksu tai lisenssi. **Muutettu:** vain hintatiedoista, ei kuvauksesta.
5. Maksullisen tapahtuman nimessä on "kurssi" tai "kerho" (ei "perhekerho"). **Muutettu:** nimestä ja vain maksullisille.

Pois jätetty:
- "ilmoittaudu" ja "ilmoittautuminen vaaditaan": osuvat yksittäisiin tapahtumiin.
- Kuvauksen kerho, kurssi ja kausi: osuvat avoimiin kirjasto- ja leikkipuistotapahtumiin.
- super_event-sarjasääntö: lähes kaikki Helsingin viikko-ohjelmat ovat yli 6 kerran sarjoja. Säännön tarkistus vaatisi myös lisähaun jokaiselle sarjalle.

## 3. Kokeilukerta

Sanat: kertamaksu, kertakäynti, kertahinta, kokeilukerta, tutustumiskerta, tutustumistunti, "voi tulla kokeilemaan", drop-in, ilman ilmoittautumista. **Lisätty:** "ei ilmoittautumista" ja "ei tarvitse ilmoittautua".

Yleinen "kokeilemaan" jätettiin pois, koska maksullisten kerhojen kuvauksissa lukee usein "pääset kokeilemaan".

Liikunta → Lajikokeilut saa vain liikuntaharrastukset (avainsana liikunta tai lajisana nimessä). Esimerkiksi välipalaharrastus näkyy vain Tapahtumissa.

## Tämän viikon harrastukset

Luokiteltu 45 tapahtumaa (36 nimeä): näkyy 9, piilotettu 36.

| Nimi | Syy | Näkyy / piilotettu | Kortin hinta · tunniste | Kertoja |
|---|---|---|---|---|
| Tasty Snack -välipalaharrastus 3.-9. -luokkalaisille | avainsana harrastukset | näkyy | Ilmainen · Kokeilukerta | 4 |
| Töpinät | harrastusluokka (hobby_categories) | näkyy | Ilmainen · Kokeilukerta | 3 |
| Töpinät Meritorin koululla! | harrastusluokka (hobby_categories) | näkyy | Ilmainen · Kokeilukerta | 1 |
| Yleisurheilun kilpastartti Kannusillassa | harrastusluokka (hobby_categories) | näkyy | Kausimaksu · Kokeilukerta maksuton | 1 |
| Espoon Keskuksen Yleisurheilukoulu | harrastusluokka (hobby_categories) | piilotettu | – | 1 |
| Järvenperän Yleisurheilukoulu | harrastusluokka (hobby_categories) | piilotettu | – | 1 |
| Jumppi | harrastusluokka (hobby_categories) | piilotettu | – | 1 |
| JUMPPI - joukkuevoimistelu 10-12 v. | harrastusluokka (hobby_categories) | piilotettu | – | 1 |
| JUMPPI - joukkuevoimistelu 7-9 v. | harrastusluokka (hobby_categories) | piilotettu | – | 1 |
| Jumppi - Salibandy | harrastusluokka (hobby_categories) | piilotettu | – | 1 |
| JUMPPI - Street tanssi 10-12 v. | harrastusluokka (hobby_categories) | piilotettu | – | 1 |
| Jumppi Easy Hockey Espoonlahti 7-17v | harrastusluokka (hobby_categories) | piilotettu | – | 1 |
| JUMPPI Katutanssi/Hiphop/Kpop | avainsana harrastukset | piilotettu | – | 1 |
| JUMPPI Pesäpallo 7-9v. | harrastusluokka (hobby_categories) | piilotettu | – | 1 |
| JUMPPI pöytätennis 10–12 v. | harrastusluokka (hobby_categories) | piilotettu | – | 1 |
| Jumppi Ringette Leppävaara | harrastusluokka (hobby_categories) | piilotettu | – | 1 |
| Jumppi Ringette Matinkylä | harrastusluokka (hobby_categories) | piilotettu | – | 1 |
| JUMPPI-Voimistelu-10-12v | harrastusluokka (hobby_categories) | piilotettu | – | 1 |
| JUMPPI-Voimistelu-7-9v | harrastusluokka (hobby_categories) | piilotettu | – | 1 |
| JUMPPI, tanssi 7-12v | harrastusluokka (hobby_categories) | piilotettu | – | 1 |
| KAMUN KOKKAUSKERHO 3.-6. luokkalaisille / SYKSY 2026 - Suvela | harrastusluokka (hobby_categories) | piilotettu | – | 1 |
| KAMUN LEIVONTAKERHO (9–12v) / SYKSY 2026 - Kivenlahti | harrastusluokka (hobby_categories) | piilotettu | – | 1 |
| KAMUN TIEDEKERHO 3.-6. luokkalaisille / SYKSY 2026 - Haukilahti | harrastusluokka (hobby_categories) | piilotettu | – | 1 |
| Otaniemen Yleisurheilukoulu | harrastusluokka (hobby_categories) | piilotettu | – | 2 |
| Perhekuvis-kurssi Leppävaarassa: Juhlakauden tunnelmaa | maksullinen kurssi tai kerho | piilotettu | – | 1 |
| Perhekuvis-kurssi Tapiolassa: Juhlakauden tunnelmaa | maksullinen kurssi tai kerho | piilotettu | – | 1 |
| Saunalahden Yleisurheilukoulu | harrastusluokka (hobby_categories) | piilotettu | – | 1 |
| Soveltava jääkiekko, Parakiekko (Kelkkakiekko) | harrastusluokka (hobby_categories) | piilotettu | – | 1 |
| Soveltava jääliikunta Specials hockey | harrastusluokka (hobby_categories) | piilotettu | – | 1 |
| Soveltava perheuinti 3-12v | harrastusluokka (hobby_categories) | piilotettu | – | 2 |
| Soveltava perheuinti 3-12v. | harrastusluokka (hobby_categories) | piilotettu | – | 2 |
| TAIDEPAJAKERHO 3.-6. luokkalaisille / SYKSY 2026 - Haukilahti | harrastusluokka (hobby_categories) | piilotettu | – | 1 |
| TAIDEPAJAKERHO 3.-6. luokkalaisille / SYKSY 2026 - Kivenlahti | harrastusluokka (hobby_categories) | piilotettu | – | 1 |
| Telinevoimistelu | harrastusluokka (hobby_categories) | piilotettu | – | 1 |
| Temppukoulu | harrastusluokka (hobby_categories) | piilotettu | – | 1 |
| Yleisurheilu | harrastusluokka (hobby_categories) | piilotettu | – | 2 |
