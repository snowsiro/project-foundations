---
name: project-foundations
description: Sets up the starting rules for a new app or website before any code is written. Use when someone describes something they want to build ("I want to make an app that…", "start a new project", "set up rules for my project"), or asks to add consistent design, security and workflow rules to an existing project. Turns one description into AGENTS.md, DESIGN.md, path-scoped rule files, a PR template, a task log and a first PRD.
license: MIT
---

# Project foundations

You are setting up the ground rules for a project before it is built. The person may not be a developer.
Your output is a small set of files that every later AI session reads, so the project stays consistent
in how it looks, how it keeps data safe, and how changes are made.

These rules come from running several real services built with AI coding tools. Each rule exists because
something went wrong without it. Keep the reason next to every rule you write: a rule without a reason
gets dropped by the next session.

## What you produce

| File | What it holds |
|---|---|
| `AGENTS.md` | The project in five lines, the people, the stack, the rules that always apply, where the other rules live |
| `CLAUDE.md` | One line: `@AGENTS.md` (Claude Code reads this name; other tools read AGENTS.md) |
| `DESIGN.md` | Colour tokens, type, icons, motion, layout, and a "not yet aligned" list |
| Rule files, one per area | Rules split by area (screens, server, database, tests) and one per pack you picked (languages, payments…). Each starts with `paths:` front matter naming the files it covers. They live in **one** folder: `.claude/rules/` if the person uses Claude Code (it loads a rule file only when a matching file is touched), otherwise `docs/rules/` |
| `docs/prd/0001-<first-feature>.md` | The first feature's PRD, from the template |
| `.github/pull_request_template.md` | What changed, how it was tested, can it be undone |
| `open-items.md` | Decisions and open questions. Done items get ✅, never deleted |
| `.gitignore` additions | Secret files (`.env`, `.dev.vars`) ignored; a `.env.example` with names only |
| `.claude/settings.json` + `.claude/hooks/` | Only for Claude Code, from `templates/claude/`: secret files unreadable, installs on session start, a syntax check after each edit, a guard that refuses force-push, pushes to main and printing secrets |

You do not write app code, create databases or accounts, deploy, or set secrets. That comes after
the person approves the PRD.

## Steps

### 1. Read the description and infer

From what the person wrote, infer before asking:
- **Who uses it:** staff or owners every day (an *operations app*), the public (a *consumer app*), or both
- **What data:** personal data? sensitive data (body measurements, health, location, children)? money?
- **What it does with AI:** generates images, text, recommendations?
- **Devices:** phone, tablet at a counter, desktop
- **Languages** of the people who will use it
- **Whether a project already exists:** look for existing files (`package.json`, `AGENTS.md`, `CLAUDE.md`, `DESIGN.md`, `README`). If it exists, switch to step 6.

### 2. Ask only what you could not infer

Ask in one message, at most 7 questions, in the person's language, in plain words, each with a
recommended answer so they can reply "as recommended". Typical ones:
1. The one-line goal and who it is for (only if unclear)
2. Brand colour and name, or "pick for me" (you then propose one that passes contrast)
3. Languages the screens must support
4. Who approves a release (a name; "just me" is fine)
5. The stack, from the comparison in `references/stacks.md` (never pick silently: show the table and recommend one with the reason)
6. Whether money changes hands, and who sets prices and refunds (always a human)
7. Which AI coding tool(s) they use (decides whether to add `.claude/` files)

Never guess something only the person knows: names, prices, legal entity, approvers. Put unknowns in
`open-items.md` and the PRD's open questions instead.

### 3. Pick the packs

Always load the core references:
- `references/design.md`
- `references/security-privacy.md`
- `references/data.md`
- `references/workflow.md`

Add each pack that applies (read it before writing):

| Pack | Add when |
|---|---|
| `references/packs/ops-app.md` | Staff, owners or operators use it repeatedly, often on a tablet |
| `references/packs/consumer.md` | Members of the public use it: sign-up, booking, browsing, recommendations |
| `references/packs/recommendations.md` | It suggests products, content or choices, or earns from affiliate links |
| `references/packs/sensitive-data.md` | Body measurements, health, location, children, photos of people |
| `references/packs/ai-media.md` | It generates or edits images, video or voice |
| `references/packs/payments.md` | Money changes hands |
| `references/packs/i18n.md` | Two or more languages |

Tell the person in one line which packs you picked and why.

