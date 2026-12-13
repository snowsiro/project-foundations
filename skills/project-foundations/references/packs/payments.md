# Pack: payments

- **Prices, discounts, refunds and fees are decided by a person.** The AI asks; it never sets or changes them.
- **Use the provider's hosted checkout** (payment link or checkout page) before building your own card form. *Why: card data never touches your server, which keeps you out of most compliance work.*
- **The webhook is the truth.** Mark something paid only when the verified webhook arrives, not when the browser returns. Verify the signature; de-duplicate by event ID; make the handler safe to run twice.
- **Amounts are integers in minor units** (cents) plus a currency code. One helper formats money for display in the user's language.
- **Test mode first**, with test keys, end to end (pay → webhook → record → receipt → refund), before live keys exist.
- **A payment record for every movement:** who, what, amount, method, provider ID, time. Corrections are new records, not edits.
- **Refunds and cancellations** follow a written policy shown to the customer before they pay.
- Owner-only screens for revenue and payroll by default.
- Money moving is irreversible: any live-mode action (a refund, a payout, a price change in the provider) waits for an explicit go-ahead.
