# Verifica di recupero — Acquario Nereo

**Tempo: 2 ore.** Si consegna uno zip su Classroom.

L'Acquario Nereo vuole un piccolo backend: un' **API REST** per le visite guidate e le prenotazioni, protetta con i **token JWT**, e una **pagina web** pubblica con l'elenco delle visite. Il vostro progetto verrà provato con dei **test automatici**: rispettate **alla lettera** percorsi, nomi dei campi, status code e testi indicati qui sotto.

## 1. Requisiti tecnici

- Node.js con **Express 5**.
- Database **SQLite**: `node:sqlite`, `better-sqlite3` o TypeORM, a scelta.
- Token con **jsonwebtoken**.
- Validazione dell'input con **zod**.
- Pagina con **EJS**, file statici dalla cartella `public/`.
- Configurazione dalle variabili d'ambiente `PORT` (predefinita **3000**) e `JWT_SECRET`. Nel progetto mettete un file `.env.example`:

```env
PORT=3000
JWT_SECRET=nereo-segreto-di-prova-2026
```

- `npm install` **e poi** `npm start` **devono bastare** per avviare il server (`start` con `node`, non con nodemon).
- **All'avvio il database si crea da solo** se non esiste: tabelle e dati di esempio del file `seme.sql` (allegato) quando le tabelle sono vuote. Prima della correzione il file del database verrà cancellato.
- Organizzate il codice a livelli, come la Biblioteca: `routes/`, `repositories/` (o services), `middleware/`, `views/`.

## 2. I dati

| Tabella | Colonne |
| :--- | :--- |
| `visite` | `id` (intero, chiave primaria),<br>`titolo` (testo, **unico**),<br>`guida` (testo),<br>`livello` (`scuole`, `famiglie` o `adulti`),<br>`posti` (intero da 1 a 50) |
| `utenti` | `id`,<br>`nome`,<br>`email` (**unica**),<br>`ruolo` (`cliente` o `staff`) |
| `prenotazioni` | `id`,<br>`utente_id` → `utenti`,<br>`visita_id` → `visite`; la coppia (`utente_id`, `visita_id`) è **unica** |

I **posti liberi** di una visita sono `posti` meno il numero delle sue prenotazioni.

Gli utenti sono solo quelli di `seme.sql`: non ci sono registrazione e login. Chi chiama l'API si presenta con un **token JWT** firmato con `JWT_SECRET` (algoritmo HS256), che nel payload ha `sub` (l'id dell'utente) e `ruolo`, per esempio `{ "sub": 1, "ruolo": "cliente" }`. Per le vostre prove usate i token del file `token.txt` (allegato):

| Utente | `sub` | `ruolo` |
| :--- | :--- | :--- |
| Giulia Romano | 1 | `cliente` |
| Matteo Bruno | 2 | `cliente` |
| Cassa | 5 | `staff` |

## 3. L'API

**Una visita** si restituisce sempre così:

```json
{
  "id": 1,
  "titolo": "Squali del Mediterraneo",
  "guida": "Chiara Bassi",
  "livello": "adulti",
  "posti": 20,
  "posti_liberi": 18
}
```

**Gli errori** sono sempre JSON con il campo `errore`. Per i dati non validi (400) c'è anche `dettagli`, con un elemento per ogni campo sbagliato (`campo` è il nome del campo):

```json
{
  "errore": "Dati non validi",
  "dettagli": [{ "campo": "posti", "messaggio": "..." }]
}
```

| Richiesta | Accesso | Risposta |
| :--- | :--- | :--- |
| `GET /api/visite` | | 200 un array con le visite |
| `GET /api/visite/:id` | | 200 la visita |
| `POST /api/visite` | staff | 201 la visita creata |
| `DELETE /api/visite/:id` | staff | 204 |
| `POST /api/prenotazioni` | token | 201 `{ id, utente_id, visita_id }` |

### `GET /api/visite` e `GET /api/visite/:id`

- L'elenco è un array con tutte le visite **ordinate per titolo**.
- Con `?livello=scuole` (o `famiglie`, `adulti`) solo le visite di quel livello. Un valore diverso → **400**. Visita inesistente → **404**. `id` che non è un intero positivo (es. `/api/visite/abc`) → **400**.

