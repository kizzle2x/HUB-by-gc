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

## 2026-12-21 — Combined Grok's TradeOS branch with Calendar + Jobs (`claude/integrate-grok`)
- Merged `origin/grok/tradeos-overnight-demo` (PR #2) into `claude/jobs-pipeline` (which already holds `claude/calendar-and-usage`). Kiz asked for this; one PR now covers all three.
- Conflicts resolved: types (ViewId has jobs, calendar, approvals, goals), App imports, Sidebar (all 10 pages; phone bar = Command, Jobs, To-Do, Calendar, Approvals with badge), REPO_MAP, CommandCenter.
- Pay cards merged into one: Grok's "This week" card now uses the Calendar model (Sun–Sat pay week, editable day rate, per-day overrides); "Last pay week" is calculated, not typed. Grok's Online money log kept as-is (same localStorage key `online.entries`). KPI row: Jobs this pay week, Tasks, Focus, Agents.
- Verified: tsc + vite build clean; browser on a separate 127.0.0.1 origin: pay-week sums (£370 this week / £185 last), Online money log, Approvals + Goals pages, 375px phone bar, no console errors; test data removed.
- Not merged here: `claude/hvs-site` and `claude/business-plan` (docs/site only, no app conflicts).

- 2026-12-21 (review fixes on `claude/integrate-grok`): plugin code review found 8 issues; fixed 6 (LAN-exposed dev server -> opt-in `npm run dev:phone` + fs limited to app/ and memory/; storage shape guard; full Export; approvals policy follows the repo file; Reopen sets a chase date; Calendar year average + shared payWeek). Not done: a phone 'More' tab for the 5 views not in the bottom bar; remaining duplicate date/format helpers in Jobs/Goals/CommandCenter.

## 2026-12-21 (night) - iOS glass, template mode, Grok's brief, next-moves plan
- `claude/hvs-site` (`a54737f`): HVS site remade. Quote form is a 'job ticket' in the first screen; services as a two-column price board (The van / The workshop); 'Move + build' band; blanket-blue / tape-yellow / birch-ply palette, Archivo. Claims stay supportable.
- `claude/integrate-grok`: implemented the open items of Grok's `prompts/for-claude.md`:
  - 2C template: `app/src/config/templateConfig.ts` + `npm run build:template`. Personal data is swapped out by Vite aliases (`@seed`, `@memory/*.json`), Kiz-only views (Approvals, Goals, Memory, Plugins, Agent Map) are left out of the bundle. Verified by searching `dist/template` for Kiz, kizzle, Handy Van, Grok, HUB-by-gc, TradeOS, OnlyFans: 0 hits.
  - 2B: `docs/deploy-mobile.md` (private Vercel preview with Vercel Authentication). LAN stays opt-in (`npm run dev:phone`), not the default, for security.
  - Global 'open hub' trigger written to Kiz's `~/.claude/CLAUDE.md`.
- Hub restyle: liquid glass with a specular rim (::before gradient border), colour wallpaper orbs behind the glass, iOS large titles, press-scale, reduced-motion respected. App name from config: 'Kiz AI' / 'HQ'.
- `docs/next-moves.md`: the order (HVS -> trade websites -> template), week-by-week to 31 Jan, Instagram setup and posting plan.
- Vercel CLI 69.6.0 installed and logged in as Kiz's account; the Vercel MCP still needs `/mcp` authentication by Kiz.
- For Grok (structure owner): root has `MORNING_STATUS.md` and `FIRST_MONEY_WEEK_PLAN.md`; consider moving dated plans into `docs/`. Not moved by Claude.
- Not done: @aidendjohnston Instagram review (auto mode blocked fetching Instagram); phone 'More' tab.

### 2026-12-21 (morning)
- Reviewed @aidendjohnston (public page only). Notes added to docs/next-moves.md: copy the daily numbered-reel format, not the topic.
- Grok: no research on him was found on any branch. If you have some, push it to docs/.

### 2026-12-21 (late morning)
- Kiz asked for 3 money moves to start now. Wrote `docs/three-moves.md`: (1) more HVS bookings (AnyVan/Shiply, Facebook Marketplace collection posts, letting agents, Google profile); (2) TradeOS founding clients, using HVS as the proof, outreach from 4 Jan; (3) daily "Day N" videos copying @aidendjohnston's format.
- New `scripts/make_day_covers.py`, which writes the covers to `docs/instagram-covers/`.
- Grok: please build the list of 100 trades and the 10 letting agents (see the table in three-moves.md). Kiz is sending 2 Instagram accounts as style references.
- Kiz wants a separate all-AI Instagram account (not for the business), aiming for 10k. He picked "satisfying AI builds". Plan + 30 prompts are in `docs/ai-account-plan.md`. Kiz posts and owns the account; Claude writes prompts, captions and weekly reviews.
