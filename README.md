# project-foundations

**Describe what you want to build. Get the rules that keep it consistent and safe from day one.**

[한국어](README.ko.md)

An [Agent Skill](https://agentskills.io) for AI coding tools (Claude Code, Codex, Cursor, Gemini CLI and
others that read `SKILL.md`). Before any code is written, it turns one paragraph like

> "I run a neighbourhood book club. I want a page where people see the next meetings, sign up on their
> phone, get book suggestions, and where I can make a poster for each meeting."

into the files every later AI session reads:

- `AGENTS.md`: the project, the people who approve things, the stack, and the rules that always apply
- `DESIGN.md`: colour tokens with checked contrast, type, icons, motion, layout
- rule files, one per area (screens, server, database, tests) and one per pack (languages, payments…), each read only when its files are touched: in `.claude/rules/` for Claude Code, `docs/rules/` otherwise
- for Claude Code: `.claude/settings.json` and hooks that keep secret files unreadable, check syntax after each edit, and refuse force-push or pushing to main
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
2. **Asks at most seven questions** it can't answer itself, each with a recommended answer.
3. **Shows a stack comparison** and lets you choose (no hidden default).
4. **Adds the core rules** every project gets, plus the packs your project needs:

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

## Install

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

See [`examples/`](examples/) for what it produced for two very different ideas.

## What's inside

```
skills/project-foundations/
  SKILL.md              the steps the AI follows
  references/           core rules: design, security & privacy, data, workflow, stack comparison
  references/packs/     rules added only when they apply
  templates/            AGENTS.md, DESIGN.md, PRD, PR template, open items, rule file
  templates/claude/     Claude Code settings and hooks (session setup, syntax check, command guard)
examples/               output for two sample ideas
```

## Contributing

Issues and pull requests are welcome, especially rules learned the hard way. A new rule needs a reason
("Why: …") and should hold for most projects, not one stack. Stack-specific lessons go in
`references/stacks.md`.

## License

[MIT](LICENSE)
