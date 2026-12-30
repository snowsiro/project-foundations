# project-foundations

**Describe what you want to build. Get the rules that keep it consistent and safe from day one, as strict or as light as you like.**

[한국어](README.ko.md)

An [Agent Skill](https://agentskills.io) for AI coding tools (Claude Code, Codex, Cursor, Gemini CLI and
others that read `SKILL.md`). Before any code is written, it turns one paragraph like

> "I run a neighbourhood book club. I want a page where people see the next meetings, sign up on their
> phone, get book suggestions, and where I can make a poster for each meeting."

into the files every later AI session reads:

- `AGENTS.md`: the project, **your setup** (what you chose), the people who approve things, the stack, and the rules that always apply
- `DESIGN.md`: colour tokens with checked contrast, type, icons, motion, layout
- rule files, one per area (screens, server, database, tests) and one per pack (languages, payments…), each read only when its files are touched: in `.claude/rules/` for Claude Code, `docs/rules/` otherwise
- for Claude Code: `.claude/settings.json` and hooks that keep secret files unreadable, check syntax after each edit, and refuse force-push or pushing to main (they need Node, and also run on Windows)
- `docs/prd/0001-….md`: the first feature's plan, with open questions instead of guesses
- a pull-request template, an `open-items.md` decision log, and settings that keep secrets out of reach

It does not write your app. It sets the ground the app is built on, so the tenth screen looks like the
first one, keys don't end up in git, and a database change doesn't take the site down.

## Where the rules come from

They come from building and running several real services with AI coding tools ("vibe coding"):
booking and operations apps, ordering apps, public websites, chat. Every rule exists because something
went wrong without it, and every rule carries its reason, so you can decide when it doesn't apply to you.

## How it works

1. **Reads your description** and works out who uses it, what data it holds, whether money or AI images are involved.
2. **Asks four questions**, each with a recommended answer: how strict, name and colour, what to build it with, and which default rules to drop or change. Answering "as recommended" is enough. (Money or several languages add one question each.)
3. **Sets the level you picked:**

   | | Light | Standard | Strict |
   |---|---|---|---|
   | Fits | one person, practice or private | real customers use it | a team, money or sensitive data |
   | Before building | one paragraph | one page and a mock-up | the same, every question answered |
   | A change lands | straight on `main` | pull request, tests | pull request, tests, named approver |

   Four safety rules are in every level: no secret values written down, a go-ahead before anything that can't be undone, approval only from a person, no real customer data in files.
4. **Adds the core rules** you kept, plus the packs your project needs:

   | Pack | For |
   |---|---|
   | Operations app | tools staff use all day, often on a tablet |
   | Consumer app | anything the public signs up for or books |
   | Recommendations | suggesting products or content, affiliate links |
   | Sensitive data | body measurements, health, location, photos of people |
   | AI media | generated images, video or voice |
   | Payments | money changing hands |
   | Several languages | two or more languages |

5. **Writes the files** in your language, checks them (contrast computed, no secrets, every rule has a reason), and asks you to approve the first plan before anything is built.

On an existing project it only proposes what's missing and never overwrites your rules.

**Changed your mind?** Say "change my setup" ("make it lighter", "we have staff now"). It shows which lines
would change, and leaves the rules you wrote yourself alone.

If you use several AI tools, [shared-ai-rules](https://github.com/snowsiro/shared-ai-rules) keeps one set of
rules for all of them; this skill then points to it instead of repeating it.

## Install

You need a GitHub account and git. The check script and the Claude Code hooks need [Node](https://nodejs.org) 20 or newer.

With the [skills CLI](https://github.com/vercel-labs/skills), for whichever agents you use:

```sh
npx skills add snowsiro/project-foundations
```

Or copy the folder yourself. For Claude Code:

```sh
git clone https://github.com/snowsiro/project-foundations
cp -r project-foundations/skills/project-foundations ~/.claude/skills/        # all projects
# or: cp -r project-foundations/skills/project-foundations .claude/skills/   # this project only
```

For other tools, put `skills/project-foundations/` wherever your tool loads skills from.

## Use

In an empty folder (or an existing project), tell your AI what you want to build:

> I want to make a booking app for a small yoga studio. Members book classes on their phone, the
> teacher marks attendance on a tablet.

The skill picks itself up from a description like that. You can also name it: "use project-foundations".

See [`examples/`](examples/) for what it produced for three very different ideas: a yoga studio (standard, Claude Code), a book club (standard, Codex, in Korean) and a family recipe page (light, Cursor).

## What's inside

```
skills/project-foundations/
  SKILL.md              the steps the AI follows
  references/choices.md levels, the rules you can drop or change, changing your setup later
  references/           core rules: design, security & privacy, data, workflow, stack comparison
  references/packs/     rules added only when they apply
  templates/            AGENTS.md, DESIGN.md, PRD, PR template, open items, rule file, test workflow
  templates/claude/     Claude Code settings and hooks (session setup, syntax check, command guard)
  scripts/              checks the written files: reasons, missing files, secrets, colour contrast
examples/               output for three sample ideas
tests/                  npm test: the hooks, the check and the examples
```

## Contributing

Issues and pull requests are welcome, especially rules learned the hard way. A new rule needs a reason
("Why: …") and should hold for most projects, not one stack. Stack-specific lessons go in
`references/stacks.md`.

## License

[MIT](LICENSE)
