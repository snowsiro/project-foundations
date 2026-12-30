---
paths:
  - "server/src/**"
---

# Server rules

- Every request checks who is asking and their role on the server. *Why: hiding a button in the app is not permission.*
- Sign-in, password reset and invite links are rate-limited; links expire and work once. *Why: these get abused to spam people in the studio's name.*
- Input is checked at the edge of the server; SQL uses bound parameters only. *Why: one string built by hand is enough for an injection.*
- Logs hold no passwords, tokens or phone numbers. *Why: logs are read by more people and kept longer than you think.*
- Errors go to the member as a sentence in plain words, never a stack trace. *Why: it helps nobody and shows how the server works.*

## Checks
- `server/test/roles.test.js`: each role gets 403 on every route that isn't theirs.
