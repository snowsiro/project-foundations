---
name: project-foundations
description: Sets up the starting rules for a new app or website before any code is written, as strict or as light as the person wants. Use when someone describes something they want to build ("I want to make an app that…", "start a new project", "set up rules for my project"), asks to add consistent design, security and workflow rules to an existing project, or wants to change that setup later ("change my setup", "make the rules lighter"). Turns one description into AGENTS.md, DESIGN.md, path-scoped rule files, a PR template, a task log and a first plan.
license: MIT
compatibility: Works with any agent that reads SKILL.md. Assumes git and a GitHub account. The check script and the Claude Code hooks need Node 20 or newer.
---

# Project foundations

You are setting up the ground rules for a project before it is built. The person may not be a developer.
Your output is a small set of files that every later AI session reads, so the project stays consistent
in how it looks, how it keeps data safe, and how changes are made.

The defaults come from running several real services built with AI coding tools: each rule exists because
something went wrong without it. They are still only defaults. **The person's own way of working wins**:
they choose how strict the setup is and which rules they keep, and can change it later
(`references/choices.md`, read it first). Keep the reason next to every rule you write: a rule without a
reason gets dropped by the next session.

## What you produce

| File | What it holds |
|---|---|
| `AGENTS.md` | The project in a few lines, "My setup" (what the person chose), the people, the stack, the rules that always apply, where the other rules live |
| `CLAUDE.md` | One line: `@AGENTS.md` (so every version of Claude Code reads it; other tools read AGENTS.md) |
| `DESIGN.md` | Colour tokens, type, icons, motion, layout, and a "not yet aligned" list |
| Rule files, one per area | Rules split by area (screens, server, database, tests) and one per pack you picked (languages, payments…). Each starts with `paths:` front matter naming the files it covers. They live in **one** folder: `.claude/rules/` if the person uses Claude Code (it loads a rule file only when a matching file is touched), otherwise `docs/rules/` |
| `docs/prd/0001-<first-feature>.md` | The first feature's PRD, from the template (light level: a paragraph in `open-items.md` instead) |
| `.github/pull_request_template.md` | What changed, how it was tested, can it be undone (not at the light level) |
| `open-items.md` | Decisions and open questions. Done items get ✅, never deleted |
| `.gitignore` additions | Secret files (`.env`, `.dev.vars`) ignored; a `.env.example` with names only, once there are secrets |
| `.claude/settings.json` + `.claude/hooks/` | Only for Claude Code, from `templates/claude/`: secret files unreadable, installs on session start, a syntax check after each edit, a guard that refuses force-push, pushes to main and opening secrets |

You do not write app code, create databases or accounts, deploy, or set secrets. That comes after
the person approves the plan.

## Steps

### 1. Read the description and infer

From what the person wrote and what you can see, infer before asking:
- **Who uses it:** staff or owners every day (an *operations app*), the public (a *consumer app*), both, or only the person
- **What data:** personal data? sensitive data (body measurements, health, location, children)? money?
- **What it does with AI:** generates images, text, recommendations?
- **Devices:** phone, tablet at a counter, desktop
- **Languages** of the people who will use it (default: the language the person writes in)
- **The AI tool:** the one you are running in. Ask about others only if the person mentioned more than one.
- **Who approves:** the person you are talking to, unless they named someone else. If you don't know their name, write "the owner" and add the name to the open questions.
- **Whether a project already exists:** look for existing files (`package.json`, `AGENTS.md`, `CLAUDE.md`, `DESIGN.md`, `README`). If it exists, go to step 6. A bare starter (what `create-next-app` or similar leaves, nothing of their own yet) is a new project whose stack is already chosen: stay here. If `AGENTS.md` has "My setup", go to "Changing it later" in `references/choices.md`.
- **Whether a shared rules source exists:** see the end of `references/choices.md`.

### 2. Ask at most four questions, in one message

