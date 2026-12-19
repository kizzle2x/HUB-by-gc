# Shared Decisions Log

| Date | Owner | Decision | Why |
| --- | --- | --- | --- |
| 2026-12-19 | Kiz | Use `kizzle2x/HUB-by-gc` as the shared repo for Grok Bot and Claude | Lets both agents work simultaneously on separate branches (`grok/*`, `claude/*`) with shared context. |
| 2026-12-19 | Kiz | Store shared memory in `memory/` inside the repo | Keeps both Grok Bot and Claude aligned across sessions with separate write logs (`log-grok.md`, `log-claude.md`) to avoid merge conflicts. |
