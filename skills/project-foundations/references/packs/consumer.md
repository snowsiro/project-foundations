# Pack: consumer app

For anything the public uses: sign-up, booking, browsing, ordering, recommendations.

- **Phone first, no install needed.** It works in the phone's browser; "add to home screen" (PWA) is a bonus, not a requirement.
- **The main flow works without an account** where possible, or asks for the account at the last step. *Why: every screen before the value loses people.*
- **Sign-in:** pick one primary method suited to the audience (email, phone + password, or a social login common in their country). Passwords are hashed; reset links expire.
- **Confirmation everywhere:** every booking, order or submission ends on a clear done state and, if it matters, an email or message with a link to manage it.
- **Walk the flow** after every change: start → finish → the link in the confirmation → change → cancel, at 360px.
- **Notifications:** opt-in, with a way to stop each kind. Push titles may use plain text only.
- **Errors are sentences:** what happened and what to do next, in the user's language. Never a stack trace or an error code alone.
- **Outage page:** if the server is down, the public page says so and offers another way (phone, email) instead of a blank screen.
- **Legal pages** the jurisdiction requires (privacy policy, terms, imprint) exist before launch; ask the person who writes them.
- **Feedback:** one short, dismissable question after real use (e.g. after the fifth action), never a banner on first visit.
