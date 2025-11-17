# Directus Demo – README

## 1. Johdanto
Tämä dokumentti selittää vaihe vaiheelta, kuinka Directus-järjestelmä asennetaan, käynnistetään ja miten luodaan demoa varten tarvittavat tietomallit (User ja Task). Ohjeet toimivat kaikilla käyttöjärjestelmillä (Windows, macOS, Linux), kunhan koneelle on asennettu Node.js. Demossa tavoitteena on näyttää, miten Directus toimii modernina Headless CMS -järjestelmänä ja miten sillä voidaan hallita tietokannan sisältöä samaan tapaan kuin esimerkiksi Djangon Admin-paneelilla.

## 2. Vaatimukset
Ennen aloitusta asenna:
- Node.js (versio 18+) — https://nodejs.org/
- npm (tulee Node.js:n mukana)
- Tietokanta (SQLite tai PostgreSQL). Tässä demossa käytämme SQLitea, koska se on helppo ja toimii ilman lisäasennuksia.

## 3. Directuksen asentaminen
Avaa terminaali ja suorita:
```
npx create-directus-project my-directus
```
Siirry projektiin:
```
cd my-directus
```
Käynnistä Directus:
```
npx directus start
```
Directus käynnistyy osoitteeseen: http://localhost:8055  
Ensimmäisellä käynnistyskerralla järjestelmä pyytää luomaan admin-käyttäjän.

## 4. Tietokannan rakenne (User & Task)
Demo vaatii kaksi taulua: User ja Task.

### 4.1 User-taulu
Luodaan custom User -kokoelma (collection):
- name – String  
- email – String (unique, required)  
- password – Hash / Encrypted  
- role – String (esim. “admin” / “user”)  

User voidaan vaihtoehtoisesti tehdä Directuksen omaan system-tauluun (directus_users), mutta demoa varten käytämme custom-kokoelmaa.

### 4.2 Task-taulu
- title – String  
- description – Text  
- completed – Boolean  
- user – Relationship → User  

Relaatiotyyppi:
- Many-to-One (monet tehtävät kuuluvat yhdelle käyttäjälle)

## 5. Task–User -suhteen luonti
Suhde luodaan näin:
1. Avaa Task → “Create Field”
2. Valitse “Relationship”
3. Valitse tyyppi “Many-to-One”
4. Valitse kohdekokoelma “User”
5. Nimeä kenttä “user”

Näin jokainen Task voidaan liittää tiettyyn käyttäjään.

## 6. Käyttöliittymä (Admin UI)
Directus tuottaa automaattisesti:
- Lomakkeet tietojen syöttämiseen
- Luettelon (list) Task- ja User-tietueista
- Suodattimet, hakutyökalut ja lajittelun
- REST- ja GraphQL-rajapinnan
- Tiedostojen hallinnan
- Roolit ja käyttöoikeudet

Kaikki toimii ilman backend-koodausta.

## 7. API-esimerkit

### Hae kaikki Taskit:
```
GET http://localhost:8055/items/Task
```

### Lisää uusi Task:
```
POST http://localhost:8055/items/Task
Content-Type: application/json

{
  "title": "Testaa Directus",
  "completed": false,
  "user": 1
}
```

### Hae kaikki käyttäjät:
```
GET http://localhost:8055/items/User
```

## 8. Käyttöoikeudet (Access Policies)
Demossa luotiin seuraava policy:

### Admin Full Access
- App Access: ON
- Admin Access: ON
- Kaikki oikeudet käytettävissä

Lisäksi:  
- “Public”-rooli jätettiin oletusarvoihin (ei muutoksia)

Tämä kokoonpano sopii demo- ja testiympäristöön.

## 9. Projektin käynnistäminen uudelleen
Kun haluat avata Directuksen uudelleen:
```
cd my-directus
npx directus start
```

## 10. Plussat ja miinukset

### Plussat:
- Ei vaadi backend-koodausta
- Käyttöönotto erittäin nopeaa (noin 5 min)
- REST & GraphQL API syntyy automaattisesti
- Selkeä ja moderni käyttöliittymä
- Laajennettavissa Extensions-toiminnolla
- Tukee kaikkia yleisiä tietokantoja

### Miinukset:
- Ei yhtä joustava kuin täysin koodipohjainen ratkaisu
- Isoissa projekteissa voi vaatia optimointia
- Joitakin edistyneitä ominaisuuksia on vain enterprise-versiossa

## 11. Yhteenveto
Directus on moderni, tehokas ja helppokäyttöinen Headless CMS. Se sopii erityisesti:
- nopeisiin prototyyppeihin
- demoihin
- pienten ja keskisuurten projektien ylläpitoon
- tilanteisiin, joissa halutaan hallintapaneeli ilman koodausta

Demossa esittelimme:
- Directuksen asennuksen
- User- ja Task-taulujen luonnin
- Relaatioiden määrittelyn
- Käyttöoikeuksien perustamisen
- API-kutsujen käytön
- Admin UI:n toiminnan

