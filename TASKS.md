# Shared Task Board

> Update this file when claiming or finishing work so Grok Bot and Claude stay in sync.
> Remember: work on `grok/<slug>` or `claude/<slug>` branches and open PRs into `main`.

## Money Plan — priority order (see `docs/business-plan.md`)
> Lane 1 now: **more bookings for Handy Van Services** (Kiz's family man-and-van + carpentry business). Lane 2 from ~week 5: websites for other trades, with HVS as the case study. Lane 3: a capped winter test of **DMS DeliveryManShop**. Weekly numbers: enquiries, jobs booked, £ booked, reviews. Hub work only if it helps win or deliver paid work.

1. [ ] **[Kiz]** Fill in the HVS details (town + areas, WhatsApp, dad's name/years, starting prices, deposit, insurance, waste carrier licence). Everything below waits on these.
2. [ ] **[Claude — `claude/hvs-site`]** Handy Van Services one-page mobile site: services (van + carpentry), areas, "from £" prices, quote form (photos + postcode → WhatsApp), reviews, click-to-call. Plus all Google Business Profile text. Built as a reusable trade-site template for Lane 2.
3. [ ] **[Claude — `claude/jobs-pipeline`]** Jobs pipeline view: Enquiry → Quoted → Booked → Done → Reviewed; service, source, £, follow-up; weekly counts on the Command Center. Reused for Lane 2 leads later.
4. [ ] **[Grok Bot — `grok/hvs-local-research`]** For Kiz's area: local Facebook groups (and their advert rules), competitor man-and-van/handyman prices, letting agents / estate agents / furniture shops / storage units to approach as partners (business data only). Draft partner and group posts into `memory/approvals.json` for Kiz to approve and send himself.
5. [ ] **[Grok Bot — `grok/dms-test`]** DMS winter test: 1–2 hero products, UK supplier options and unit costs, pre-order vs small batch, where riders buy. Kiz decides the budget cap.
6. [ ] **[Claude — `claude/money-view`]** Money view on top of the Calendar: paid work + HVS jobs + (later) care plans; weekly target vs actual on the Sun–Sat pay week.
7. [ ] **[Claude — `claude/approvals-mobile-template`]** From `prompts/for-claude.md`: Approvals view (A) and iPhone LAN access (B); white-label template mode (C) moves to Phase 2.
8. [ ] **[Kiz]** Each week: reply within the hour, ask every customer for a review, 3 Instagram posts, one partner or Facebook group action.

## Paused until HVS numbers are moving
- [ ] **[Claude — `claude/glass-polish`]** Visual polish, animations, accessibility, PWA manifest.
- [ ] **[Claude — `claude/agent-map-v2`]** Live Agent Map from branches/PRs and `TASKS.md`.
- [ ] **[Grok Bot — `grok/memory-loader`]** Live markdown loader for `memory/*.md` and `docs/plugin-research.md`.
- [ ] **[Unclaimed]** Prompt Polisher agent.
- [ ] **[Unclaimed]** v2 sync: Supabase (or Cloudflare D1) between PC and phone; Stripe once client payments need it.
- [ ] **[Parked lanes]** Shorts/Reels monetisation, TikTok Shop affiliate, faceless YouTube, video pipelines, white-label HUB template (Phase 2). Video is used only to market HVS. **Dropped:** AI OnlyFans management, trading bot.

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
