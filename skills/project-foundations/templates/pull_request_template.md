<!-- For the assistant setting this up: delete the lines for rules the person dropped and areas the project doesn't have. Then delete this comment. -->
## What

<!-- What changed and why, in a few lines. Link the PRD or issue. -->

## Tests

<!-- What you ran and the result. Screens: screenshots at 390px and desktop. -->

## Can it be undone?

- **Door:** two-way / one-way
  <!-- two-way = rolling back the code fully undoes it.
       one-way = something stays: changed or deleted data, notifications or emails sent, external settings, money. Say what. -->
- **Reach:** <!-- one word: tests only / one screen / all users / whole server / data -->

## Checks

- [ ] Help text and docs updated (or not needed)
- [ ] No secret values, real customer data or private links
- [ ] Database change: `schema.sql` and a new migration, additive only
- [ ] {{strict: Approved by {{name}} (their own approval on this pull request)}}
- [ ] Screens: variables only, contrast checked, no sideways scroll at 320px
