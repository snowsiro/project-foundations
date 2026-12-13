---
paths:
  - "server/schema.sql"
  - "server/migrations/**"
---

# Database rules

- Change `schema.sql` (new and test databases) **and** add `migrations/NNNN_name.sql` (the live database). *Why: tests use one, production the other.*
- First line of a migration: date, reason, "not yet applied to production".
- Additive only: add tables, columns, indexes. Dropping or renaming is a separate plan Maya approves. *Why: a failed deploy rolls back the code, not the database.*
- A migration that reached production is never edited or renamed; fix it with a new number.
- Migrations run only from `npm run deploy`. Never `wrangler d1 execute --file` by hand against production. *Why: the migrations table then misses it and the next deploy fails.*
- `bookings.type` exists from day one (`class`, later maybe `private`, `workshop`). *Why: a second kind is then a value, not a migration.*
- Money in integer cents with a currency column. Times in UTC; the studio's time zone is a setting.
- Class-card balance changes only when attendance is marked, never on booking. *Why: booking and cancelling must not move the count.*

## Checks
- `server/test/migrations.test.js`: everything a migration creates exists in `schema.sql`.
