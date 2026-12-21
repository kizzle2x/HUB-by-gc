# Shared Task Board

> Update this file when claiming or finishing work so Grok Bot and Claude stay in sync.
> Remember: work on `grok/<slug>` or `claude/<slug>` branches and open PRs into `main`.

## Ready (follow-ups after the v1 dashboard PR merges)
- [ ] **[Claude — `claude/glass-polish`]** Iterate on `app/` with direct edits: visual polish, animations, accessibility, PWA manifest. Use the `frontend-design` plugin. Read `REPO_MAP.md` first.
- [ ] **[Claude — `claude/agent-map-v2`]** Make the Agent Map live: read active branches/PRs and `TASKS.md` status instead of static seed data.
- [ ] **[Grok Bot — `grok/memory-loader`]** Replace the seeded memory/plugin snapshot with a live markdown loader for `memory/*.md` and `docs/plugin-research.md` (parse at build time or via GitHub API).
- [ ] **[Unclaimed]** Prompt Polisher agent (currently "Planned" on the Agent Map).
- [ ] **[Unclaimed]** v2 sync: Supabase (or Cloudflare D1) so tasks sync between PC and phone; Stripe only once there is something to sell.

## In Progress
- [ ] **[Claude — `claude/integrate-grok`]** One PR combining Grok's TradeOS/Approvals/Goals branch with Calendar + Jobs; pay cards merged. Supersedes merging PR #2, `claude/calendar-and-usage` and `claude/jobs-pipeline` separately.
- [ ] **[Claude — `claude/jobs-pipeline`]** Jobs pipeline view for Handy Van Services (stacked on `claude/calendar-and-usage`): stages, pay-week stats, chase dates, copy-ready messages, bookings by source, Command Center card, `job <name>` command. Built and verified; awaiting merge.
- [ ] **[Claude — `claude/calendar-and-usage`]** Calendar view (worked days → daily/weekly/monthly income) + Claude block of the AI Usage card synced from real plan limits. Built and verified locally; awaiting Kiz's OK to commit/PR.

## In PR (awaiting Kiz's review/merge)
- [x] **[Foundation]** `scripts/scaffold_app.py` (single Python generator) scaffolding the Vite + React + TypeScript + Tailwind app and glass theme tokens — Grok Bot, `grok/hub-v1-dashboard`
- [x] **[Dashboard v1]** All six views (Command Center, To-Do Hub, Projects Launcher, Memory Vault, Plugin Radar, Agent Map) + floating command bar, localStorage persistence and seed data from Kiz's real To-Do list — Grok Bot, `grok/hub-v1-dashboard` (covers the earlier planned `grok/data-and-todos`, `claude/glass-ui-shell`, `claude/agent-map`, `grok/projects-memory-plugins` and `claude/projects-and-radar-ui` items)

- [x] **[TradeOS + Approvals + 2027 Goals]** `tradeos/` demo, HUB Approvals queue, laptop/iPhone LAN config, earnings pair, 2027 Goals Timeline, `MORNING_STATUS.md` - Grok Bot, `grok/tradeos-overnight-demo`

## Done
- [x] Initial repo scaffold & shared Grok Bot + Claude workflow rules (`AGENTS.md`, `CLAUDE.md`, `SPEC.md`, `TASKS.md`) — Grok Bot (`d2edcfb`)
- [x] Shared repo memory system (`memory/INDEX.md`, `FACTS.md`, `DECISIONS.md`, `log-grok.md`, `log-claude.md`) — Grok Bot (`54b8192`)
- [x] Lock in v1 Personal OS / iOS-glass Hub vision in `SPEC.md` and split build tasks in `TASKS.md` — Grok Bot
- [x] Baseline Claude plugin research (`docs/plugin-research.md`), `REPO_MAP.md` and making-money north star — Grok Bot (`4c15303`)
