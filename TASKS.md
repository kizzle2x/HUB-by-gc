# Shared Task Board

> Update this file when claiming or finishing work so Grok Bot and Claude stay in sync.
> Remember: work on `grok/<slug>` or `claude/<slug>` branches and open PRs into `main`.

## Ready (v1 Build Split)
- [ ] **[Foundation]** Write `scripts/scaffold_app.py` (single Python generator script) to scaffold the Vite + React + TypeScript + Tailwind app structure & glassmorphism theme tokens — *Unclaimed (pick first!)*
- [ ] **[Grok Bot — `grok/data-and-todos`]** Build data models, localStorage/JSON persistence, seed migration from Kiz's existing To-Do List, and Live Focus Timer + Command Center state logic
- [ ] **[Claude — `claude/glass-ui-shell`]** Build the iOS-style liquid glass design system, responsive shell (left Workspaces sidebar, top bar, floating bottom command bar), and Command Center + To-Do Hub views
- [ ] **[Claude — `claude/agent-map`]** Build the interactive animated Agent Map node graph (`Grok Bot`, `Claude`, `Research Bot`, `Prompt Polisher`, `HUB-by-gc` / `memory/`)

## In Progress
- *(none yet)*

## Done
- [x] Initial repo scaffold & shared Grok Bot + Claude workflow rules (`AGENTS.md`, `CLAUDE.md`, `SPEC.md`, `TASKS.md`) — Grok Bot (`d2edcfb`)
- [x] Shared repo memory system (`memory/INDEX.md`, `FACTS.md`, `DECISIONS.md`, `log-grok.md`, `log-claude.md`) — Grok Bot (`54b8192`)
- [x] Lock in v1 Personal OS / iOS-glass Hub vision in `SPEC.md` and split build tasks in `TASKS.md` — Grok Bot
- [ ] **[Grok Bot — `grok/projects-memory-plugins`]** Wire Projects directory schema, `memory/` markdown loader, and `docs/plugin-research.md` feed into the Hub data layer
- [ ] **[Claude — `claude/projects-and-radar-ui`]** Add Projects Launcher, Memory Explorer, and Plugin Radar glass views to the sidebar & dashboard
