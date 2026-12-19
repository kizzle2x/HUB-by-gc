# Project Spec — HUB-by-gc (Kiz's Personal OS & To-Do Hub)

> Locked in by Kiz on 2026-12-19 after reviewing the 4 inspiration Reels (2027 Glass Admin Dashboard, $5K CRM Command Center, Bennett-OS Personal OS, 23 AI Agents Company OS).

## 1. Vision & Core Idea
Transform Kiz's To-Do List into a sleek, futuristic **Personal OS Command Center ("HUB-by-gc")** — a single place Kiz can open every day and actually work from. Instead of a flat checklist, tasks live inside a spatial, high-clarity operational hub alongside live focus tracking, workspaces, and Kiz's AI agent ecosystem.

## 2. Visual Aesthetic & UX Direction
- **iOS-style Liquid / Frosted Glassmorphism:** Dark ambient canvas with subtle glowing purple/blue/cyan depth, translucent frosted-glass cards (`backdrop-filter: blur`), crisp 1px specular borders, soft inner highlights, and smooth micro-transitions.
- **High-clarity, zero-clutter density:** Information-rich like an operational command center, but calm and scannable on both desktop (ASUS ROG Strix) and mobile home screen.

## 3. Core v1 Modules
1. **Command Center (Home View)**
   - Personalized greeting, date/time (Europe/London), and quick search.
   - **Live Active Focus Timer:** Pin any task as "Active Now" with a running live timer (`0h 25m`) and quick pause/complete controls.
   - **Daily Progress & KPI Strip:** Tasks completed today (`X of Y`), active streak/focus time, and an optional quick earnings/work snapshot (e.g. Sat–Sun £185/day tracker).
   - **Today's Timeline / Up Next:** Scannable priority queue so Kiz immediately sees what to tackle next.
2. **Innovative To-Do Hub**
   - Evolves Kiz's existing To-Do List & research pipeline (`Inbox / Backlog → Research → Ready → Trying → Done`).
   - Quick-add task, tags/workspaces, priority pills, expandable notes/research reports, and instant filtering — styled as sleek interactive glass cards.
3. **Workspaces + Floating Command Bar**
   - Frosted left sidebar switching between **Command Center**, **To-Do Hub**, **Workspaces** (Life, Work, Projects, Research), and **Agent Map**.
   - **Floating Bottom Command Bar** (inspired by Personal OS): fast keyboard/tap bar to add a task, filter views, start a focus timer, or log a note to `memory/`.
4. **Live Agent Map View**
   - Interactive animated **node graph** visualizing Kiz's real ecosystem: `HUB-by-gc` (`main` + `memory/`), **Grok Bot**, **Claude**, **Research Bot**, and **Prompt Polisher**, showing roles, active tasks from `TASKS.md`, and how they connect.

## 4. Tech Stack & Architecture
- **Frontend:** Vite + React + TypeScript + Tailwind CSS (fast local dev on Kiz's ASUS ROG Strix, zero-cost deployment to Cloudflare Pages or Vercel, PWA-ready for phone home screen).
- **Scaffolding Rule:** Initial app scaffold MUST be generated via a single Python generator script (`scripts/scaffold_app.py`), verified, and then iterated via direct edits.
- **State / Storage (v1):** Clean JSON/localStorage persistence with easy import/export and a seed dataset migrated from Kiz's existing To-Do List so it feels alive immediately (ready to wire to Supabase / Cloudflare D1 in v2 for live multi-device sync).

## 5. Additional Core Modules (Added 2026-12-19)
5. **Projects Launcher & Hub**
   - Central directory of all Kiz's projects (GitHub repos, live app URLs, local PC paths, status badges, active branch/agent, quick-open links) so Kiz can access every project straight from the Hub.
6. **Live Memory Explorer / Memory Vault (glass interface)**
   - Clean glassmorphic viewer inside the Hub displaying shared repo memory (`memory/FACTS.md`, `memory/DECISIONS.md`, `memory/log-grok.md`, `memory/log-claude.md`) so Kiz can see what both Grok Bot and Claude remember at any time. Replaces raw text files with a visual vault.
   - **Pinned North Star & Core Facts:** glowing glass pills at the top (Making Money in gold with a pulsing glow, ASUS ROG Strix specs, Python scaffolding rule, Europe/London, Grok Bot owns REPO_MAP.md). Tap a pill to expand the full text and its source file.
   - **Decisions Timeline:** vertical timeline with glowing violet nodes; each decision is a frosted card with a date pill, owner and the "why" from `memory/DECISIONS.md`.
   - **Split Live Handoff Feed:** two side-by-side columns, Grok Bot (`log-grok.md`, cyan) vs Claude (`log-claude.md`, pink), newest first, each entry showing date, source file, title and summary.
   - **Search + filter pills:** instant search across title/body; pills `All`, `Facts`, `Decisions`, `Grok`, `Claude` re-shape the page (Facts shows the full fact grid; Grok/Claude collapse the feed to one column).
   - **+ Add Memory quick capture:** modal (type, title, details) saved to localStorage and badged browser-only. To share with the other agent, also commit it to the matching `memory/` file. Never store secrets.
   - **v1 data source:** a seeded snapshot of `memory/*.md` (2026-12-19) in `app/src/data/seedData.ts`; v2 adds a live markdown loader / GitHub sync.
   - **Visual language:** shared liquid-glass tokens: `bg-white/[0.06]`, `border-white/[0.12]`, `backdrop-blur-[20px]`, inner specular top highlight, hover elevation, violet/indigo/cyan ambient orbs.
7. **Plugin Radar (3-Day Research Feed)**
   - Dedicated view reading `docs/plugin-research.md` — automatically updated every 3 days by Grok Bot's recurring research routine covering the best Claude plugins, MCP servers, and workflow tools by category, with "Recommended / Installed / Skip" status pills.

## 6. Build Status (v1, 2026-12-19)
- v1 dashboard implemented in `app/` (generated by `scripts/scaffold_app.py`, branch `grok/hub-v1-dashboard`): Command Center, To-Do Hub, Projects Launcher, Memory Vault, Plugin Radar, Agent Map + floating command bar (Ctrl/Cmd+K).
- Run locally: `cd app && npm install && npm run dev`.
- Seeded from Kiz's real To-Do list (life-app `todo.md` / `todo-status.json`), `memory/` and `docs/plugin-research.md`.
