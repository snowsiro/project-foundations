# Input for this example

**Description given to the AI:**

> I want to make a booking app for a small yoga studio. Members book classes on their phone, the
> teacher marks attendance on a tablet. Members buy 10-class cards.

**What the skill inferred:** operations app (teacher, owner) + consumer app (members); personal data
(names, phone numbers, attendance); money (class cards); no AI media; phone + tablet.

**Packs chosen:** ops-app, consumer, payments.

**Questions it asked, and the sample answers used here** (invented for this example):

| Question | Answer |
|---|---|
| How strict? (recommended: standard, because members book and pay) | Standard |
| Name and colour? | "Stillwater Yoga", calm teal |
| What to build it with? (comparison shown) | A. Edge worker + SQLite |
| Any default rules to drop or change? | "2: a screenshot is enough for small changes" |
| Who sets prices and refunds? (asked because money changes hands) | Maya |

Not asked, because the skill could tell: who approves (Maya, the person talking), the language (English),
the AI tool (Claude Code, where it ran). They are under "My setup" in `AGENTS.md`, where Maya can change them.

Files produced: [`AGENTS.md`](AGENTS.md), [`CLAUDE.md`](CLAUDE.md), [`DESIGN.md`](DESIGN.md),
[`.claude/rules/`](.claude/rules/) (one file per area and per pack: screens, server, database, payments),
[`.claude/settings.json`](.claude/settings.json) and [`.claude/hooks/`](.claude/hooks/),
[`docs/prd/0001-class-booking.md`](docs/prd/0001-class-booking.md), [`open-items.md`](open-items.md).
Rules live only in `.claude/rules/` because the person uses Claude Code.
