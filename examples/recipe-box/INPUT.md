# Input for this example

The light level: one person, private use, few files.

**Description given to the AI:**

> I want a little web page with my family's recipes. Just for us, I'll add the recipes myself. I'd like to
> open it on my phone while cooking.

**What the skill inferred:** a private page for one household; no accounts, no money, no personal data; phone
in the kitchen.

**Packs chosen:** none.

**Questions it asked, and the sample answers used here** (invented for this example):

| Question | Answer |
|---|---|
| How strict? (recommended: light, because it's only for you) | As recommended |
| Name and colour? | "Pick for me" |
| What to build it with? | "Just files, no database" |
| Any default rules to drop or change? | "9: I love emoji, one per recipe" |

What the answers changed: no PRD, no pull-request template and no rule files; work is saved straight to
`main`. The emoji rule is written the person's way in [`AGENTS.md`](AGENTS.md) and [`DESIGN.md`](DESIGN.md).
The four safety rules are still there. The person uses Cursor, which reads `AGENTS.md`, so there is no
`.claude/` folder.
