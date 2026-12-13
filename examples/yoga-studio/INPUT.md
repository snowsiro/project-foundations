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
| Brand colour and name? | "Stillwater Yoga", calm teal |
| Languages? | English only |
| Who approves releases? | Maya (owner) |
| Stack? (comparison shown) | A. Edge worker + SQLite |
| Does money change hands, who sets prices? | Yes, class cards; Maya sets prices |
| Which AI tool? | Claude Code |

Files produced: [`AGENTS.md`](AGENTS.md), [`CLAUDE.md`](CLAUDE.md), [`DESIGN.md`](DESIGN.md),
[`docs/rules/`](docs/rules/), [`docs/prd/0001-class-booking.md`](docs/prd/0001-class-booking.md),
[`open-items.md`](open-items.md). For length, this example shows two of the four rule files that
`AGENTS.md` lists (`server.md` and `payments.md` are left out).
