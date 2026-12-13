# Class booking — PRD

2026-12-13 · drafted by the AI · Status: draft

## Decided
- (after Maya's approval)

## Problem
Members book by message today. Maya answers each one by hand, keeps the class list and card balances on
paper, and finds out about no-shows only when the room is half empty.

## Success criteria
- A member books a class in under 30 seconds on a phone.
- The teacher marks a full class's attendance on the tablet in under a minute.
- Card balances match attendance exactly: booking or cancelling never changes them; attending lowers them by exactly 1.
- No double bookings over capacity in the first month.

## Scope
**In**
1. Weekly schedule; book and cancel up to the cancellation window
2. Desk view: today's class list, tap to mark attended / no-show
3. Class cards: Maya records a sale; balance shown to the member
4. Sign-up by invite link (phone number + password)

**Not in this round**
- Online payment (Maya records cash and card payments herself for now)
- Waiting lists, private sessions, workshops
- Push notifications (email reminder only)

## Who can do what
| Role | Sees | Can do |
|---|---|---|
| Owner (Maya) | everything, revenue | manage schedule, sell cards, set prices, invite |
| Teacher | own classes, attendee names | mark attendance |
| Member | schedule, own bookings and card | book, cancel |

## Data
| What | Why | Where | Kept for |
|---|---|---|---|
| Name, phone | identify at the desk, reminders | server | until account deleted |
| Bookings, attendance | card balance, class lists | server | 2 years (open question) |
| Password hash | sign-in | server | until account deleted |

## Constraints
- Phone browsers, the studio's iPad (Safari 17+), English only.
- Free tier of the chosen host.

## Plan
1. Mock-up with fake data (`?mock=1`) for all three roles → screenshots → approval
2. Schema + booking API
3. Member screens
4. Desk view
5. Owner: schedule and card sales
6. Import current members from Maya's spreadsheet (one-time, plan with Maya)

## Can it be undone?
Two-way until real members sign up. The member import is a one-way door (people get invite messages).

## Open questions
1. Card price and expiry? *Recommendation: Maya decides; the app shows "expires on" if there is one.*
2. Cancellation window? *Recommendation: 12 hours; later cancels count as attended.*
3. How long to keep attendance history? *Recommendation: 2 years, then delete.*

## Changed while building
- (none yet)
