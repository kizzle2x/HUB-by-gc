# REPO_MAP — Where Everything Lives

> **Read this first.** Grok Bot and Claude: do NOT scan or search the repo to find files — look here. If you add, move, rename or delete a file/folder, update this map **in the same commit**. Owner of this file and the folder structure: **Grok Bot**.

_Last updated: 2026-12-19 (v1 app scaffold)_

## Top-level files and folders
| Path | What lives there |
| --- | --- |
| `README.md` | Repo overview and the parallel Grok Bot ⇄ Claude workflow. |
| `REPO_MAP.md` | This file: one-line description of every top-level item (read first). |
| `ROLES.md` | Division of labor: Claude = deep coding & architecture; Grok Bot = scaffolding, research, ops, quick visuals; shared sync rules (read first). |
| `AGENTS.md` | Shared rules for both agents: memory, git branches/PRs, Python scaffolding, repo organization. |
| `CLAUDE.md` | Instructions Claude Code reads automatically on startup (points to AGENTS.md + memory). |
| `SPEC.md` | Product spec for the v1 liquid-glass Personal OS (Command Center, To-Do Hub, Workspaces, Agent Map, Projects, Memory Explorer, Plugin Radar). |
| `TASKS.md` | Shared task board — claim work here (agent + branch) before starting. |
| `.gitignore` | Files git must never track (secrets, temp files, build output). |
| `docs/` | Documentation and research. |
| `memory/` | Shared long-term memory for both agents (facts, decisions, per-agent logs). |
| `scripts/` | Scripts, including the Python scaffold generator (`scripts/scaffold_app.py`). |
| `app/` | The HUB-by-gc web app (Vite + React 18 + TypeScript + Tailwind + lucide-react). Run: `cd app && npm install && npm run dev`. |

## Inside `docs/`
| Path | What lives there |
| --- | --- |
| `docs/plugin-research.md` | Claude Code plugin / MCP / skills / hooks research (baseline 2026-12-19, refreshed every 3 days). Top 5 "Install First" list. |
| `docs/.gitkeep` | Keeps the folder in git. |

## Inside `memory/`
| Path | What lives there |
| --- | --- |
| `memory/INDEX.md` | How both agents read/write shared memory. |
| `memory/FACTS.md` | Durable facts, preferences, PC specs, standing rules, north star (making money). |
| `memory/DECISIONS.md` | Dated product/technical decisions and why. |
| `memory/log-grok.md` | Grok Bot's session handoff log (only Grok writes here). |
| `memory/usage.json
  - `memory/approvals.json` — Shared verification/approval queue & rules for Grok Bot and Claude` | Shared AI usage snapshot (Grok Bot real numbers; Claude block is null until synced). Read by the dashboard's AI Usage card. Each agent updates only its own block. |
| `memory/log-claude.md` | Claude's session handoff log (only Claude writes here). |

## Inside `scripts/`
| Path | What lives there |
| --- | --- |
| `scripts/scaffold_app.py` | ONE-TIME generator that wrote everything under `app/` (config, glass design system, state, 6 views, seed data). Refuses to overwrite unless `--force`. After the first run, edit `app/` files directly instead of re-running. |
| `scripts/.gitkeep` | Placeholder; generator and helper scripts go here. |

## Inside `app/`
| Path | What lives there |
| --- | --- |
| `app/package.json` | Scripts: `dev`, `build` (`tsc --noEmit && vite build`), `typecheck`, `preview`. |
| `app/index.html`, `app/vite.config.ts` (allows importing ../memory/usage.json
  - `memory/approvals.json` — Shared verification/approval queue & rules for Grok Bot and Claude in dev), `app/tsconfig.json`, `app/tailwind.config.js`, `app/postcss.config.js` | Vite / TypeScript / Tailwind config (glass shadows + animations live in `tailwind.config.js`). |
| `app/README.md` | How to run and where things live inside the app. |
| `app/public/favicon.svg` | App icon. |
| `app/src/main.tsx`, `app/src/App.tsx` | Entry point and shell (ambient orbs, sidebar, active view, command bar, toast). |
| `app/src/index.css` | Batman-obsidian base, accent CSS variables (`--accent`, `--accent-soft`, `--accent-glow`, `--accent-border` via `data-accent` on <html>) and iOS liquid-glass classes (`.glass`, `.glass-strong`, `.pill`, `.btn`, `.input`). |
| `app/src/types.ts` | All shared TypeScript types. |
| `app/src/data/usage.ts` | Types + formatters for `memory/usage.json
  - `memory/approvals.json` — Shared verification/approval queue & rules for Grok Bot and Claude` (imported directly, so the file stays the single source of truth). |
| `app/src/data/seedData.ts` | Seed tasks (Kiz's real To-Do list), projects, memory snapshot, plugin radar, agents. **Edit here to change seed content.** |
| `app/src/state/HubContext.tsx` | All state, localStorage persistence, focus-timer logic, export/reset. |
| `app/src/lib/` | `storage.ts` (localStorage hook), `time.ts` (Europe/London clock, weekend dates), `styles.ts` (colour maps, stage/workspace lists), `accent.ts` (Neon Pink / Tactical Green / Stealth Ice presets, persisted). |
| `app/src/components/` | `Sidebar.tsx` (sidebar + mobile nav + `NAV` list), `CommandBar.tsx` (floating Ctrl/Cmd+K bar), `TopBar.tsx` (Dynamic Island status pill + accent switcher), `UsageCard.tsx` (AI Usage card: Grok Bot + Claude, Claude % quick-log in localStorage), `ui.tsx` (Glass, Modal, headers, iOS Toggle + Segmented control). |
| `app/src/lib/jobs.ts` | Jobs pipeline helpers: services/sources lists, pay-week stats (enquiries, booked £, chase-today, win rate, bookings by source) and ready-to-send WhatsApp messages. |
| `app/src/views/` | `CommandCenter.tsx`, `Jobs.tsx` (Handy Van Services pipeline: Enquiry → Quoted → Booked → Done → Reviewed / Lost; command bar `job <name> <notes>` logs an enquiry), `TodoHub.tsx`, `Calendar.tsx` (month grid: mark worked days, day rate + per-day pay, day / Sun–Sat pay week / month / year income; shares `earnings` with the weekend card), `Projects.tsx`, `MemoryVault.tsx`, `PluginRadar.tsx`, `AgentMap.tsx`. |
| `app/node_modules/`, `app/dist/` | Generated, git-ignored. |

## Conventions (owned by Grok Bot)
- Branches: `grok/<slug>`, `claude/<slug>`; PRs into `main`.
- Docs go in `docs/`, scripts in `scripts/`, shared memory in `memory/`. App code lives in `app/` (see above).
- File names: lowercase-kebab-case for new files/folders (existing all-caps root docs stay as they are).

- `prompts/for-claude.md` — Ready-to-run task briefs and setup prompts written by Grok Bot for Claude
- `.claude/commands/open-hub.md` — Native `/open-hub` Claude Code slash command
