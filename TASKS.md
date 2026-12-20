# Shared Task Board

> Update this file when claiming or finishing work so Grok Bot and Claude stay in sync.
> Remember: work on `grok/<slug>` or `claude/<slug>` branches and open PRs into `main`.

## Money Plan — priority order (see `docs/business-plan.md`)
> One lane: done-for-you websites + booking + monthly care plans for UK local trades. Weekly number: **businesses contacted**. Hub work only if it helps close or deliver paid work.

1. [ ] **[Claude — `claude/client-site-template`]** Reusable mobile site template for local trades (click-to-call/WhatsApp, quote form, booking-ready) + 2 demo sites + a one-page offer. Target: new client site in under 2 hours.
2. [ ] **[Grok Bot — `grok/lead-list`]** 50 local leads from public listings (name, niche, area, has website?, reviews, phone) as `memory/leads.json` (business data only, no private individuals' details). Draft outreach messages into `memory/approvals.json` for Kiz to approve and send himself.
3. [ ] **[Claude — `claude/pipeline-view`]** Pipeline (CRM-lite) view: Lead → Contacted → Talking → Proposal → Won/Lost, follow-up dates, value, weekly "contacted" counter on the Command Center. Reads `memory/leads.json`.
4. [ ] **[Claude — `claude/money-view`]** Money view on top of the Calendar: day-job + client income, monthly recurring (care plans), weekly target vs actual.
5. [ ] **[Claude — `claude/approvals-mobile-template`]** From `prompts/for-claude.md`: Approvals view (A) and iPhone LAN access (B) now; white-label template mode (C) moves to Phase 2.
6. [ ] **[Kiz]** Each week: contact target (start: 30), deposits taken, reviews + referrals asked.

## Paused until the first paying client
- [ ] **[Claude — `claude/glass-polish`]** Visual polish, animations, accessibility, PWA manifest.
- [ ] **[Claude — `claude/agent-map-v2`]** Live Agent Map from branches/PRs and `TASKS.md`.
- [ ] **[Grok Bot — `grok/memory-loader`]** Live markdown loader for `memory/*.md` and `docs/plugin-research.md`.
- [ ] **[Unclaimed]** Prompt Polisher agent.
- [ ] **[Unclaimed]** v2 sync: Supabase (or Cloudflare D1) between PC and phone; Stripe once client payments need it.
- [ ] **[Parked lanes]** Shorts/Reels monetisation, TikTok Shop, faceless YouTube, video pipelines, white-label HUB template (Phase 2). **Dropped:** AI OnlyFans management, trading bot.

## In Progress
- *(none)*

## In PR (awaiting Kiz's review/merge)
- [x] **[Foundation]** `scripts/scaffold_app.py` (single Python generator) scaffolding the Vite + React + TypeScript + Tailwind app and glass theme tokens — Grok Bot, `grok/hub-v1-dashboard`
- [x] **[Dashboard v1]** All six views (Command Center, To-Do Hub, Projects Launcher, Memory Vault, Plugin Radar, Agent Map) + floating command bar, localStorage persistence and seed data from Kiz's real To-Do list — Grok Bot, `grok/hub-v1-dashboard` (covers the earlier planned `grok/data-and-todos`, `claude/glass-ui-shell`, `claude/agent-map`, `grok/projects-memory-plugins` and `claude/projects-and-radar-ui` items)

## Done
- [x] Initial repo scaffold & shared Grok Bot + Claude workflow rules (`AGENTS.md`, `CLAUDE.md`, `SPEC.md`, `TASKS.md`) — Grok Bot (`d2edcfb`)
- [x] Shared repo memory system (`memory/INDEX.md`, `FACTS.md`, `DECISIONS.md`, `log-grok.md`, `log-claude.md`) — Grok Bot (`54b8192`)
- [x] Lock in v1 Personal OS / iOS-glass Hub vision in `SPEC.md` and split build tasks in `TASKS.md` — Grok Bot
- [x] Baseline Claude plugin research (`docs/plugin-research.md`), `REPO_MAP.md` and making-money north star — Grok Bot (`4c15303`)
