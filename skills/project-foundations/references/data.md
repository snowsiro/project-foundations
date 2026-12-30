# Data and migrations (core, every project with a database)

Write these into the rules folder's `database.md`, covering the schema and migration paths.

- **Two files change together:** `schema.sql` (creates a new, empty database: tests, local dev) and `migrations/NNNN_name.sql` (changes the live database once). *Why: tests run on the schema; production runs on migrations. If only one changes, tests pass and production breaks.*
- A test checks that every table, column and index a migration creates also exists in `schema.sql`.
- Number migrations in order (`0001_`, `0002_`…). The first line of each file: date, reason, and "not yet applied to production".
- **Additive only by default:** add tables, columns, indexes. *Why: if a deploy fails, the code rolls back but the database doesn't, so the old code must still work with the new database.*
- Dropping, renaming, or making a column NOT NULL is a separate plan with its own approval, done in steps (add new → copy → switch code → remove old later).
- **A migration that reached production is never edited or renamed.** Fix it with a new number. *Why: the migrations table matches by file name.*
- Migrations run only from the deploy script, never by hand against production.
- Record a restore point before migrating production; restoring is a human decision because it also erases newer data.
- Every record that matters carries `created_at`; things that change carry `updated_at`; things that get "deleted" by users usually carry `deleted_at` instead. Personal data is the exception in the end: when its retention period is over or the account is deleted, it is really erased.
- Store the *kind* of a thing from day one (`bookings.type = 'pt' | 'group' | 'trial'`), even if there is only one kind now. *Why: adding a second kind later is then a value, not a migration.*
- Money is stored as integer minor units (cents) with a currency code, never as floats.
- Times are stored in UTC; the venue's or user's time zone is stored separately and applied on display. Tests pin "now" to a fixed time so dates don't drift.
- Seed data for local dev and screenshots is fake and checked in (`seed.sql` or `npm run seed`).
- When two devices can edit the same thing, decide in the PRD what happens when both save (last write wins, or reject the stale one). *Why: a late-arriving change silently overwrites another device's change otherwise.*
