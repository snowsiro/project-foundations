# Choosing a stack

There is no default. **If the person already has a stack, use it** and skip the table: read its current
documentation and write its commands into `AGENTS.md`. Otherwise show this table in plain words, recommend
one with a one-line reason tied to their description, and let them choose. Free-tier limits change: check the provider's current pricing page
before promising anything.

| | A. Edge worker + SQLite | B. Hosted Postgres + Node server | C. Static site + hosted Postgres |
|---|---|---|---|
| Example | Cloudflare Workers + D1 (+ R2 for files, Durable Objects for live rooms) | Render/Fly/Railway running Node (Express) + Supabase Postgres | GitHub Pages / Cloudflare Pages + Supabase (auth, database, storage, edge functions) |
| Good for | Small to medium apps, bookings, internal tools, chat, anything that must answer fast everywhere | Apps with heavy server logic, background jobs, websockets, existing Node libraries | Brochure sites with a form, simple portals, admin pages, prototypes |
| Free tier sleeps? | No | The server often does (cold starts); the free database pauses after inactivity | The database pauses after inactivity |
| Login | Build it (phone/email + password, OAuth) or add a provider | Supabase Auth or your own | Supabase Auth |
| Watch out for | SQLite limits (one writer, no long transactions); test with the real Workers runtime | Paid plan needed for always-on; in-memory state breaks with 2+ instances | Every table needs row-level security, because the browser talks to the database directly |
| Tests | Vitest with the Workers pool, in-memory D1 | `node --test` or Vitest against a test database | Mostly browser tests; policies tested with SQL |

## When none of these fit

These rules were learned on the three stacks above. For the ones below, the design, security and workflow
rules still hold; check the platform's own documentation for the rest, and say that you did.

| They want | Look at | What changes in the files |
|---|---|---|
| A shop | a hosted shop (Shopify, WooCommerce and similar) before building one | no database or payment code; `AGENTS.md` covers theme, content, prices and who may change them |
| An app in the App Store / Play Store | a web app added to the home screen first; Expo (React Native) or Flutter if it needs the phone's hardware or the store | DESIGN.md in the platform's units, no CSS rules; releases go through store review, so "deploy" is a one-way door |
| A full-stack framework they know (Next.js, Rails, Django, Laravel…) | that framework, on a host it supports | its own migrations replace `schema.sql` + `migrations/`; keep "additive only". Check that the host fits the database: a SQLite file is lost on hosts without a permanent disk (most serverless ones), so use a hosted SQLite or Postgres there |
| No code at all (site builders, spreadsheets) | the tool they have | only `AGENTS.md`, `DESIGN.md` and `open-items.md`; no rule files, no hooks |

## Lessons per stack

**A. Edge worker + SQLite**
- Keep one `schema.sql` for new databases and numbered `migrations/` for the live one (see `data.md`). Apply migrations only from the deploy script so the migrations table stays in sync; applying a file by hand makes the next deploy try it again and fail.
- Before a migration, record a restore point (D1 offers time-travel bookmarks). Restoring the database also erases everything written after that point, so it is a human decision.
- A preview mode with fake data (`?mock=1`) lets every screen be shown before the server exists.
- Scheduled jobs (cron) are cheap; use them for reminders and cleanup instead of a separate server.

**B. Hosted Postgres + Node server**
- Connect through the provider's *session* pooler when the app uses sessions or prepared statements; a *transaction* pooler silently breaks them.
- Keep the instance count at 1 until rate limits, webhook de-duplication and live updates move out of process memory into a shared store. Write that down next to the instance count.
- Deploy only commits whose tests passed (most hosts can wait for CI checks), and run pending migrations as a pre-deploy step so a failed migration stops the deploy while the old version keeps serving.
- A health-check endpoint (`/api/health`) that touches the database.

**C. Static site + hosted Postgres**
- The public (anon) key is meant to be in the browser; the service-role key never is. Treat any leaked service-role key as compromised, and rotate it.
- Turn on row-level security for every table before the first real user, and write the policies down next to the table.
- With no build step, browsers and CDNs cache JS and CSS: add `?v=N` to each file's URL and raise it whenever the file changes, in every page that loads it.
- Edge functions hold the secrets (payment, email, file upload); the static pages never do.

**All stacks**
- A free database that pauses will take the site down the first morning nobody used it. Either pay, or add a scheduled keep-alive (a tiny query from a scheduled CI job) and write down that it exists.
- Keep a short `DEPLOY.md`: which secrets exist (names only), where they are set, and the one command that deploys.
