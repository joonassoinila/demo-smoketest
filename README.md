Demoblaze – Playwright Smoke-testi

# Kuvaus

Tämä on end-to-end savutesti toteutettuna https://www.demoblaze.com/-nettikauppaa vasten.
Lähestyin tehtävää nettikaupan kriittisimpien ominaisuuksien kannalta, joka tässä tapauksessa on tuotteiden tilausprosessi. Ohjeistuksessa oli tarkennettu yksittäinen testi, joten pyrin tiivistämään tähän oman tulkintani mukaan kriittisimmät ominaisuudet. 
Oikea toiminta on varmennettu testissä sekä käyttöliittymällä, että demoblazen verkkoliikennettä vasten.

Jos kyseessä olisi "oikea"-savutestitapaus ja tavoitteena kattaa kaikki kriittiset ominaisuudet, kehittäisin testejä kattamaan myös mm. kirjautumisominaisuudet (mahdollisesti myös autentikaation hallinnan). `Testin kuvaus`-otsikon alla esimerkit miten testejä voisi jatkaa.

Tämän tiedoston ulkopuolella toteutus on tehty englanniksi.

## Testin kuvaus

| ID | Nimi | Vaiheet | Tulokset |
|:----:|------|---------|----------|
|  SMOKE-01  |  Can complete purchase flow    |   1. Avaa selain ja navigoi osoitteeseen https://www.demoblaze.com/. <br>2 . Valitse tuotekategoria ja ensimmäinen saatavilla oleva tuote.<br>3. Tarkista tuotteen nimi ja hinta.<br>4. Lisää tuote ostoskoriin kahdesti.<br>5. Siirry ostoskoriin ja tarkista tuotteiden määrä, nimet, hinnat ja kokonaissumma.<br>6. Avaa tilauslomake Place Order -painikkeella.<br>7. Tarkista tilauslomakkeen kentät ja täytä tiedot.<br>8. Viimeistele ostos Purchase-painikkeella.<br>9. Tarkista ostovahvistus: summa, kortin numero, nimi ja päivämäärä.<br>10. Sulje vahvistusikkuna.|     Ostos onnistuu. Ostoskorin sisältö ja kokonaissumma ovat oikein. Tilauslomake hyväksyy tiedot ja ostovahvistuksessa näytetään oikeat tiedot sisältäen päivämäärän US-en Pacific-aikaa.     |
|     LOGIN-01 Esimerkki      |            Can login and logout successfully                 |     |   Kirjautuminen oikeilla tunnuksilla onnistuu, uloskirjautuminen onnistuu ja kirjautuminen pyytää tunnuksia uloskirjautumisen jälkeen    |
|     LOGIN-02 Esimerkki      |            Cannot login with incorrect credentials                 |     |   Kirjautuminen väärillä tunnuksilla ei onnistu, sivusto varoittaa vääristä tunnuksista    |


## Projektin rakenne

- /constants
    + elements.ts
    + interfaces.ts
- /data
    categories.ts
    formData.ts
- /helper_functions
    apiresponse.ts
- /tests
    + smoke-test.spec.ts

# Testin ajaminen komentoriviltä

1. Lataa tämä projekti itsellesi

2. Luo .env-tiedosto projektin juureen seuraavalla sisällöllä ilman lainausmerkkejä
`baseURL=https://www.demoblaze.com/`

3. Asenna playwright jos ei jo asennettuna ajamalla tämä komento projektin juuressa (vaatii Noden)
`npx playwright install --with-deps`

4. Aja testi
`npx playwright test`

5. Avaa playwright-raportti
`npx playwright show-report`

