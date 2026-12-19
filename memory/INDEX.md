# Shared Repo Memory (`memory/`)

This folder is the **shared long-term memory** between **Grok Bot** and **Claude** for everything in `HUB-by-gc`.

## How Both Agents Use It
1. **At the start of every session (after `git pull origin main`):**
   - Read `memory/FACTS.md` (durable facts, preferences, environment)
   - Read `memory/DECISIONS.md` (locked-in architectural & product decisions)
   - Read both `memory/log-grok.md` and `memory/log-claude.md` (latest handoffs from each agent)
2. **Before finishing a session / opening a PR:**
   - Append a dated summary to **your own log file only** (`memory/log-grok.md` for Grok Bot, `memory/log-claude.md` for Claude). Separate log files prevent git merge conflicts when both agents work simultaneously.
   - Add any new lasting facts to `memory/FACTS.md` and any new product/tech decisions to `memory/DECISIONS.md`.
3. **Security rule:** Never store passwords, API keys, tokens, or personal financial details in `memory/`.
