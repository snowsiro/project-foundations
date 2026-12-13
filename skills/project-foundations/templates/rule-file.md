---
paths:
  - "{{src/ui/**}}"
  - "{{**/*.css}}"
---

# {{Area}} rules

<!-- One file per area: screens, server, database, tests, payments, translations…
     The `paths:` block is read by Claude Code (.claude/rules/) to load this file only when a matching
     file is touched. Other tools ignore it, and AGENTS.md's "Read before you change" table points here instead.
     Keep each rule to one line plus its reason. Copy shared rules word for word. -->

- {{Rule.}} *Why: {{reason}}.*
- {{Rule.}} *Why: {{reason}}.*

## Checks
- {{The test or command that enforces these rules, if any.}}
