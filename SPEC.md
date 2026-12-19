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
6. **Live Memory Explorer**
   - Clean glassmorphic viewer inside the Hub displaying shared repo memory (`memory/FACTS.md`, `memory/DECISIONS.md`, `memory/log-grok.md`, `memory/log-claude.md`) so Kiz can see what both Grok Bot and Claude remember at any time.
7. **Plugin Radar (3-Day Research Feed)**
   - Dedicated view reading `docs/plugin-research.md` — automatically updated every 3 days by Grok Bot's recurring research routine covering the best Claude plugins, MCP servers, and workflow tools by category, with "Recommended / Installed / Skip" status pills.
