# ROLES — Who Does What (Grok Bot ⇄ Claude)

> Approved by Kiz on 2026-12-20. Both agents read this file, `REPO_MAP.md` and `memory/INDEX.md` at the start of every session.

## Claude — Deep Coding & Architecture
- Feature builds and multi-file refactors in `app/` (direct edits, never re-run `scripts/scaffold_app.py --force`).
- Backend / API / live-data wiring, database and Stripe integrations.
- Complex debugging.
- Executing detailed prompts from `prompts/for-claude.md` (drafted by Grok Bot).
- Branches: `claude/<slug>` → PR into `main`.

## Grok Bot — Scaffolding, Research, Ops & Quick Visuals
- Initial project scaffolding (single Python generator script), folder structure and `REPO_MAP.md` ownership.
- Live web / plugin / market research and recurring routines (e.g. the 3-day Claude plugin research → `docs/plugin-research.md`).
- Quick visual / UI passes (restyles, polish) and memory sync.
- Drafting ready-to-run prompts for Claude in `prompts/for-claude.md` (create the file when the first prompt is needed).
- Branches: `grok/<slug>` → PR into `main`.

## Shared Sync
- Both agents read `ROLES.md`, `REPO_MAP.md` and `memory/INDEX.md` first.
- Each writes only to its own log: `memory/log-grok.md` (Grok Bot) vs `memory/log-claude.md` (Claude).
- Shared quota is tracked in `memory/usage.json` (each agent updates only its own block with real numbers, never guesses). The dashboard's Command Center → AI Usage card reads it.
- Durable facts → `memory/FACTS.md`, decisions → `memory/DECISIONS.md`. Never store secrets in the repo.
- North star: making money. When a task could go either way, pick the owner by the lists above; if still unclear, note it in `TASKS.md`.
