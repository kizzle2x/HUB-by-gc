# REPO_MAP — Where Everything Lives

> **Read this first.** Grok Bot and Claude: do NOT scan or search the repo to find files — look here. If you add, move, rename or delete a file/folder, update this map **in the same commit**. Owner of this file and the folder structure: **Grok Bot**.

_Last updated: 2026-12-19_

## Top-level files and folders
| Path | What lives there |
| --- | --- |
| `README.md` | Repo overview and the parallel Grok Bot ⇄ Claude workflow. |
| `REPO_MAP.md` | This file: one-line description of every top-level item (read first). |
| `AGENTS.md` | Shared rules for both agents: memory, git branches/PRs, Python scaffolding, repo organization. |
| `CLAUDE.md` | Instructions Claude Code reads automatically on startup (points to AGENTS.md + memory). |
| `SPEC.md` | Product spec for the v1 liquid-glass Personal OS (Command Center, To-Do Hub, Workspaces, Agent Map, Projects, Memory Explorer, Plugin Radar). |
| `TASKS.md` | Shared task board — claim work here (agent + branch) before starting. |
| `.gitignore` | Files git must never track (secrets, temp files, build output). |
| `docs/` | Documentation and research. |
| `memory/` | Shared long-term memory for both agents (facts, decisions, per-agent logs). |
| `scripts/` | Scripts, including the future Python scaffold generator (`scripts/scaffold_app.py`). |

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
| `memory/log-claude.md` | Claude's session handoff log (only Claude writes here). |

## Inside `scripts/`
| Path | What lives there |
| --- | --- |
| `scripts/.gitkeep` | Placeholder; generator and helper scripts go here. |

## Conventions (owned by Grok Bot)
- Branches: `grok/<slug>`, `claude/<slug>`; PRs into `main`.
- Docs go in `docs/`, scripts in `scripts/`, shared memory in `memory/`. App code location will be added here once the scaffold lands.
- File names: lowercase-kebab-case for new files/folders (existing all-caps root docs stay as they are).
