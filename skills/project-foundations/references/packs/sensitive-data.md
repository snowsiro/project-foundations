# Pack: sensitive data

For body measurements (height, weight, sizes), health or fitness data, heart rate, location, children's
data, and photos of people.

Fit it to what the service is. If keeping the record *is* the service (a clinic's appointments), it lives on the
server: leave out "keep it on the device" and "works without consent", and make the legal basis, who may see what
and how long it is kept open questions for the person. If only the person uses it, the lines on logs, mock data
and storage are enough.

- **Ask for the least that works.** A range ("170–175 cm") is often enough instead of an exact value. Each field's reason is written in the PRD.
- **Keep it on the device by default.** Store in the browser (localStorage/IndexedDB) and send to the server only what a feature needs, only when it needs it. *Why: data you never stored can't leak.*
- **Explicit, separate consent** before storing it on the server, in plain words saying what is kept and for how long. The app works (in a reduced way) without consent.
- **Easy to see and delete:** the user can view and erase their stored values in two taps.
- **Never in logs, analytics, error reports or screenshots.** Mask it in admin views unless the admin needs it for the task.
- **No real people's data in mock data or tests**, not even the team's own.
- **Photos of people:** don't upload a user's own face photo to a third-party AI service without telling them which service and asking first. Prefer avatars or simple inputs over photos.
- **Children:** if under-16s may use it, stop and ask the person about parental consent rules before designing sign-up.
- Retention: delete on a schedule, and write the period down.
