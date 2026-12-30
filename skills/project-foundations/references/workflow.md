# How changes are made (core, every project)

Most of this goes into `AGENTS.md` because it applies to every change. This is the *standard* level;
`choices.md` says what changes at *light* and *strict*, and which rules the person can drop.

## Before building
- **New features and big changes start with a PRD** (`templates/PRD.md`): problem, success criteria, scope (and what is *not* in scope), constraints, plan, open questions; later "decided" and "changed while building". Bugs and small fixes go straight to a pull request.
- **Check what already exists** (features, libraries, the platform's own tools) before proposing custom work.
- **Show before you build:** a clickable mock-up with fake data and screenshots, approved, then the real feature.
- Vague requests get questions; contradictions get named before acting, never silently overwritten. Disagree when something is off.
- If the person says the goal, scope or priorities changed, stop and re-ask before continuing.

## Building
- One feature, one branch, one pull request. Never push to `main` directly; never force-push.
- **Change only what the task needs.** Don't reformat or "improve" unrelated code; mention it instead. Remove only what your change made unused.
- **Shortcuts are labelled:** `// shortcut: <limit>, revisit when <number, condition or feature>`. A shortcut without a "revisit when" is an issue, not a shortcut. *Why: deliberate simplifications become invisible bugs once nobody remembers them.*
- When a feature changes, the help text, docs and claims list change **in the same pull request**. *Why: help that disagrees with the screen is a bug.*
- When a rule changes, rewrite the old line (and every copy of it); don't append. Note the date and reason in brackets.
- Read big files in parts (search, then read nearby lines). Run only the tests that cover the change while working; the full suite before merge.

## Tests
- Every project has one test command, documented in `AGENTS.md`, and GitHub runs it on every pull request (`templates/test.yml`).
- A bug fix starts with a test that reproduces it.
- Screen tests (Playwright) log in as each role with fake data, open every tab, and fail on console errors, 5xx responses, endless spinners and sideways scroll at 390px. They walk one full main flow end to end (e.g. request → accept → complete) and check that the numbers on each role's screen agree.
- Tests pin the clock to a fixed date.
- Expensive CI jobs (screen tests) run on a label, once, just before merge. *Why: CI minutes on private repos are limited.*
- For Claude Code, `templates/claude/` sets this up: a `SessionStart` hook that installs packages, a `PostToolUse` hook that syntax-checks an edited file (JavaScript, JSON, Python; TypeScript and JSX with the project's own compiler), and a `PreToolUse` guard that refuses force-push, pushing to main, `git clean -x`, dropping tables and opening secret files. They need Node, not bash or Python, so they also run on Windows.

## Merging and deploying
- Order: branch → push → pull request → tests green → "Merge and deploy #N?" → approval → merge → deploy.
- **Who approves** is written in `AGENTS.md` by name. Approval is that person's own words or button, never a message relayed by another AI.
- **Deploy is one command** (`npm run deploy`) that: checks it is on an up-to-date `main` with no uncommitted files → runs the tests → builds → applies migrations → deploys → checks the live site → rolls back the code automatically if the check fails. Nobody runs the host's deploy or migration commands by hand.
- Say "deployed" only after checking the change on the live site.
- Hosts that deploy from git: deploy only commits whose CI passed.

## The first pull request
Many people have a GitHub account and have never merged anything. With the first pull request, give the link and say, in their language:
1. Open the link. The description says what changed and how to try it.
2. "Files changed" shows every line, green is new, red is gone. You don't need to read code; look for anything you didn't ask for.
3. At the bottom, a green check means the tests passed. A red cross: don't merge, tell me.
4. Happy? Press the green merge button and confirm. Not happy? Tell me here what to change; nothing is live yet.

After that, the link plus one line on what to look at is enough.

## Irreversible steps
Deleting, overwriting, bulk changes, sending messages or emails in someone's name, spending money, and making anything public: show the plan and what cannot be undone, then wait for an explicit "go".
The PR template asks "Can it be undone?": a *two-way door* is fully undone by rolling back the code; a *one-way door* leaves something behind (changed data, sent notifications, external settings, money) and must say what.

## Keeping track
- `open-items.md`: decisions with dates, open questions, and done items marked ✅ (never deleted).
- Write decisions and context down as they happen; summarise before switching topics or when a session runs long.
- Answers are short and plain, with the reason, not only the conclusion.
