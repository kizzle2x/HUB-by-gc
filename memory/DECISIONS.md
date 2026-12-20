# Shared Decisions Log

| Date | Owner | Decision | Why |
| --- | --- | --- | --- |
| 2026-12-19 | Kiz | Use `kizzle2x/HUB-by-gc` as the shared repo for Grok Bot and Claude | Lets both agents work simultaneously on separate branches (`grok/*`, `claude/*`) with shared context. |
| 2026-12-19 | Kiz | Store shared memory in `memory/` inside the repo | Keeps both Grok Bot and Claude aligned across sessions with separate write logs (`log-grok.md`, `log-claude.md`) to avoid merge conflicts. |
| 2026-12-19 | Kiz | Build HUB-by-gc v1 as an iOS-style liquid-glass Personal OS Command Center (Command Center + Innovative To-Do Hub + Workspaces/Command Bar + Agent Map) | Fuses Kiz's To-Do List with the sleek futuristic hub aesthetic from the 4 inspiration Reels so Kiz can work from it daily. |
| 2026-12-19 | Kiz | Include Projects Launcher, Memory Explorer, and 3-day Claude Plugin Radar (`docs/plugin-research.md`) in HUB-by-gc | Gives Kiz one hub to open all projects, inspect shared agent memory, and stay on top of the best Claude plugins & MCP servers automatically every 3 days. |
| 2026-12-19 | Kiz | **North star: making money is the primary goal of HUB-by-gc and all projects/plugins built around it** | Every feature, plugin and workflow choice is ranked by how fast it helps Kiz ship and earn (SaaS, client work, payments, lead gen, automation). |
| 2026-12-19 | Kiz | Grok Bot owns repo structure & `REPO_MAP.md` to eliminate file-hunting usage | Both agents read `REPO_MAP.md` first instead of scanning the repo; Claude doesn't reorganize folders; any add/move updates `REPO_MAP.md` in the same commit. |

- **2026-12-20 (Claude, at Kiz's request "think deeper for the business"):** Grow what already earns first: Lane 1 = more bookings for Handy Van Services (Google profile, one-page site + quote form, reviews, partners, cross-selling van ⇄ carpentry); Lane 2 (from ~week 5) = websites + care plans for other trades with HVS as the case study; Lane 3 = DMS winter test with a budget cap Kiz sets. Hub features only if they help win or deliver paid work (next: HVS site, Jobs pipeline, Money view). Parked: audience-first lanes; dropped: AI OFM and trading bot. Outreach is sent by Kiz personally (UK PECR), never bulk-automated. See `docs/business-plan.md`.
- **2026-12-20:** Added Verification/Approvals queue (`memory/approvals.json`), laptop + iPhone LAN/mobile access, and white-label customizable template strategy (`template/hub-v1-base` tag + `templateConfig.ts`) so Kiz can sell customized versions of HUB-by-gc.
