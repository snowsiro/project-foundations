# Design rules (core, every project)

These are defaults: what the person dropped or changed (`choices.md`) wins. Write the rest into `DESIGN.md` (values) and the rules folder's `screens.md` (how to work on screens), adjusted to
the brand. Each line carries its reason; keep the reason when you copy it.

## Colour
- **Colours only through CSS variables** (`--bg`, `--surface`, `--text`, `--muted`, `--border`, `--primary`, plus status colours). No colour literals in screen code. *Why: a second shade of the same grey appears within a week otherwise, and dark mode becomes impossible.*
- **A meaning has one token.** Success, warning and danger each get one token, used everywhere. *Why: the same state in two colours reads as two states.*
- **Separate "text" and "fill" tokens for the brand and danger colours.** `--primary` is for text, icons and lines; `--primary-fill` is the deeper shade that white text sits on. *Why: a colour light enough to read as text on a dark background is too light to carry white text (about 3:1).*
- **Contrast: text 4.5:1, large text (24px, or 18.66px bold), icons and the outline of inputs 3:1.** Lines that only decorate (`--border`) may be lighter; what shows where to tap or type uses `--border-strong`. Compute it for every pair in `DESIGN.md` and write the ratio next to it. *Why: brand oranges, golds and greys usually fail on white, and nobody notices until a customer can't read the button.*
- A bright brand colour (gold, orange, yellow) is a background only, with dark text on it: set `--on-primary` to the dark colour. Write that rule beside the token.
- Colours a user or admin picks (a category colour, a theme) never go straight into text: compute dark or light text for it, or mix it toward white/black until it reaches 4.5:1. *Why: someone will pick light yellow.*
- Text over photos sits on a dark layer of at least 60% opacity. *Why: the photo will one day be bright.*
- Fade a row with a muted colour, not `opacity`. *Why: opacity also fades the contrast of the text below the minimum.*
- The browser's own controls follow the mode: set `color-scheme: dark` in dark mode. A project with one mode only keeps one colour column and sets that mode. *Why: otherwise date pickers and scrollbars stay white on a dark page.*
- `theme-color` (the phone's status bar) equals the page background.

## Type
- One family, or two at most (one for display). Prefer the system stack or a self-hosted font. *Why: every extra font is a download and a licence to track.*
- **Smallest text 12px.** Don't invent sizes: pick from the scale in `DESIGN.md`.
- Numbers and money are formatted for the language (`toLocaleString`, one money helper). Never `toFixed(2)` on screen. *Why: 2,90 € in German, €2.90 in English; `toFixed` gets one of them wrong.*
- Headings don't carry eyebrows, tracked capitals or a coloured phrase unless the brand calls for it; write that choice down either way.

## Icons
- **One line-icon set, inline SVG** (for example Lucide, ISC licence; credit it in a comment). An icon takes the size and colour of the text around it (`1em`, `currentColor`).
- **No emoji as icons**, in the UI, translation strings or screenshots. *Why: emoji look different on every device, can't be coloured, and read as unfinished.* Emoji inside user content, OS notification titles and typed marks (✓ ✕ → ★) are fine.
- Where a person picks an icon (a link page, a category), store a name or emoji and draw the matching SVG; show unknown values as stored.
- An icon-only button gets `aria-label`. *Why: screen readers say "button" otherwise.*
- Language switchers show language names or codes, never flags. *Why: a flag is a country, not a language.*

## Motion
- **Name the properties in every transition** (`color, background-color, border-color, box-shadow, transform`). Never `transition: all` or a bare duration. *Why: `all` also animates the focus outline, so focus fades in instead of appearing.*
- 0.15s for state changes; anything a person waits for takes at most 0.3s. Things that come in ease out; never `ease-in`. *Why: ease-in starts slowly, so the screen seems to lag behind the tap.*
- Animate only `transform` and `opacity`, never `width`, `height`, `top` or `margin`.
- **The more often a thing is used, the less it moves.** A modal opened 50 times an hour opens without animation.
- **A hover that moves is for a mouse:** wrap `:hover { transform: … }` in `@media (hover: hover) and (pointer: fine)`. *Why: touch screens keep `:hover` after a tap, so a card stays lifted on a tablet.* Colour-only hovers may stay outside.
- **Nothing flashes more than three times a second.** *Why: it can trigger seizures.*
- Every stylesheet has the reduced-motion block; under it, fades stay and movement and loops go:
  ```css
  @media (prefers-reduced-motion: reduce) {
    *, *::before, *::after { animation-duration: .01ms !important; animation-iteration-count: 1 !important; transition-duration: .01ms !important; scroll-behavior: auto !important; }
  }
  ```
  With Tailwind: `motion-reduce:animate-none` beside every `animate-*`.

## Focus and touch
- `:focus-visible` shows a 2px solid outline in the brand colour, offset 2px, appearing at once.
- Tap targets at least 44px (40px for dense icon rows). Tappable things get `touch-action: manipulation`. *Why: removes the double-tap-zoom delay on phones.*
- Popups, sheets and menus close with the phone's back button, and only they close. *Why: on Android, back otherwise leaves the page.*

## Layout
- No sideways scroll at 320, 390 and 430px, and check a tablet and a desktop width. Check in the longest language (often German). *Why: 320px is what 400% zoom looks like; 390 is the common iPhone.*
- Grid tracks holding images or charts are `minmax(0, 1fr)`; long headings may wrap (`overflow-wrap: break-word; min-width: 0`).
- Never subtract a fixed header height; measure it. *Why: headers wrap to two rows in some languages.*
- Notices are a short toast at the top or a dot on a menu, not banners stacked at the bottom of the screen.

## Browser support
- Name the oldest browser you support in `DESIGN.md` (a common floor: Safari on the oldest iPad in use). Newer features are progressive enhancement, with a small fallback in your own code, never a polyfill script from elsewhere.
- Test anything that opens a keyboard inside a modal on a real iPad before merging. *Why: some iPadOS versions show no keyboard for inputs in `<dialog>` opened with `showModal()` from a home-screen app.*

## Copy that touches design
- Plain words. A notice is a bold first line plus one short second line. No internal numbers or jargon.
- Claim only what is true and listed (see `packs/recommendations.md` for a claims list).

## DESIGN.md itself
- It describes what the code does, checked on a date. When code and file disagree, the code wins and the file is fixed in the same change.
- It ends with **"Not yet aligned"**: known places that break the rules, so nobody copies them.
- A "Never" list at the top: the five or six rules people break most.

## After a visible change (checklist for every screen PR)
1. Colours from variables, contrast computed, light and dark if both exist
2. Line icons only, labels on icon buttons
3. 320 / 390 / 430 / tablet / desktop: no sideways scroll, screenshots attached
4. Keyboard focus visible; reduced motion checked
5. Walk the flow you changed as a user would (sign up → confirm → manage → cancel), not just the page
6. Help text and docs updated in the same change