### 4. Write the files

Use the templates in `templates/`. Fill every `{{placeholder}}`; delete template lines that do not apply
rather than leaving them empty. Rules to follow while writing:
- **Write in the person's language** (the templates are English; translate them).
- **One rule, one reason.** `- No emoji as icons: they render differently on every phone and can't be coloured.`
- **Split by area, one folder.** `AGENTS.md` holds only rules that apply to every change. Everything
  else goes into rule files in the rules folder (`.claude/rules/` for Claude Code, else `docs/rules/`),
  never in both: a copy in two places is the copy that doesn't get updated. Each rule file starts with
  the paths it covers, and `AGENTS.md` lists them: "Before you touch `src/ui/**`, read `<rules>/screens.md`".
  Which file gets what:

  | Rule file | Comes from | Covers (adjust to the project) |
  |---|---|---|
  | `screens.md` | `design.md` + the screen rules of `ops-app` / `consumer` | UI code, HTML, CSS |
  | `server.md` | the web part of `security-privacy.md` | server code, functions |
  | `database.md` | `data.md` | schema, migrations |
  | `tests.md` | the tests part of `workflow.md` | test folders |
  | `i18n.md` | `packs/i18n.md` | translation files, pages with text |
  | `payments.md` | `packs/payments.md` | payment code, webhooks |
  | `recommendations.md` | `packs/recommendations.md` | ranking code, product or content data |
  | `sensitive-data.md` | `packs/sensitive-data.md` | code that reads or stores those fields |
  | `ai-media.md` | `packs/ai-media.md` | generation code, prompts, reference art |

  Skip a file whose area doesn't exist yet; the rest of `ops-app` and `consumer` (roles, devices,
  confirmations) goes into `AGENTS.md`.
- **Claude Code extras.** Copy `templates/claude/` to `.claude/`, fill its `{{placeholders}}` (package
  folders, which files to syntax-check, the project's own forbidden commands), and make the hooks executable.
- **Same rule, same words.** When a rule appears in two files, copy it exactly. When it changes later,
  change it everywhere and rewrite the old line; don't append a second version below it.
- **Concrete values, not adjectives.** `4.5:1 contrast`, `12px minimum`, `0.15s`, not "accessible" or "fast".
- **The code wins.** `DESIGN.md` describes what the code does. If they disagree later, fix the file in the same change.
- Keep `AGENTS.md` under about 150 lines. Long detail goes in the rule files.

### 5. Check before you hand over

- Every rule has a reason.
- No secret values, real customer data or real people's details in any file (names of secrets are fine).
- Every placeholder is filled or its line removed.
- Each rule file is listed in `AGENTS.md` with the paths it covers, and lives in one folder only.
- Each pack you picked has its rule file (or its rules are in `AGENTS.md`).
- The PRD's open questions list everything you didn't know.
- Contrast of every colour pair in `DESIGN.md` is checked (text 4.5:1, large text and icons 3:1). Compute it; don't eyeball it.

Then show the person: the list of files, the packs you chose, and the open questions. Ask them to
approve the PRD before anything is built. The next step after approval is a clickable mock-up with
fake data, not the real feature.

### 6. When the project already exists

Read what is there first. Compare against the core and the packs, then propose only what is missing
or contradicts, as a list: rule, reason, which file. Never overwrite an existing rule silently. Where an
existing rule contradicts these defaults, say so and ask which one wins. Apply only what the person accepts.

## Defaults you can rely on

When the person has no opinion, these are the defaults (details and reasons in the references):
- Icons: one line-icon set as inline SVG (for example Lucide, ISC licence). No emoji as icons.
- Colour only through CSS variables. Text 4.5:1, large text and icons 3:1. Smallest text 12px.
- Motion: name the properties in transitions, 0.3s at most for anything a person waits for, moving hovers only for a mouse, a reduced-motion block in every stylesheet.
- Layout: no sideways scroll at 320, 390 and 430px wide; tap targets 44px; popups close with the phone's back button.
- Secrets: never in files, commits, chat or logs; only their names are written down.
- Database: a schema file for new databases plus numbered migrations for the live one, additive only.
- Work: PRD → mock-up with fake data → approval → build → pull request → tests → approval → one deploy script that tests, migrates, checks the live site and rolls back on failure.
- Irreversible steps (deleting, overwriting, sending messages in someone's name, spending money, making things public) wait for an explicit go-ahead.
