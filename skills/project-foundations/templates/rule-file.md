---
paths:
  - "{{src/ui/**}}"
  - "{{**/*.css}}"
---

# {{Area}} rules

<!-- One file per area or pack: screens, server, database, tests, i18n, payments…
     Lives in ONE folder: .claude/rules/ for Claude Code (which reads `paths:` and loads this file only
     when a matching file is touched), otherwise docs/rules/ (other tools ignore `paths:`, and AGENTS.md's
     "Read before you change" table points here). Never keep a copy in both.
     Keep each rule to one line plus its reason. Copy shared rules word for word. -->

- {{Rule.}} *Why: {{reason}}.*
- {{Rule.}} *Why: {{reason}}.*

## Checks
- {{The test or command that enforces these rules, if any.}}
