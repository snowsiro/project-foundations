# Stillwater Yoga design

What the code does today (checked 2026-12-13, before the first screen). When the code and this file
disagree, the code wins: fix this file in the same change. Use only the values here.

## Never
- emoji as icons
- a colour literal in screen code, or a second token for the same meaning
- `transition: all`, `ease-in`, or a moving hover outside `(hover: hover) and (pointer: fine)`
- text below 12px, or below 4.5:1 contrast
- sideways scroll at 320px
- animation on the desk tablet's attendance list (tapped 30 times a class)

## 1. Colour (light only for now)
| Token | Value | Use | Contrast |
|---|---|---|---|
| `--bg` | `#f7f7f5` | page | |
| `--surface` | `#ffffff` | cards, inputs | |
| `--text` | `#1c1917` | text | 16.3:1 on `--bg` |
| `--muted` | `#57534e` | secondary text | 7.1:1 on `--bg` |
| `--border` | `#e7e5e4` | lines that only decorate | |
| `--border-strong` | `#8a847e` | outline of inputs | 3.4:1 on `--bg` |
| `--primary` | `#0f766e` | links, icons, selected tab | 5.1:1 on `--bg`, 5.5:1 on white |
| `--primary-fill` | `#0f766e` | buttons with white text | white on it 5.5:1 |
| `--success` | `#15803d` | attended, paid | 4.7:1 on `--bg` |
| `--warning` | `#b45309` | last class on card | 4.7:1 on `--bg` |
| `--danger` | `#b91c1c` | no-show, cancel | 6.0:1 on `--bg` |

- `#64748b` (slate) was considered for `--muted` and rejected: 4.4:1 on `--bg`.
- One filled teal button per group. Teal is not used for body text.

## 2. Type
- System font stack. Scale 12 / 14 / 16 / 20 / 24 / 32 px; body 16px.
- Money: `money(cents)` in `app/format.js`, e.g. €120.00. Dates: `Intl.DateTimeFormat('en-GB')`.

## 3. Shape and space
- Radius: cards 14px, buttons 10px, chips 999px. Spacing 4 / 8 / 12 / 16 / 24 / 32.
- Tap targets 44px; the desk's attendance rows 56px.

## 4. Icons
- Lucide inline SVG via `icon(name)` in `app/icons.js` (ISC licence credited there), `1em`, `currentColor`.
- Icon-only buttons have `aria-label`.

## 5. Motion and focus
- Transitions 0.15s on named properties; arrivals ease out `cubic-bezier(.21,1.02,.73,1)`; nothing over 0.3s.
- Reduced-motion block in every stylesheet.
- `:focus-visible`: 2px solid `--primary`, offset 2px.

## 6. Layout
- Members: phone first; checked at 320, 390, 430. Desk: iPad landscape 1180×820. Owner: 1280.
- Popups close with the back button. Notices are a top toast.
- Oldest browser: Safari 17 (iPad). The desk view uses no `<dialog>` modals.

## 7. Words
- Plain, warm, "you". Notices: one bold line + one short line.

## 8. After a visible change
1. Variables only, contrast computed
2. Line icons, labels
3. Screenshots at 320 / 390 / 1180 / 1280, no sideways scroll
4. Focus visible, reduced motion checked
5. Walk book → attend → card count down, as member, teacher and owner

## Not yet aligned
- Nothing yet.
