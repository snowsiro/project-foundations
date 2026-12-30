# {{Project name}} design

What the code does today (checked {{date}}). When the code and this file disagree, the code wins:
fix this file in the same change. Use only the values here; don't invent new colours or sizes.

## Never
- emoji as icons
- a colour literal in screen code, or a second token for the same meaning
- `transition: all`, `ease-in`, or a moving hover outside `(hover: hover) and (pointer: fine)`
- text below 12px, or below 4.5:1 contrast
- sideways scroll at 320px
- {{a brand-specific never, e.g. "yellow anywhere: it reads as a competitor's brand"}}

## 1. Colour
| Token | Light | Dark | Use | Contrast |
|---|---|---|---|---|
| `--bg` | {{#f7f7f5}} | {{#161616}} | page | |
| `--surface` | {{#ffffff}} | {{#1f1f1f}} | cards, inputs | |
| `--text` | {{#1a1a1a}} | {{#ededed}} | text | {{16:1 on --surface}} |
| `--muted` | {{#666a73}} | {{#a1a1aa}} | secondary text | {{≥ 4.5:1 on --bg and --surface}} |
| `--border` | {{#e5e7eb}} | {{#2e2e2e}} | lines that only decorate | |
| `--border-strong` | {{#80858f}} | {{#7a7a7a}} | outline of inputs and other controls | {{≥ 3:1 on --bg and --surface}} |
| `--primary` | {{brand}} | {{lighter brand}} | links, icons, selection, brand text | {{≥ 4.5:1}} |
| `--primary-fill` | {{deep brand}} | {{same}} | filled buttons | |
| `--on-primary` | {{#ffffff, or near-black on a bright brand}} | {{same}} | text on `--primary-fill` | {{≥ 4.5:1 on it}} |
| `--success` / `--warning` / `--danger` | {{…}} | {{…}} | states | {{…}} |

- {{Rules for the brand colour: one filled primary button per group; not for body text.}}
- Colours people pick (categories, themes) get readable text computed: {{helper name}}.

## 2. Type
- Family: {{system-ui stack / self-hosted font}}.
- Scale: {{12 / 14 / 16 / 20 / 24 / 32}} px. Body {{16}}px. Smallest 12px.
- Numbers and money: {{helper name}}, formatted for the language.

## 3. Shape and space
- Radius: {{cards 14px, buttons 10px, pills 999px}}. Spacing steps: {{4 / 8 / 12 / 16 / 24 / 32}}.
- Shadows: {{--shadow, --shadow-md}}.
- Tap targets ≥ 44px; icon buttons {{40}}px.

## 4. Icons
- {{Lucide}} inline SVG (licence credited in {{file}}), `1em`, `currentColor`, via {{icon() helper}}.
- Icon-only buttons have `aria-label`.

## 5. Motion and focus
- Transitions 0.15s on named properties; arrivals ease out with {{cubic-bezier(.21,1.02,.73,1)}}; nothing a person waits for over 0.3s.
- Only `transform` and `opacity` move. Frequent screens barely move.
- Reduced-motion block in every stylesheet (fades stay, movement and loops go).
- `:focus-visible`: 2px solid `--primary`, offset 2px, no transition.

## 6. Layout
- Checked at 320, 390, 430, {{tablet}}, {{desktop}} px, in {{longest language}}.
- Popups close with the back button. Notices are a top toast, not bottom banners.
- Oldest browser supported: {{e.g. Safari 17 on iPad}}. Newer features are progressive enhancement.

## 7. Words
- {{Tone: plain, friendly, "you"; one bold line + one short line for notices.}}
- Claims only from `FACTS.md` {{if any}}.

## 8. After a visible change
1. Variables only, contrast computed, light and dark
2. Line icons, labels
3. Screenshots at 320 / 390 / 430 / {{tablet}} / {{desktop}}, no sideways scroll
4. Focus visible, reduced motion checked
5. The changed flow walked end to end as a user

## Not yet aligned
- {{Known places that break these rules, so nobody copies them. Empty at the start is fine.}}
