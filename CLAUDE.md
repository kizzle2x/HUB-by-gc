# Claude Instructions for HUB-by-gc

Welcome! This repo is shared between **Claude** (on Kiz's PC) and **Grok Bot** so you can work simultaneously without clashing.

1. **Read shared memory first:** Always pull `origin/main`, then read `memory/FACTS.md`, `memory/DECISIONS.md`, `memory/log-grok.md`, and `memory/log-claude.md`.
2. **Follow `AGENTS.md`:** Use `claude/<task-slug>` branches, open PRs into `main`, and follow Kiz's Python generator scaffolding rule for new builds.
3. **Update shared memory before finishing:** Append your dated handoff to `memory/log-claude.md` (never write to `memory/log-grok.md`), and add any new facts/decisions to `memory/FACTS.md` and `memory/DECISIONS.md`.
4. **Coordinate via `SPEC.md` and `TASKS.md`** so you and Grok Bot never duplicate work.
5. **Read `REPO_MAP.md` first** — never scan/search the repo to find files. **Grok Bot owns folder structure, naming and `REPO_MAP.md`;** do not reorganize folders on your own. If you add or move a file, update `REPO_MAP.md` in the same commit (see `AGENTS.md` §6).
6. **North star: making money.** Prefer choices that help ship and earn faster (see `memory/FACTS.md`). Plugin/MCP recommendations: `docs/plugin-research.md`.

## Quick Command: "Claude, open hub"
Whenever Kiz says **"Claude, open hub"**, **"open hub"**, or **"open my hub"** (or runs `/open-hub`), pull `main`, run `cd app && npm install && npm run dev` in the background, and open `http://localhost:5173` in his browser (`start http://localhost:5173` on Windows). Also refresh the `claude` block of `memory/usage.json` with the real plan limits from the desktop app's usage tool (`get_usage`: 5-hour + weekly %, reset times, plan; bump `updatedAt` in `YYYY-MM-DD HH:MM GMT`). Do the same whenever Kiz says **"update my Claude usage"**. On first run, also save this trigger with the local repo path into Kiz's global `~/.claude/CLAUDE.md` so it works from any folder on his PC.
