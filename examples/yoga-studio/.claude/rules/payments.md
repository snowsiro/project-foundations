---
paths:
  - "server/src/payments/**"
  - "app/owner/cards*"
---

# Payment rules

- Prices, card sizes, expiry and refunds are Maya's decision. Ask; never set or change them. *Why: it's her money and her members.*
- For now, card sales are recorded by Maya (cash or card terminal). No online payment until a later PRD. *Why: a hosted checkout is the next step, not a card form of our own.*
- Amounts are integer cents with a currency (`EUR`); `money(cents)` formats them. *Why: floats round wrong.*
- Every sale, refund and correction is a new record (who, what, amount, method, time). Corrections never edit an old record. *Why: the history must add up.*
- The class-card balance comes from sales minus attended classes, recomputed by one function. *Why: a balance kept in two places drifts.*
- Revenue screens are owner-only.

## Checks
- `server/test/cards.test.js`: booking and cancelling don't change the balance; attending lowers it by exactly 1; a refund is a new record.
