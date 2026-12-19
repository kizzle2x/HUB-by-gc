# Shared Agent Rules (Grok Bot + Claude)

These rules apply to **both Grok Bot and Claude** when working in `kizzle2x/HUB-by-gc`.

## 1. Shared Repo Memory (Read First, Write Before Finishing)
- Every session starts by pulling `origin/main`, reading `REPO_MAP.md` (see §6), and then reading:
  - `memory/FACTS.md`
  - `memory/DECISIONS.md`
  - `memory/log-grok.md` and `memory/log-claude.md`
- Before ending a session or opening a PR:
  - Append a dated handoff note to **your own log file** (`memory/log-grok.md` for Grok Bot, `memory/log-claude.md` for Claude) so simultaneous work never causes merge conflicts.
  - Record new durable facts in `memory/FACTS.md` and new product/technical decisions in `memory/DECISIONS.md`.
- Never write secrets, passwords, or API keys into `memory/`.

## 2. Parallel Git Workflow
- Always run `git fetch origin && git checkout main && git pull origin main` before starting new work.
- Never commit directly to `main` once active development starts; create a feature branch:
  - Grok Bot: `grok/<short-slug>`
  - Claude: `claude/<short-slug>`
- Open a Pull Request into `main` with a brief summary of what changed and how it was verified.
- Never force-push `main` or rewrite shared history.

## 3. Project Scaffolding Rule (Kiz's Standing Preference)
- For initial scaffolding on every new project build, write and run a **single Python generator script** to create the full file structure and seed files, verify the output, and then switch to direct file edits for iteration and fine-tuning.

## 4. Coordination & Handoffs
- Check `SPEC.md` for product requirements and `TASKS.md` before picking up work.
- Claim your task in `TASKS.md` (with your agent name and branch) so the other agent does not duplicate it.
- Keep commits small, clean, and well-scoped.

## 5. Environment Context
- Owner: Kiz (Europe/London timezone)
- Local PC: ASUS ROG Strix (16 GB RAM, NVIDIA RTX 2060 6 GB VRAM)

## 6. Repo Organization & File Map
- **Grok Bot owns** the folder structure, naming conventions and `REPO_MAP.md`.
- **Both agents MUST read `REPO_MAP.md` first** to locate files — do not scan, glob or search the repo to find things (it wastes tokens/usage).
- **Claude does not reorganize folders on its own.** If a structure change is needed, ask Grok Bot (note it in `TASKS.md`).
- Whenever either agent adds, moves, renames or deletes a file or folder, update `REPO_MAP.md` **in the same commit**.
