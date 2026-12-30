# Input for this example

This example was run in Korean, to show that the files follow the person's language.

**Description given to the AI** (Korean, translated below):

> 동네 독서 모임을 하고 있어. 사람들이 다음 모임을 보고 폰으로 신청하고, 읽을 책을 추천받고,
> 나는 모임마다 포스터를 만들 수 있는 페이지가 있으면 좋겠어.
>
> *I run a neighbourhood book club. I want a page where people see the next meetings, sign up on their
> phone, get book suggestions, and where I can make a poster for each meeting.*

**What the skill inferred:** consumer app (members of the public sign up); recommendations (book
suggestions); AI-generated images (posters); personal data (names, contact for sign-up); no money;
phone first.

**Packs chosen:** consumer, recommendations, ai-media. Not payments (free meetings), not sensitive-data.

**Questions it asked, and the sample answers used here** (invented for this example):

| Question | Answer |
|---|---|
| 얼마나 꼼꼼하게? (추천: 보통, 모르는 사람의 이메일을 받으니까) | 추천대로 |
| 이름과 색? | "책마당", 초록 |
| 무엇으로 만들까? (비교표를 보여 줌) | C. 정적 사이트 + Supabase |
| 빼거나 바꿀 기본 규칙? | 없음 |

Not asked, because the skill could tell: the language (Korean), who approves (서연, the person talking), the
AI tool (Codex, so there are no `.claude/` files). What to ask at sign-up is a decision of the plan, so it is
there (name or nickname, e-mail).

Note what the skill did with the colour: a bright green (`#16a34a`) is only 3.3:1 on white, so
`DESIGN.md` uses a deeper green for text and buttons and says why.

Files produced: [`AGENTS.md`](AGENTS.md), [`DESIGN.md`](DESIGN.md), [`docs/rules/`](docs/rules/),
[`docs/prd/0001-meeting-signup.md`](docs/prd/0001-meeting-signup.md), [`FACTS.md`](FACTS.md),
[`open-items.md`](open-items.md). Rules live in `docs/rules/` (not `.claude/rules/`) and there is no
`.claude/` folder, because the person uses Codex.
