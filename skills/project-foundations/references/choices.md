# Making it theirs

The defaults in this skill are one way of working. The person decides how strict it is and which rules
they keep. Offer, recommend, record; never slip a rule in without showing it.

## Levels

Recommend one from the description, with the reason in a few words. If money, sensitive data or the
public's personal data is involved, recommend at least *standard* and say why; the person may still
choose *light*.

| | Light | Standard | Strict |
|---|---|---|---|
| Fits | one or two people, practice or private use | real customers use it | several people work on it, or money / sensitive data |
| Before building | one paragraph in `open-items.md` under "Plan" | a one-page PRD, then a mock-up with fake data | the same, and every open question answered first |
| How a change lands | saved straight to `main` after the check passes | branch → pull request → tests green → the person merges | the same, and the named approver approves every pull request |
| Deploy | when the person says so | after the merge, when the person says so | the named approver says so, and the pull request says how to undo it |
| Files | `AGENTS.md`, `CLAUDE.md`, `DESIGN.md`, `open-items.md`, `.gitignore`; a rule file only for a database or a pack you picked | everything in "What you produce" | everything, plus the approver's name in the pull-request template |
| `guard.mjs` | `PROTECT_MAIN = false` | `true` | `true` |

A level is a starting point, not a package. If someone wants light with one thing from standard, do that and
write it down ("light, but main only changes by pull request").

At *strict*, and whenever they ask for `main` to be protected or someone uses a tool without `guard.mjs`, also
tell the person how to make GitHub enforce it: repository → Settings → Rules →
Rulesets → New branch ruleset for `main`, with "Require a pull request before merging" and "Require
status checks to pass" (selectable once the test workflow has run). Some plans offer this only for public repositories; if the page says so, the
written rule and `guard.mjs` still apply.

## The four safety rules

They are in every setup, at every level:
- **Secret values are never written down**, only their names.
- **Steps that can't be undone wait for an explicit go-ahead.**
- **Approval is a person's own words or button**, never passed on by another AI.
- **Real customer data never goes into files, fake data or screenshots.**

The person can change the wording and who approves. If they ask to drop one, say in one line what can go
wrong, and drop it only if they then still say so themselves. Record it under "My setup". "The rest: no"
doesn't drop a safety rule; only naming it does.

## The rules to pick from

Show this list, in the person's language and plain words, with the four safety rules above it as "always
in". They answer with numbers to drop or change; "as recommended" keeps them all. Leave out what the
project or level can't use (no screens → no 9–13), but **never renumber**: a gap is fine, and "drop 8" then means
the same in every chat and file.

Working:
1. A plan before building: a paragraph (light) or a page (standard, strict)
2. A mock-up with fake data to try before the real feature (standard, strict)
3. Look for something that already exists before making it
4. Change only what was asked; mention the rest
5. Mark shortcuts in the code with when to revisit them
6. Help text, docs and rules change together with what they describe
7. Short answers with the reason; say so when something looks wrong
8. Decisions and open questions are kept in one file, never deleted

Screens:
9. Line icons, no emoji as icons
10. Colours from one list, always readable (4.5:1 contrast)
11. No text smaller than 12px
12. Little motion, never longer than 0.3 seconds
13. Works on a phone without sideways scrolling

Under the hood (say it in these words, not in technical ones):
14. Tests pass before a change counts as done; "it's live" only after looking at the live site
15. Changes to the database only add; removing something gets its own plan
16. Web basics: the server checks every request, sign-in attempts are limited, no scripts inside pages

The list holds the headlines; the rule files hold the details under them. In your closing message, name each rule
file with what it covers in a few words, so nothing in there is a surprise. At light, where there is no `server.md`, rule 16 is one line in `AGENTS.md`.

A dropped rule disappears everywhere it would have appeared: `AGENTS.md`, `DESIGN.md`, the rule files and
the pull-request template. A changed rule (say, "emoji are our brand") is written the person's way, with
*their* reason, and it beats the references of this skill. What takes over when one is dropped:
- **6:** its line in `AGENTS.md` goes, and "in the same change" everywhere else.
- **1:** no `docs/prd/`. Describe the feature in the chat and wait for a yes.
- **8:** no `open-items.md`. Open questions go under "Not decided yet" in `AGENTS.md`, changes to the setup under "My setup",
  and the light level's plan paragraph is agreed in the chat.
- **12:** no limits on size or time. Two things stay, because they protect people: the reduced-motion block, and
  nothing that flashes more than three times a second. Say so in one line.
- **14:** no test command or workflow to set up; say that nothing then catches a mistake before customers do.

## "My setup"

Write the answers at the top of `AGENTS.md`, right after the one-line description, so any later session
knows what was chosen and the person can change one line:

```
## My setup
- Level: standard (real customers book here)
- Approves: Maya
- Stack: Cloudflare Workers + D1
- Languages: English
- AI tools: Claude Code
- Packs: operations app, consumer app, payments
- Changed defaults: emoji allowed as icons (it's our brand)
- To change any of this, say "change my setup".
```

## Changing it later

When the person says "change my setup", "make it lighter", "we now have staff" or similar:
1. Read "My setup" and the files. Ask only about what changes.
2. List the files and lines that would change, old → new. Show rules the person wrote or edited
   themselves separately: those stay as they are unless the person names them.
3. After their yes, change only those lines, update "My setup", and add one dated line to "Decided" in
   `open-items.md` (if they keep one).
4. Run the check from step 5 of `SKILL.md`.

Going up a level adds what is missing (pull-request template, PRD for the *next* feature, `templates/test.yml`, the GitHub ruleset);
nothing already built has to be redone, and a rule they dropped stays dropped unless they
ask for it (mention once if the new level leans on it, such as 1 and 14). Going down removes steps, never the four safety rules.

## With a shared rules source

Some people keep one set of rules for all their AI tools (for example made with the `shared-ai-rules`
skill). Signs: `~/ai-rules/RULES.md` exists, or `~/.claude/CLAUDE.md` or `~/.codex/AGENTS.md` points to such a source.

Then don't write the same rule twice. Read the source first. In `AGENTS.md`, replace every rule it already
holds with one line at the top of "Always": "The shared rules come first: `<where they are>`. This file
holds only what is special to this project." Keep the project-specific form where it adds something (the
name of the deploy command, the paths). If a shared rule and a project rule contradict, ask which wins.

The four safety rules are the exception: keep them in the project's `AGENTS.md` too if anyone works on it without
the shared source (colleagues, cloud sessions, another tool), because for them it is the only copy.

If the person works with several AI tools and has no such source, mention `shared-ai-rules` once, in one line.
