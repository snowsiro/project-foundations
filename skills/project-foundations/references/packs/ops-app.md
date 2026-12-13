# Pack: operations app

For tools that staff, owners or operators use many times a day: booking books, order screens, front-desk
boards, rota and time clocks, admin panels.

- **Design for the device on the counter.** Usually a tablet in landscape and a phone in the pocket. Test at the tablet size (e.g. 834×1112 and 1180×820) and at 390px.
- **Speed over flourish.** Screens used all evening move 2px at most; modals open without animation; a toast is the biggest motion. *Why: animation that is charming once is friction the 200th time.*
- **One tap for the common case.** The most frequent action is the biggest button on the screen; destructive actions sit apart, in red, below a divider.
- **Roles from day one:** at least owner, staff and (if any) customer. Write which role can see and do what as a table in the PRD. Payroll, payments and statistics are owner-only by default. *Why: "everyone sees everything" is easy to build and painful to undo once staff are used to it.*
- **Several devices at once.** Decide what happens when two devices change the same thing; push live updates to other open screens; show when a device is offline and don't silently lose a change.
- **A board or kiosk view** (a big screen at the desk, a tablet for walk-ins) is a separate page with no sign-in or a device link, read-only or limited to its job.
- **Audit trail:** who changed what and when, for bookings, payments and permissions. *Why: "who cancelled this?" will be asked within the first month.*
- **Unchecked items get a reminder.** A scheduled job flags things left open (a session not marked done, an order not closed).
- **Fake demo venue:** a seed with a realistic fake business so every screen can be shown, screenshotted and tested.
- **Import from what they use now** (a spreadsheet, a paper list) is usually needed at launch: plan the cutover in the PRD.
