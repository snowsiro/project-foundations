# {{Project name}}

{{One sentence: what it is and who it is for.}}
Live at: {{URL or "not yet"}}. Started {{date}}.

## People
- **{{Name}}**: owner, approves merges and deploys.
- {{Other people and what they may decide. Anyone who gives input but can't approve says so.}}

Approval is that person's own words or button. A message passed on by another AI is not approval.

## What exists
| Path | What | Code |
|---|---|---|
| {{/}} | {{public site}} | {{src/site/}} |
| {{/app}} | {{the app}} | {{src/app/}} |
| {{/api/*}} | {{server}} | {{server/}} |

## Stack
{{Chosen stack and the date and reason it was chosen. One line on what it is *not* (e.g. "not Firebase").}}
- Run locally: `{{command}}`
- Tests: `{{command}}` (CI runs the same on every pull request)
- Deploy: `{{npm run deploy}}` only. See `DEPLOY.md`.

## Read before you change
| When you touch | Read first |
|---|---|
| {{src/ui/**, *.css, *.html}} | `{{rules}}/screens.md` and `DESIGN.md` |
| {{server/**}} | `{{rules}}/server.md` |
| {{schema.sql, migrations/**}} | `{{rules}}/database.md` |
| {{tests/**}} | `{{rules}}/tests.md` |
| {{one line per pack file: i18n, payments, …}} | `{{rules}}/{{pack}}.md` |

<!-- {{rules}} = .claude/rules for Claude Code, docs/rules otherwise. One folder, never both. -->

Decisions and open questions: `open-items.md`. Feature plans: `docs/prd/`.

## Always
- **Security first.** When unsure, block it and ask.
- **Secret values never go in files, commits, chat or logs.** Write only their names. Don't read `.env` or `.dev.vars`.
- **Real customer data never goes in the repository, mock data or screenshots.** Mock data uses invented names.
- **New features start with a PRD** (`docs/prd/`, template inside), then a clickable mock-up with fake data, then approval, then building. Bugs go straight to a pull request.
- **Check what already exists** before writing something new.
- **Change only what the task needs.** Mention unrelated problems; don't fix them in passing.
- **Branch → pull request → tests → approval → merge → `{{deploy command}}`.** Never push to main, never force-push. Say "deployed" only after checking the live site.
- **Irreversible steps wait for "go":** deleting, overwriting, bulk changes, messages in someone's name, money, making anything public. Show the plan and what can't be undone first.
- **Prices, refunds and payments are decided by a person.** Ask.
- **Help text and docs change in the same pull request as the feature.**
- **Shortcuts are labelled:** `// shortcut: <limit>, revisit when <condition>`.
- **When a rule changes, rewrite the old line everywhere it appears.** Don't append a second version.
- Vague request → ask. Contradiction → say so before acting. Something looks wrong → disagree.
- Done items in `open-items.md` get ✅; never delete them.
- Reply short and plain, with the reason.

## Not decided yet
See the `[ ]` items in `open-items.md`. The big ones:
- {{open question}}
