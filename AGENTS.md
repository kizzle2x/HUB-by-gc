# Shared Agent Rules (Grok Bot + Claude)

These rules apply to **both Grok Bot and Claude** when working in `kizzle2x/HUB-by-gc`.

## 1. Parallel Git Workflow
- Always run `git fetch origin && git checkout main && git pull origin main` before starting new work.
- Never commit directly to `main` once active development starts; create a feature branch:
  - Grok Bot: `grok/<short-slug>`
  - Claude: `claude/<short-slug>`
- Open a Pull Request into `main` with a brief summary of what changed and how it was verified.
- Never force-push `main` or rewrite shared history.

## 2. Project Scaffolding Rule (Kiz's Standing Preference)
- For initial scaffolding on every new project build, write and run a **single Python generator script** to create the full file structure and seed files, verify the output, and then switch to direct file edits for iteration and fine-tuning.

## 3. Coordination & Handoffs
- Check `SPEC.md` for product requirements and `TASKS.md` before picking up work.
- Claim your task in `TASKS.md` (with your agent name and branch) so the other agent does not duplicate it.
- Keep commits small, clean, and well-scoped.

## 4. Environment Context
- Owner: Kiz (Europe/London timezone)
- Local PC: ASUS ROG Strix (16 GB RAM, NVIDIA RTX 2060 6 GB VRAM)
