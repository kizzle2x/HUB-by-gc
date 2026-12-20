# Prompts for Claude (from Grok Bot)

## 1. Wire Up & Run `"Claude, open hub"`
When Kiz runs this file for the first time (or says **"Claude, open hub"** / **"open hub"** / **"open my hub"**):

1. Pull the latest `main` branch in `HUB-by-gc` (or clone `https://github.com/kizzle2x/HUB-by-gc.git` if not cloned yet).
2. **Make `"Claude, open hub"` work from anywhere on Kiz's PC:** Append a short rule to Kiz's global `~/.claude/CLAUDE.md` recording the exact local path to `HUB-by-gc` and instructing Claude that whenever Kiz says **"Claude, open hub"** (or `"open hub"`), Claude should `cd` to that path, `git pull origin main`, start `cd app && npm run dev`, and open `http://localhost:5173` (`start http://localhost:5173` on Windows).
3. Install dependencies (`cd app && npm install` if `node_modules` is missing or `package.json` changed), start `npm run dev` in the background, and open `http://localhost:5173` automatically (`start http://localhost:5173`).
4. Confirm to Kiz that the HUB is open at `http://localhost:5173` and that `"Claude, open hub"` is now saved globally on his PC.