Start with one or two lines saying what you understood, so a wrong guess is caught now. Then ask, in the
person's language and in plain words, each with a recommended answer. Letter the questions, so that numbers always
mean rules from the list:
- **A. How strict?** (If they already said, confirm it instead of asking.) Light, standard or strict, one line each, and which you recommend for them (`references/choices.md`)
- **B. Name and colour?** Or "pick for me" (you then propose a colour that is readable)
- **C. What to build it with?** The comparison from `references/stacks.md`, short. Skip this if they named a stack. Never pick silently; "whatever is easiest" means your recommendation, with the reason
- **D. Any default rules to drop or change?** The numbered list from `references/choices.md`

End with: "If it all looks good, just answer 'as recommended'." That answer must be enough to finish.

Add a question only when the project needs it: more than one language likely, or money changes hands (who
sets prices and refunds). Everything else you don't know goes into `open-items.md` and the plan's open
questions. Never guess something only the person knows: names, prices, legal entity, approvers.

Don't use words like PRD, stack, migration, token or CI with someone who hasn't used them; say what they mean.

### 3. Pick the packs

Always load the core references:
- `references/design.md` (unless there are no screens)
- `references/security-privacy.md`
- `references/data.md` (if there is a database)
- `references/workflow.md`

Add each pack that applies (read it before writing):

| Pack | Add when |
|---|---|
| `references/packs/ops-app.md` | Staff, owners or operators use it repeatedly, often on a tablet |
| `references/packs/consumer.md` | Members of the public use it: sign-up, booking, browsing, recommendations |
| `references/packs/recommendations.md` | It suggests products, content or choices, or earns from affiliate links |
| `references/packs/sensitive-data.md` | Body measurements, health or fitness, location, children, photos of people |
| `references/packs/ai-media.md` | It generates or edits images, video or voice |
| `references/packs/payments.md` | Money changes hands |
| `references/packs/i18n.md` | Two or more languages |

Tell the person in one line which packs you picked and why.

### 4. Write the files

Use the templates in `templates/`. Fill every `{{placeholder}}`; delete template lines that do not apply
rather than leaving them empty. Lines marked `{{light: …}}`, `{{standard, strict: …}}` or `{{payments: …}}`
are kept only for that level or pack, without the marker. Rules to follow while writing:
- **The person's choices come first.** A rule they dropped appears nowhere; a rule they changed is written their way with their reason. Record both under "My setup".
- **Only as many files as the level needs** (the "Files" row in `references/choices.md`).
- **Write in the person's language** (the templates are English; translate them, also "Why").
- **One rule, one reason**, at the end in italics: `- No emoji as icons. *Why: they render differently on every phone and can't be coloured.*`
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

  In a new project, write the files for the areas the first plan has, with the folders the chosen stack
  normally uses. Skip an area it won't have (no database → no `database.md`), and don't list it. The rest of `ops-app` and `consumer` (roles,
  devices, confirmations) goes into `AGENTS.md` or the first plan.
- **Claude Code extras.** Copy `templates/claude/` to `.claude/` as it is; nothing needs filling in. (If they want
  only the protection, leave out `session-start.mjs` and `post-edit-check.mjs` and their entries in `settings.json`.) In
  `hooks/guard.mjs` set `PROTECT_MAIN` for the level and add the project's own forbidden commands (for
  example the host's raw deploy command) to `EXTRA`. The hooks need Node: run `node --version`, and if it's
  missing, say that the hooks stay off until Node is installed. Other tools (Codex, Cursor, Gemini) don't run
  these hooks: if anyone on the project uses one, say that there the rules are only written, and offer the GitHub
  ruleset from `references/choices.md`.
- **Names for `.env.example`** come from the code (`process.env.…`) or the person, never from opening `.env`.
- **Tests on GitHub** (standard, strict). Once there is a test command, copy `templates/test.yml` to
  `.github/workflows/test.yml` and fill it in. Before that, make it part of the first plan.
