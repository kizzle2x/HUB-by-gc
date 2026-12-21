# Claude Session Log

*(Claude: append dated session handoffs below before pushing your branch or PR.)*

## 2026-12-21 — Jobs pipeline (`claude/jobs-pipeline`, stacked on `claude/calendar-and-usage`)
- New **Jobs** view (sidebar + phone tab bar): Enquiry → Quoted → Booked → Done → Reviewed, plus Lost. Each job: customer first name only, service, source, £, job date, chase date, notes. Moving to Quoted sets a chase date for tomorrow. Copy buttons give the first-reply / follow-up / review-request messages from the HVS Instagram plan (Kiz sends them himself).
- Stats on the Sun–Sat pay week: enquiries, booked £, chase today, win rate (booked ÷ booked+lost), and "where bookings come from" by source. Command Center gets a "Jobs this pay week" card; the command bar logs an enquiry with `job Sarah sofa from marketplace`.
- Phone tab bar now shows 5 items (Command, Jobs, To-Do, Calendar, Memory); the rest via the command bar.
- Verified: tsc + vite build clean; in-browser on a separate 127.0.0.1 origin (test data removed afterwards): command-bar logging, edit, Quoted → chase date set, Booked → £45 booked, Lost → 50% win rate, Command Center card, 375px layout with no overflow, no console errors.
- Site work is on `claude/hvs-site` (generator `scripts/build_hvs_site.py`); plan on `claude/business-plan`.

## 2026-12-20 — Calendar + Claude usage sync (`claude/calendar-and-usage`)
- **Calendar** (`app/src/views/Calendar.tsx`, new sidebar item, command-bar aliases calendar/work/income/pay): month grid; tick a day = went to work. Totals for selected day, its **pay week (Sunday–Saturday, how Kiz's job pays; grid is Sunday-first so each row = one pay week)**, shown month and year. Editable day rate (default £185, localStorage `dayRate`) and optional per-day pay override (`earningAmounts`). Uses the same `earnings` map as the Command Center weekend card, which now also uses `dayRate`/`incomeFor`. Export JSON includes the new keys.
- **Claude usage**: `memory/usage.json` `claude` block now holds real plan limits read from the Claude desktop app (Pro; 5h 6%, weekly 3% at 2026-12-20 01:17 GMT). Added optional `sessionResetsAt` + `source`. UsageCard shows both reset times, labels "Synced by Claude", and a manual browser log only overrides the file when it is newer (`loggedAtMs`). CLAUDE.md: "open hub" / "update my Claude usage" → Claude refreshes the block.
- Verified: `tsc --noEmit` = 0 errors; in-browser: marking 18+19 Dec with a £220 override gave Day £220 / Week £405 / Month £405 and weekend card £185; no console errors; test marks removed afterwards.
- **Not live:** Claude usage is a snapshot; it updates when Claude is asked, not continuously.
