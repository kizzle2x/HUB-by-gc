# Claude Session Log

*(Claude: append dated session handoffs below before pushing your branch or PR.)*

## 2026-12-20 — Calendar + Claude usage sync (`claude/calendar-and-usage`)
- **Calendar** (`app/src/views/Calendar.tsx`, new sidebar item, command-bar aliases calendar/work/income/pay): month grid; tick a day = went to work. Totals for selected day, its **pay week (Sunday–Saturday, how Kiz's job pays; grid is Sunday-first so each row = one pay week)**, shown month and year. Editable day rate (default £185, localStorage `dayRate`) and optional per-day pay override (`earningAmounts`). Uses the same `earnings` map as the Command Center weekend card, which now also uses `dayRate`/`incomeFor`. Export JSON includes the new keys.
- **Claude usage**: `memory/usage.json` `claude` block now holds real plan limits read from the Claude desktop app (Pro; 5h 6%, weekly 3% at 2026-12-20 01:17 GMT). Added optional `sessionResetsAt` + `source`. UsageCard shows both reset times, labels "Synced by Claude", and a manual browser log only overrides the file when it is newer (`loggedAtMs`). CLAUDE.md: "open hub" / "update my Claude usage" → Claude refreshes the block.
- Verified: `tsc --noEmit` = 0 errors; in-browser: marking 18+19 Dec with a £220 override gave Day £220 / Week £405 / Month £405 and weekend card £185; no console errors; test marks removed afterwards.
- **Not live:** Claude usage is a snapshot; it updates when Claude is asked, not continuously.
