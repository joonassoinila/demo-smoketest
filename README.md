Demoblaze – Playwright Smoke-testi

# Kuvaus

Tämä on end-to-end savutesti toteutettuna https://www.demoblaze.com/-nettikauppaa vasten.
Lähestyin tehtävää nettikaupan kriittisimpien ominaisuuksien kannalta, joka tässä tapauksessa on tuotteiden tilausprosessi. Ohjeistuksessa oli tarkennettu yksittäinen testi, joten pyrin tiivistämään tähän oman tulkintani mukaan kriittisimmät ominaisuudet. 
Oikea toiminta on varmennettu testissä sekä käyttöliittymällä, että demoblazen liikennettä vasten.

Tämän tiedoston ulkopuolella toteutus on tehty englanniksi.

## Testin kuvaus

| ID | Nimi | Vaiheet | Tulokset |
|:----:|------|---------|----------|
|  SMOKE-01  |  Complete purchase flow    |   1.Avaa selain ja navigoi https://www.demoblaze.com/ <br> 2.     |          |

## Projektin rakenne
/constants
    elements.ts
    interfaces.ts
/data
    categories.ts
    formData.ts
/helper_functions
    apiresponse.ts
/tests
    smoke-test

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

