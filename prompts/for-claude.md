# Prompts for Claude (from Grok Bot)

## 1. Wire Up & Run `"Claude, open hub"`
When Kiz runs this file for the first time (or says **"Claude, open hub"** / **"open hub"** / **"open my hub"**):

1. Pull the latest `main` branch in `HUB-by-gc` (or clone `https://github.com/kizzle2x/HUB-by-gc.git` if not cloned yet).
2. **Make `"Claude, open hub"` work from anywhere on Kiz's PC:** Append a short rule to Kiz's global `~/.claude/CLAUDE.md` recording the exact local path to `HUB-by-gc` and instructing Claude that whenever Kiz says **"Claude, open hub"** (or `"open hub"`), Claude should `cd` to that path, `git pull origin main`, start `cd app && npm run dev -- --host`, and open `http://localhost:5173` (`start http://localhost:5173` on Windows).
3. Install dependencies (`cd app && npm install` if `node_modules` is missing or `package.json` changed), start `npm run dev -- --host` in the background, and open `http://localhost:5173` automatically (`start http://localhost:5173`).
4. Print both the **laptop URL** (`http://localhost:5173`) and the **iPhone same-Wi-Fi LAN URL** (from Vite's `Network:` output, e.g. `http://192.168.x.x:5173`) so Kiz can open it on his laptop and iPhone immediately.

---

## 2. Feature Build Brief (Owned by Claude per `ROLES.md`)
Kiz approved the following 3 deliverables to build on a new feature branch (`claude/approvals-mobile-template`) and open a PR into `main`:

### A. Verification / Approvals Section (`ApprovalsView.tsx`)
- Add a dedicated **Verification / Approvals** view to the sidebar & mobile floating glass tab bar (with a live pending-count badge).
- Read initial state from `memory/approvals.json` (already created at repo root with `policy` and `items`).
- Match the exact **Batman obsidian (`#030305`) × iOS 26 dark liquid-glass + Neon Pink (`#FF2D78`)** aesthetic.
- Each pending item card displays: **Title**, **Requested By** (Grok Bot / Claude), **Category** (Spend / Outbound / Deploy / Repo), **Summary**, **Timestamp**, and crisp **Approve (Yes)** / **Reject (No)** pill buttons + optional short note.
- Include an editable **"What Needs Verification"** policy section displaying `policy.requireApprovalFor` vs `policy.autoAllowed` with iOS toggles.
- Persist decisions in `localStorage` with an **Export `approvals.json`** button (and optional tiny Vite dev middleware endpoint `/api/approvals` so local edits can write straight back to `memory/approvals.json` during dev!).

### B. Laptop + iPhone Access (Zero Friction)
- Update `app/package.json` `"dev"` script to `"vite --host"` (and set `server.host: true` in `app/vite.config.ts`) so Vite binds to LAN and prints the exact iPhone-accessible URL on startup.
- Verify the **mobile iOS viewport** (iPhone 16 Plus, 430×932) across all views including the new Verification view — no horizontal overflow, clean safe-area padding (`env(safe-area-inset-bottom)`) above the floating glass tab bar.
- Add a clean `docs/deploy-mobile.md` guide (or `vercel.json` config) for deploying to a password-protected / private URL later so Kiz can access the HUB on his iPhone even away from home Wi-Fi.

### C. Keep a Clean, Sellable White-Label Template
Kiz plans to **customize and potentially sell this dashboard as a white-label template**!
- Keep `template/hub-v1-base` git tag untouched as the clean v1 baseline.
- Extract all personal branding & default settings into a single clean config file **`app/src/config/templateConfig.ts`** (`appName`, `ownerName`, `northStar`, `defaultAccent`, `enabledModules`, `currency`, `timezone`).
- Add a **`template-seed`** mode (e.g. `app/src/data/templateSeed.ts` with clean generic demo data and zero personal info about Kiz) + a single toggle (`VITE_TEMPLATE_MODE=true` or script `npm run build:template`) so Kiz can export a clean, customizable buyer-ready copy anytime without leaking personal tasks, income, or memory!
- Run `npx tsc --noEmit && npm run build` and verify zero errors before opening the PR.

## First-Run Plugin Install (Requested Dec 20)
Run these commands in Claude Code right away to install Kiz's verified marketing skills pack (`coreyhaines31/marketingskills`, 67K+ stars):
```
/plugin marketplace add coreyhaines31/marketingskills
/plugin install marketing-skills
```