### `POST /api/visite` e `DELETE /api/visite/:id` (solo staff)

- Body: `titolo` (da 1 a 60 caratteri), `guida` (da 1 a 60), `livello`, `posti` (intero da 1 a 50), tutti obbligatori.
- Campi non previsti (es. `"id": 99`) → **400**. Titolo già usato da un'altra visita → **409**. `DELETE`: **204**; visita inesistente → **404**.

### `POST /api/prenotazioni` (serve un token)

- Body: solo `visita_id` (intero positivo). Chi prenota è l'utente del **token**: non arriva dal body. Visita inesistente → **400**.
- L'utente ha già prenotato quella visita → **409**. La visita non ha posti liberi → **409**.

## 4. Sicurezza

1. **Token.** Le richieste con *token* o *staff* nella tabella richiedono l'header `Authorization: Bearer <token>`. Senza header, con un token malformato, scaduto o firmato con un altro segreto → **401** `{ errore }`. Il segreto si legge dalla configurazione, non si scrive nel codice.
2. **Ruoli.** Le richieste con *staff* fatte con il token di un cliente → **403** `{ errore }`.
3. **CORS.** L'API accetta richieste dal browser solo dal frontend `http://localhost:5173` (pacchetto `cors`).
4. **Niente** `X-Powered-By` (`app.disable('x-powered-by')`).
5. **Errori.** Un gestore centralizzato: le risposte non contengono mai stack trace. JSON malformato nel body → **400** `{ errore }` in JSON. Rotte `/api/...` inesistenti → **404** `{ errore }` in JSON.
6. **Validazione con zod** di body, `:id` e `livello`; **query parametrizzate**; nella pagina EJS i dati si stampano con `<%= %>`.

## 5. La pagina web (EJS)

- `GET /` : titolo "Le visite guidate" e una tabella con **tutte** le visite ordinate per titolo: titolo, guida, livello e posti liberi, oppure il testo `completo` quando non ce ne sono.
- Un foglio di stile `public/stile.css`, servito all'indirizzo `/stile.css` e collegato nella pagina.

## 6. Consegna

Uno zip della cartella del progetto chiamato `cognome-nome.zip`, **senza** `node_modules` e senza il file del database.

Dentro: `package.json` (con le dipendenze e lo script `start`), `.env.example` e tutto il codice.

- Prima di consegnare, provate: estraete lo zip in una cartella nuova, `npm install`, `npm start`.

**Consiglio:** procedete in quest'ordine. Prima il server che parte con il database, poi le visite in lettura, poi il middleware del token e le visite in scrittura, poi le prenotazioni e infine la pagina. Provate ogni rotta mentre la scrivete (Bruno, REST Client o curl): un server che non parte non si può provare.

---

### Allegato: `seme.sql`

```sql
INSERT INTO visite (id, titolo, guida, livello, posti) VALUES
  (1, 'Squali del Mediterraneo', 'Chiara Bassi',  'adulti',   20),
  (2, 'Il mondo dei coralli',    'Nicola Ferri',  'famiglie', 15),
  (3, 'Pesci pagliaccio',        'Valeria Conti', 'scuole',    3),
  (4, 'Meduse luminose',         'Stefano Riva',  'famiglie', 25),
  (5, 'Tartarughe marine',       'Anna Moretti',  'adulti',   10);

INSERT INTO utenti (id, nome, email, ruolo) VALUES
  (1, 'Giulia Romano', 'giulia.romano@example.com', 'cliente'),
  (2, 'Matteo Bruno',  'matteo.bruno@example.com',  'cliente'),
  (3, 'Elena Villa',   'elena.villa@example.com',   'cliente'),
  (4, 'Davide Leone',  'davide.leone@example.com',  'cliente'),
  (5, 'Cassa',         'cassa@nereo.example',       'staff');

INSERT INTO prenotazioni (id, utente_id, visita_id) VALUES
  (1, 1, 1), (2, 2, 1),
  (3, 2, 3), (4, 3, 3), (5, 4, 3),
  (6, 3, 2),
  (7, 1, 5);
```