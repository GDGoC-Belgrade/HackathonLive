# Seed podaci

## Pokretanje

```bash
npm run db:seed -- gamejam
npm run db:seed -- demo
```

Komanda `gamejam` koristi GameJam dataset, a `demo` demo dataset.

**Seed nikada ne pokreći nad produkcionom bazom.** Dev baza je zajednička;
za probu koristi zaseban Neon branch.

### Izbor baze

`npm run db:migrate` i `npm run db:seed` čitaju **samo `.env`**, dok
`npm run dev` i `npm run build` prvo čitaju `.env.local`. Da bi migracija ili
seed išli na drugu bazu (npr. Neon branch iz `.env.local`), env fajl se zadaje
eksplicitno; dotenv ne prepisuje već postavljenu `DATABASE_URL`:

```bash
node --env-file=.env.local node_modules/drizzle-kit/bin.cjs migrate
node --env-file=.env.local --import tsx db/seeds/runner.ts gamejam
```

## GameJam preduslov

Pre prvog GameJam seeda primeni REL-01 migraciju. Ona omogućava nullable
`quests.category` i dodaje devet vrednosti u `schedule_event_type` enum:
`check_in`, `entertainment`, `showcase`, `networking`, `lecture`, `break`,
`hackathon`, `food`, `presentation`.

## Ponašanje runnera

- Dataset sa statusom `active` postaje jedini aktivan hackathon; prethodno
  aktivni hackathon prelazi u `finished`. Zato seedovanje demo dataseta posle
  GameJam-a završava GameJam.
- Prazne liste se preskaču.
- Pri ponovnom seedu se quests, schedule events, lunch breaks i mentori za taj
  hackathon brišu i ubacuju iznova.
- Obaveštenja se nikada ne brišu. Ubacuju se samo ako naslov još ne postoji za
  taj hackathon.
- Pre bilo kakvog upisa runner proverava `googleFormUrl` svakog questa. Ako neki
  URL nije važeći, seed se prekida.

## Ručno dodavanje obaveštenja

Obavezna su polja `hackathon_id`, `title` i `message`. `id` se generiše
automatski; `type` podrazumevano ima vrednost `info`, a `created_at` se
automatski postavlja. `expires_at` je opcion.

Dozvoljeni tipovi su `info`, `warning` i `important`. Kolone `created_at` i
`expires_at` su `timestamptz`; pri unosu datuma isteka navedi vremensku zonu,
na primer `2026-12-05 18:00:00+01` za Beograd u decembru.

Id aktivnog hackathona se nalazi ovako:

```sql
SELECT id, name FROM hackathons WHERE status = 'active';
```

Primer unosa:

```sql
INSERT INTO announcements (hackathon_id, title, message, type, expires_at)
VALUES (1, 'Naslov', 'Tekst obaveštenja', 'important', '2026-12-05 18:00:00+01');
```

Vrednost `1` zameni id iz prethodnog upita. Obaveštenja kojima je `expires_at`
prošao se ne prikazuju. Početni ekran prikazuje 3 najnovija, a lista na
stranici sva aktivna, od najnovijeg ka najstarijem.

## Datoteke dataseta

GameJam dataset se nalazi u `db/seeds/datasets/gamejam/`:

- BE-01: `hackathon.ts`, `schedule-events.ts`, `lunch-breaks.ts`
- BE-02: `mentors.ts`
- BE-03: `quests.ts`, `announcements.ts`