# Our kitchen design

What the code does today (checked 2026-12-30, before the first screen). When the code and this file
disagree, the code wins: fix this file in the same change. Use only the values here.

## Colour (light only)
| Token | Value | Use | Contrast |
|---|---|---|---|
| `--bg` | `#fbf8f3` | page | |
| `--surface` | `#ffffff` | cards | |
| `--text` | `#2a211b` | text | 14.9:1 on `--bg` |
| `--muted` | `#6b5d52` | times, amounts | 6.0:1 on `--bg` |
| `--border-strong` | `#8a7d72` | outline of inputs | 3.8:1 on `--bg` |
| `--primary` | `#9a3412` | links, icons | 6.9:1 on `--bg` |
| `--primary-fill` | `#9a3412` | buttons with white text | white on it 7.3:1 |

## Type and layout
- System font. 16 / 20 / 28px; a recipe's steps are 20px. *Why: the phone lies on the counter, an arm's length away.*
- Checked at 320 and 390px, no sideways scroll. Tap targets 48px. *Why: wet hands.*

## Icons
- Buttons use line icons (Lucide, inline SVG). One emoji per recipe, next to its name. *Why: Ben's choice; it makes the list easy to scan.*

## Motion
- None, except a 0.15s colour change on buttons.
