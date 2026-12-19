# HUB-by-gc

Shared workspace repository for **Kiz**, **Grok Bot**, and **Claude** to build projects together simultaneously.

## How We Work Simultaneously
1. **Pull latest `main` first:** `git checkout main && git pull origin main`
2. **Use separate branches** so Grok Bot and Claude never overwrite each other:
   - Grok Bot works on `grok/<task-slug>`
   - Claude works on `claude/<task-slug>`
3. **Coordinate in the repo root:**
   - `AGENTS.md` / `CLAUDE.md` — shared rules & workflow
   - `SPEC.md` — project vision, video inspiration, and requirements
   - `TASKS.md` — who owns which task right now
4. **Merge via Pull Requests** into `main` once verified.
