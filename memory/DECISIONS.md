# Shared Decisions Log

| Date | Owner | Decision | Why |
| --- | --- | --- | --- |
| 2026-12-19 | Kiz | Use `kizzle2x/HUB-by-gc` as the shared repo for Grok Bot and Claude | Lets both agents work simultaneously on separate branches (`grok/*`, `claude/*`) with shared context. |
| 2026-12-19 | Kiz | Store shared memory in `memory/` inside the repo | Keeps both Grok Bot and Claude aligned across sessions with separate write logs (`log-grok.md`, `log-claude.md`) to avoid merge conflicts. |
| 2026-12-19 | Kiz | Build HUB-by-gc v1 as an iOS-style liquid-glass Personal OS Command Center (Command Center + Innovative To-Do Hub + Workspaces/Command Bar + Agent Map) | Fuses Kiz's To-Do List with the sleek futuristic hub aesthetic from the 4 inspiration Reels so Kiz can work from it daily. |
| 2026-12-19 | Kiz | Include Projects Launcher, Memory Explorer, and 3-day Claude Plugin Radar (`docs/plugin-research.md`) in HUB-by-gc | Gives Kiz one hub to open all projects, inspect shared agent memory, and stay on top of the best Claude plugins & MCP servers automatically every 3 days. |
| 2026-12-19 | Kiz | **North star: making money is the primary goal of HUB-by-gc and all projects/plugins built around it** | Every feature, plugin and workflow choice is ranked by how fast it helps Kiz ship and earn (SaaS, client work, payments, lead gen, automation). |
| 2026-12-19 | Kiz | Grok Bot owns repo structure & `REPO_MAP.md` to eliminate file-hunting usage | Both agents read `REPO_MAP.md` first instead of scanning the repo; Claude doesn't reorganize folders; any add/move updates `REPO_MAP.md` in the same commit. |

- **2026-12-20 (Claude):** Calendar income tracking reuses the existing `earnings` worked-day map (one source of truth with the weekend card); default day rate £185 is editable, with optional per-day overrides. Claude usage is synced into `memory/usage.json` by Claude from the desktop app's plan limits rather than typed by hand.
- **2026-12-20:** Added Verification/Approvals queue (`memory/approvals.json`), laptop + iPhone LAN/mobile access, and white-label customizable template strategy (`template/hub-v1-base` tag + `templateConfig.ts`) so Kiz can sell customized versions of HUB-by-gc.
- **2026-12-21 (Claude):** Template builds swap personal data at resolve time (Vite aliases), not with runtime `if`s: a runtime flag still bundles the data, so the buyer-ready copy could leak Kiz's notes. Checked by searching `dist/template`.
- **2026-12-21 (Claude):** Order of businesses: HVS first, then websites for trades using HVS's live site as the case study (`docs/next-moves.md`). Fastest cash from what Kiz already owns, and a real result sells better than a demo.
- **2026-12-21 — The 3 moves now:** HVS bookings (cash), TradeOS founding clients (big earner, outreach from 4 Jan), daily "Day N" videos on @handyvanservices (attention). DMS, the Gumroad template and the MTD pack are parked. See `docs/three-moves.md`.
- **2026-12-21 — AI Instagram account:** niche = satisfying AI builds ("Build #N" daily, 7–12s loops, labelled as AI, original subjects only). Money only after ~5k followers (brand deals with AI tools, prompt packs). See `docs/ai-account-plan.md`.