- **Same rule, same words.** When a rule appears in two files, copy it exactly. When it changes later,
  change it everywhere and rewrite the old line; don't append a second version below it.
- **Concrete values, not adjectives.** `4.5:1 contrast`, `12px minimum`, `0.15s`, not "accessible" or "fast".
- **The code wins.** `DESIGN.md` describes what the code does. If they disagree later, fix the file in the same change.
- Keep `AGENTS.md` under about 150 lines. Long detail goes in the rule files.

### 5. Check before you hand over

Run `node <this skill's folder>/scripts/check-foundations.mjs <project folder>` and fix what it reports. It
checks placeholders, secrets, reasons in `AGENTS.md`, rule files that are missing or unlisted, and computes the contrast
of the colours in `DESIGN.md`. Without Node, go through the same points by hand and compute the contrast
yourself (text 4.5:1, large text and icons 3:1). Then look at what a script can't see:
- No real customer data or real people's details in any file.
- "My setup" says what the person chose, and nothing they dropped came back.
- Each pack you picked has its rule file (or its rules are in `AGENTS.md`).
- Rules in the rule files that guard against something have their reason too.
- The open questions list everything you didn't know.

Then show the person, short and in plain words: what was set up, the packs, the open questions, and that
"change my setup" changes any of it later. Ask them to approve the plan before anything is built. The next
step after approval is a mock-up with fake data to try, not the real feature (at the light level: the
smallest version that works).

**Saving it.** Say where the files will go and wait for their yes; nothing reaches GitHub before that. That is a
different yes from the one to the plan: ask for the save first, then for the plan, never both in one question. If git
doesn't know who they are yet, set their name and GitHub's no-reply address for this project only.
- **No repository on GitHub yet:** after their yes, `gh repo create <name> --private --source . --push`, or they
  create it (github.com → + → New repository → Private) and give you the address.
- **The repository is empty:** commit the setup files and push them to `main`. This first save is the one
  exception to "never push to main": without a `main` there is nothing to open a pull request against
  (`guard.mjs` allows exactly this one).
- **It already has a `main`:** light saves to `main`; standard and strict open a pull request, their first one to
  merge ("The first pull request" in `references/workflow.md`).

### 6. When the project already exists

Read what is there first, and what they already said about how they want to work. Ask only the strictness question, and recommend the level that matches how they
already work; if none does, take the nearest and write the difference ("light, and Pascal reviews afterwards"). Compare what exists against the core and the packs, then propose only what is missing
or contradicts, as a list: rule, reason, which file, with the numbers from
`references/choices.md` (letters for anything without a number there, such as `.gitignore` or the hooks). They answer with the numbers they want. Never
overwrite an existing rule silently. Where an existing rule contradicts these defaults, say so and ask
which one wins; recommend theirs unless it touches one of the four safety rules. Apply only what they accept,
and add "My setup" to `AGENTS.md` (or to `CLAUDE.md`, if that is the file they use). If the check then asks for a
reason on a rule they wrote themselves, offer one; don't rewrite their rule.

## Defaults you can rely on

When the person has no opinion, these are the defaults (details and reasons in the references):
- Icons: one line-icon set as inline SVG (for example Lucide, ISC licence). No emoji as icons.
- Colour only through CSS variables. Text 4.5:1, large text and icons 3:1. Smallest text 12px.
- Motion: name the properties in transitions, 0.3s at most for anything a person waits for, moving hovers only for a mouse, a reduced-motion block in every stylesheet.
- Layout: no sideways scroll at 320, 390 and 430px wide; tap targets 44px; popups close with the phone's back button.
- Secrets: never in files, commits, chat or logs; only their names are written down.
- Database: a schema file for new databases plus numbered migrations for the live one, additive only.
- Work (standard level): plan → mock-up with fake data → approval → build → pull request → tests → approval → one deploy script that tests, migrates, checks the live site and rolls back on failure.
- Irreversible steps (deleting, overwriting, sending messages in someone's name, spending money, making things public) wait for an explicit go-ahead.
