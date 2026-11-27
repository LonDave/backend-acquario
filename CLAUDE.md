# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

A timed school exercise ("Verifica di recupero — Acquario Nereo"): an Express 5 REST API + EJS page for guided aquarium tours and bookings. **[acquario.md](acquario.md) is the authoritative spec** and the project is graded by automated tests, so paths, field names, status codes and error texts must match it *exactly*. Re-read the relevant section of acquario.md before implementing or changing any route.

The project is in an early stage: only the TypeORM entity schemas in `models/` and `seeds/seme.sql` exist; `server.js` (the `main`/`start` entry) does not exist yet.

## Commands

- `npm install` then `npm start` (`node server.js`) — these two alone must be enough to start the server (no nodemon, no build step, no manual DB setup).
- No test suite or linter is configured. Test routes manually with curl/REST Client using the JWTs in `token.txt` (users 1 and 2 = `cliente`, user 5 = `staff`).

## Stack and constraints

- CommonJS (`require`), Express 5, SQLite via **TypeORM + better-sqlite3** (`EntitySchema` style, not decorators), `jsonwebtoken` (HS256), `zod` v4, EJS, `cors`.
- CORS: allow only origin `http://localhost:5173`.
- Config from env via `dotenv`: `PORT` (default 3000), `JWT_SECRET` (never hardcode). `.env.example` must stay in the project.
- On startup the DB must create itself if missing and run `seeds/seme.sql` when tables are empty (the DB file is deleted before grading). The seed inserts explicit ids.
- Layered structure expected: routes → controllers → services/repositories, plus middleware and views.
- Delivery is a zip without `node_modules` and without the DB file.

## Key spec rules (summary — see acquario.md for full detail)

- Visit response shape always includes computed `posti_liberi` = `posti` − count of its `prenotazioni`. Lists ordered by `titolo`.
- Errors are always JSON `{ errore }`; validation (400) adds `dettagli: [{ campo, messaggio }]`, one entry per invalid field. Zod schemas must be strict (unknown fields like `id` → 400).
- Auth: `Authorization: Bearer <token>`, payload `{ sub, ruolo }`. Missing/invalid/expired → 401; cliente on staff route → 403. The booking user comes from `sub`, never from the body.
- `POST /api/prenotazioni`: nonexistent visit → 400 (not 404); duplicate booking or no free seats → 409.
- Centralized error handler, no stack traces; malformed JSON body → 400 JSON; unknown `/api/...` → 404 JSON; `app.disable('x-powered-by')`.
- `GET /` renders "Le visite guidate" table (shows `completo` when no free seats), escaped with `<%= %>`; `public/stile.css` served at `/stile.css`.

## Models

`models/*.model.js` export `VisitaSchema`, `UtenteSchema`, `PrenotazioneSchema` (tables `visite`, `utenti`, `prenotazioni`). In `Prenotazione`, the many-to-one relations are named `utenti`/`visite` (inverse sides of the `prenotazioni` one-to-many on Utente/Visita), with join columns `utente_id`/`visita_id` and a unique constraint on that pair. Value constraints (`livello` enum, `posti` 1–50, `ruolo` enum) are not enforced in the schemas — they are enforced via zod.
