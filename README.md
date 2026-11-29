# Recipe REST API

Ett REST-API för att hantera recept, utvecklat som en del av laboration 2 i kursen Fullstack-utveckling med ramverk.

## Syfte / mål
Syftet med uppgiften har varit att träna på att läsa dokumentation för ramverk och
att använda ett ramverk för backend-utveckling. Målet har varit att skapa en REST-baserad webbtjänst med CRUD-funktionalitet (Create, Read, Update och Delete).

## Tekniker

- Node.js
- Hapi.js
- MongoDB Atlas
- Mongoose
- Joi
- dotenv

## Funktionalitet

API:et har stöd för CRUD-operationer för recept:

- Skapa ett nytt recept
- Hämta alla recept
- Hämta ett specifikt recept via ID
- Uppdatera ett befintligt recept
- Ta bort ett recept

Varje recept innehåller namn, tillagningstid, information om receptet är testat, tillagningsinstruktioner och en lista med ingredienser.

Joi används för att validera inkommande data när recept skapas och uppdateras.

## API-endpoints

API:et använder följande endpoints för att hantera recept:

| Metod | Endpoint | Beskrivning |
|---|---|---|
| GET | `/recipes` | Hämtar alla recept |
| GET | `/recipes/{id}` | Hämtar ett specifikt recept via ID |
| POST | `/recipes` | Skapar ett nytt recept |
| PUT | `/recipes/{id}` | Uppdaterar ett befintligt recept |
| DELETE | `/recipes/{id}` | Tar bort ett recept via ID |

Alla endpoints utgår från basadressen `http://localhost:3000`.

Vid POST skickas ett komplett recept som JSON i request body. Vid PUT kan ett eller flera fält uppdateras utan att hela receptet behöver skickas med.

## Exempel på API-anrop

### POST – Skapa ett recept

**Endpoint:** `POST /recipes`

Skicka ett JSON-objekt med receptets uppgifter:

```json
{
  "name": "Pannkakor",
  "cookTime": 25,
  "tested": true,
  "instructions": "Vispa ihop ingredienserna och stek pannkakorna.",
  "ingredients": [
    {
      "name": "Vetemjöl",
      "amount": 3,
      "unit": "dl"
    },
    {
      "name": "Mjölk",
      "amount": 6,
      "unit": "dl"
    }
  ]
}
```

Alla fält utom `tested` är obligatoriska. Om `tested` utelämnas sätts värdet automatiskt till `false`.

**Svar:** `201 Created` om receptet skapades.

### PUT – Uppdatera ett recept

**Endpoint:** `PUT /recipes/{id}`

Det går att uppdatera ett eller flera fält utan att skicka hela receptet.

Exempel:

```json
{
  "cookTime": 30,
  "tested": true
}
```

Endast de angivna fälten uppdateras. Övriga värden behålls.

**Svar:** `200 OK` om receptet uppdaterades.

## HTTP-statuskoder

| Statuskod | Beskrivning |
|---|---|
| `200 OK` | Begäran lyckades |
| `201 Created` | Ett nytt recept skapades |
| `400 Bad Request` | Ogiltiga uppgifter eller ogiltigt recept-ID |
| `404 Not Found` | Receptet kunde inte hittas |
| `500 Internal Server Error` | Ett oväntat serverfel inträffade |

## Installation och konfigurering

API:et körs lokalt med Node.js och använder MongoDB Atlas som databas.

### 1. Klona projektet

```bash
git clone https://github.com/fredrikastjernlof/REST-webbtj-nst-med-backend-ramverk.git
cd REST-webbtjanst
```

### 2. Installera beroenden

```bash
npm install
```

### 3. Konfigurera miljövariabler

Skapa en `.env`-fil i projektets rotmapp med följande variabler:

```env
PORT=3000
HOST=localhost
MONGO_URI=din_mongodb_anslutningsstrang
DB_NAME=din_databas
```

Fyll i dina egna anslutningsuppgifter till MongoDB Atlas.

### 4. Starta servern

```bash
npm run start
```

När servern har startat är API:et tillgängligt på:

`http://localhost:3000/recipes`

API:ets endpoints kan testas med valfri API-klient, exempelvis Bruno eller Thunder Client.

## Egna tankar

Jag valde att arbeta med Hapi.js eftersom det var det ramverk som kändes mest bekant och naturligt att arbeta med när jag jämförde olika alternativ.

Jag har tidigare arbetat med Express.js och upplevde att skillnaderna mellan ramverken inte var särskilt stora. Det gjorde att jag relativt snabbt kunde komma igång med Hapi.

Jag tycker att Hapi har varit trevligt att arbeta med och skulle gärna använda det igen i framtida projekt.