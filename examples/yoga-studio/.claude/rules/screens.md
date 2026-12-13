---
paths:
  - "app/**"
  - "site/**"
---

# Screen rules

Read `DESIGN.md` first. These are the working rules for screens.

- Colours only through the variables in `DESIGN.md`. *Why: one stray grey becomes five within a month.*
- Line icons via `icon(name)`, no emoji. *Why: emoji differ per device and can't take the brand colour.*
- New screens are shown with `?mock=1` and screenshots before real data is wired. *Why: Maya approves what she can tap, not a description.*
- The desk view (`/desk`) has no animation and no modals; marking attendance is one tap, undo is one tap. *Why: a teacher taps it 30 times a class with wet hands.*
- No inline `<script>` or `onclick=`; handlers are registered in the page's JS file. *Why: the CSP blocks inline script.*
- A changed `app/*.js` or `*.css` raises its `?v=N` in every HTML file that loads it. *Why: phones keep the old file otherwise.*
- Popups close with the phone's back button. *Why: on Android, back otherwise leaves the app.*
- Help text (`app/help.json`) changes in the same pull request. *Why: help that disagrees with the screen is a bug.*

## Checks
- `cd server && npm run test:ui`: every tab for member, teacher and owner with fake data; fails on console errors, 5xx and sideways scroll at 390px. Run once before merge (PR label `ui-test`).
