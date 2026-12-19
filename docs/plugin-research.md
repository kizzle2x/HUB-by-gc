# Claude Code Plugin & MCP Research — Baseline

**Date:** 2026-12-19 · **Researched by:** Grok Bot for Kiz · **North star:** 💰 *Making money is the primary goal of HUB-by-gc and every project/plugin built around it.*

> Everything below was verified against live sources on 2026-12-19: Anthropic's plugin docs (https://code.claude.com/docs/en/plugins/anthropic-marketplaces and https://code.claude.com/docs/en/plugins/install), the official marketplace catalog (https://github.com/anthropics/claude-plugins-official, file `.claude-plugin/marketplace.json` — 316 plugins), the Claude Marketplace pages (claude.com/marketplace/plugins/…, install counts as of today), and each vendor's own install docs. Next refresh: ~2026-12-22 (3-day routine).

## How plugins work (30-second version)
- **Plugin** = a bundle of skills (instructions), slash commands, agents, hooks and/or MCP servers you install in one step.
- **MCP server** = a connector that lets Claude use an outside service (Stripe, GitHub, a browser…).
- **Install:** inside Claude Code run `/plugin install <name>@claude-plugins-official` (or browse `/plugin` → Discover). From a normal terminal: `claude plugin install <name>@claude-plugins-official`. Claude Code adds the official marketplace automatically. Need a plugin from another marketplace? `/plugin marketplace add <owner>/<repo>` first.
- **Add a raw MCP server:** `claude mcp add --transport http <name> <url>`, then `/mcp` to sign in.
- Anthropic's warning: only install plugins you trust — plugins can bundle MCP servers and code that Anthropic can't vouch for. Anything flagged "Can run code without asking" (ralph-loop, superpowers) deserves extra care.
- Renamed: `ralph-wiggum` → `ralph-loop`; the old `claude-community` and `claude-code-plugins` marketplaces are deprecated — use `claude-plugins-official`.

## ⭐ Top 5 "Install First" Starter Pack
Chosen for highest ROI on (1) shipping HUB-by-gc's glass UI and (2) getting paid.

| # | Plugin | Why first | Install |
|---|---|---|---|
| 1 | **frontend-design** | Makes the HUB look premium & client sites sellable | `/plugin install frontend-design@claude-plugins-official` |
| 2 | **Context7** | Up-to-date React/Tailwind/Vite/etc. docs → fewer bugs | `/plugin install context7@claude-plugins-official` |
| 3 | **Stripe** | Add payments/subscriptions = revenue | `/plugin install stripe@claude-plugins-official` |
| 4 | **Supabase** | Instant database + logins + storage for SaaS | `/plugin install supabase@claude-plugins-official` |
| 5 | **Vercel** | Deploy to a live URL in minutes | `/plugin install vercel@claude-plugins-official` |

**Next wave (right after):** Playwright (test UI), feature-dev + code-review (planned, reviewed changes), security-guidance (before taking any payments), GitHub MCP (PR workflow).

### Details for the Top 5
#### frontend-design
- **Official link:** https://claude.com/marketplace/plugins/frontend-design · source: https://github.com/anthropics/claude-plugins-public/tree/main/plugins/frontend-design · 1.13M installs (Anthropic-verified)
- **What it does (plain English):** Makes Claude design real, polished interfaces instead of generic 'AI-looking' ones — picks a clear style, proper fonts/colours, animations and layered depth before it writes code. It switches on automatically when you ask for UI.
- **How it helps you make money / ship faster:** This is the HUB's selling point: the iOS liquid-glass look. Also lets you ship client landing pages and dashboards that look premium (and sellable) in one pass.
- **Install / use with Claude Code:** `/plugin install frontend-design@claude-plugins-official`
- **Heads-up:** Then just ask: "Build the HUB Command Center screen in a dark liquid-glass style".

#### Context7
- **Official link:** https://claude.com/marketplace/plugins/context7 · source: https://github.com/anthropics/claude-plugins-public/tree/main/external_plugins/context7 · 417K installs · by Upstash
- **What it does (plain English):** Gives Claude live, version-correct documentation for libraries (React, Tailwind, Vite, Next.js, Supabase, Stripe…) so it stops guessing from old training data.
- **How it helps you make money / ship faster:** Fewer broken builds and less debugging time = faster shipping. Free to start (works without an API key; an optional key raises limits).
- **Install / use with Claude Code:** `/plugin install context7@claude-plugins-official`  
  Alternative: `npx ctx7 setup --claude` (OAuth + API key + auto-trigger skill) — https://github.com/upstash/context7/blob/master/docs/clients/claude-code.mdx
- **Heads-up:** Use by adding "use context7" to a prompt, e.g. "use context7 for the Supabase syntax for row-level security".

#### Stripe
- **Official link:** https://claude.com/marketplace/plugins/stripe · source: https://github.com/stripe/ai/tree/main/providers/claude/plugin · 61K installs · v0.17.4 · by Stripe
- **What it does (plain English):** Connects Claude to your Stripe account and Stripe's docs. It can help build and debug checkouts, subscriptions and payment flows, and look things up in your Stripe data.
- **How it helps you make money / ship faster:** The direct path to getting paid: add checkout, subscriptions and invoices to any app/SaaS/client site you build, with Stripe's own guidance instead of guesswork.
- **Install / use with Claude Code:** `/plugin install stripe@claude-plugins-official`  
  Alternative: `claude mcp add --transport http stripe https://mcp.stripe.com/` then run `/mcp` to sign in via OAuth (docs: https://docs.stripe.com/mcp)
- **Heads-up:** Start in Stripe **test mode** and use a restricted key/OAuth permissions — never paste live secret keys into chats or `memory/`.

#### Supabase
- **Official link:** https://claude.com/marketplace/plugins/supabase · source: https://github.com/supabase-community/supabase-plugin · 119K installs · v0.1.17
- **What it does (plain English):** Lets Claude manage your Supabase (hosted Postgres) projects: create tables, run SQL, set up logins (auth), file storage and edge functions, with bundled Supabase skills.
- **How it helps you make money / ship faster:** Gives every app a real backend (database + user accounts + storage) in minutes — the fastest way to turn a prototype into a SaaS people can sign up for and pay for.
- **Install / use with Claude Code:** `/plugin install supabase@claude-plugins-official`  
  Alternative: `claude mcp add --scope project --transport http supabase "https://mcp.supabase.com/mcp?features=docs%2Caccount%2Cdatabase%2Cdebugging%2Cdevelopment%2Cfunctions%2Cbranching%2Cfeedback%2Cnotebooks"` (docs: https://supabase.com/docs/guides/ai-tools/mcp)
- **Heads-up:** Point it at a dev/test project first; it can run SQL against whatever project you connect.

#### Vercel
- **Official link:** https://claude.com/marketplace/plugins/vercel · source: https://github.com/vercel/vercel-plugin · 228K installs · v0.58.3 · by Vercel
- **What it does (plain English):** Lets Claude deploy your web app to Vercel, check build status and logs, manage domains and environment settings — from inside Claude Code.
- **How it helps you make money / ship faster:** Idea → live URL in minutes. Quick previews for clients and a one-step way to launch paid products.
- **Install / use with Claude Code:** `/plugin install vercel@claude-plugins-official`  
  Alternative: `claude mcp add --transport http vercel https://mcp.vercel.com` (docs: https://vercel.com/docs/agent-resources/vercel-mcp)

## Categorized Breakdown
### A. Ship & Monetize Fast (deploy, database, payments, GitHub)
Stripe, Supabase and Vercel are in the Starter Pack above. The rest:

#### GitHub (official GitHub MCP)
- **Official link:** https://claude.com/marketplace/plugins/github · source: https://github.com/github/github-mcp-server · 319K installs
- **What it does (plain English):** Claude can create issues, open/review pull requests, search repos and use GitHub's API directly.
- **How it helps you make money / ship faster:** Runs the Grok Bot ⇄ Claude PR workflow in HUB-by-gc without leaving the terminal; speeds client repo work.
- **Install / use with Claude Code:** `/plugin install github@claude-plugins-official`  
  Alternative: `claude mcp add-json github '{"type":"http","url":"https://api.githubcopilot.com/mcp","headers":{"Authorization":"Bearer YOUR_GITHUB_PAT"}}'` (guide: https://github.com/github/github-mcp-server/blob/main/docs/installation-guides/install-claude.md)
- **Heads-up:** Use a fine-scoped personal access token; on Windows the guide notes `claude mcp add-json` can fail for HTTP servers — use `claude mcp add --transport http …` instead.

#### Cloudflare
- **Official link:** https://claude.com/marketplace/plugins/cloudflare · source: https://github.com/cloudflare/skills · 17.6K installs · v1.0.4
- **What it does (plain English):** Skills + Cloudflare's managed MCP servers for building on Workers, R2, DNS, security and performance. Cloudflare's API server (`https://mcp.cloudflare.com/mcp`) covers 2,500+ endpoints using ~1,000 tokens.
- **How it helps you make money / ship faster:** Very cheap/free hosting, domains and edge functions for client sites and small SaaS; low token cost keeps your Claude usage down.
- **Install / use with Claude Code:** `/plugin install cloudflare@claude-plugins-official`  
  Alternative: `/plugin marketplace add cloudflare/skills` (docs: https://developers.cloudflare.com/agents/model-context-protocol/cloudflare/servers-for-cloudflare/)

#### netlify-skills
- **Official link:** https://github.com/netlify/context-and-tools
- **What it does (plain English):** Netlify platform skills — functions, edge functions, blobs, forms, image CDN, config and deployment.
- **How it helps you make money / ship faster:** Alternative to Vercel for quick static/JAMstack client sites with built-in forms (lead capture).
- **Install / use with Claude Code:** `/plugin install netlify-skills@claude-plugins-official`
- **Heads-up:** Listed in the official marketplace catalog; I could not open an install-count page for it, so treat as lightly verified.

#### Neon
- **Official link:** https://github.com/anthropics/claude-plugins-official/blob/main/.claude-plugin/marketplace.json
- **What it does (plain English):** Manage Neon serverless Postgres projects and databases via the Neon MCP server + a Postgres skill.
- **How it helps you make money / ship faster:** Alternative to Supabase if you only need plain Postgres (cheap, scales to zero).
- **Install / use with Claude Code:** `/plugin install neon@claude-plugins-official`
- **Heads-up:** Verified as a catalog entry (`neon`) in the official marketplace.json; optional.

#### PayPal
- **Official link:** https://developer.paypal.com/
- **What it does (plain English):** PayPal's own plugin: payments, subscriptions, invoices and disputes via PayPal's APIs and MCP server.
- **How it helps you make money / ship faster:** Second payment option for clients/customers who won't use Stripe.
- **Install / use with Claude Code:** `/plugin install paypal@claude-plugins-official`

#### Resend
- **Official link:** https://resend.com
- **What it does (plain English):** Skills + MCP for sending/receiving email via Resend (email API, agent inbox, React Email templates, deliverability tips).
- **How it helps you make money / ship faster:** Transactional email (receipts, onboarding, lead follow-ups) for any SaaS or client build.
- **Install / use with Claude Code:** `/plugin install resend@claude-plugins-official`

### B. UI, Frontend & Browser Testing
frontend-design and Context7 are in the Starter Pack above.

#### Playwright MCP
- **Official link:** https://claude.com/marketplace/plugins/playwright · source: https://github.com/microsoft/playwright-mcp · 320K installs · by Microsoft
- **What it does (plain English):** Claude drives a real browser: opens pages, clicks, fills forms, takes screenshots and runs end-to-end checks using the page's accessibility tree (no vision model needed).
- **How it helps you make money / ship faster:** Claude can test its own UI and checkout flows before you see them → fewer bugs shipped to clients; also handy for scraping logged-in pages.
- **Install / use with Claude Code:** `/plugin install playwright@claude-plugins-official`  
  Alternative: `claude mcp add playwright npx @playwright/mcp@latest` (needs Node.js 20+; browser downloads on first use — docs: https://playwright.dev/mcp/installation)
- **Heads-up:** Runs a visible browser by default; pass `--headless` to hide it. Fine on your 16 GB RAM.

#### Figma
- **Official link:** https://claude.com/marketplace/plugins/figma · source: https://github.com/figma/mcp-server-guide · 168K installs
- **What it does (plain English):** Lets Claude read Figma files, components and design tokens and turn them into code.
- **How it helps you make money / ship faster:** Turns client Figma mockups into working front-ends fast.
- **Install / use with Claude Code:** `/plugin install figma@claude-plugins-official`  
  Alternative: `claude mcp add --scope user --transport http figma https://mcp.figma.com/mcp` (docs: https://developers.figma.com/docs/figma-mcp-server/remote-server-installation/)
- **Heads-up:** Only useful if you or clients actually design in Figma.

#### chrome-devtools-mcp
- **Official link:** https://github.com/anthropics/claude-plugins-official/blob/main/.claude-plugin/marketplace.json
- **What it does (plain English):** Control and inspect a live Chrome browser: performance traces, network analysis, console debugging.
- **How it helps you make money / ship faster:** Find why a page is slow/broken (SEO + conversion), quickly.
- **Install / use with Claude Code:** `/plugin install chrome-devtools-mcp@claude-plugins-official`
- **Heads-up:** Catalog entry verified in the official marketplace.json.

### C. Memory, Research & Knowledge
HUB-by-gc already has file-based shared memory in `memory/` — these add search and recall on top.

#### Firecrawl
- **Official link:** https://claude.com/marketplace/plugins/firecrawl · source: https://github.com/firecrawl/firecrawl-claude-plugin · 39K installs
- **What it does (plain English):** Scrapes, crawls and searches the web and returns clean markdown/structured data; includes an agent that gathers info from multiple sources.
- **How it helps you make money / ship faster:** Lead generation, competitor/pricing research and content scraping for client work.
- **Install / use with Claude Code:** `/plugin install firecrawl@claude-plugins-official`  
  Alternative: `claude mcp add --transport http firecrawl https://mcp.firecrawl.dev/v2/mcp-oauth` then `/mcp` to sign in (docs: https://docs.firecrawl.dev/quickstarts/claude-code)
- **Heads-up:** Account needed; check Firecrawl's pricing/credits before heavy scraping.

#### Exa Deep Research
- **Official link:** https://claude.com/marketplace/plugins/exa · source: https://exa.ai/docs/reference/exa-mcp · 5K installs · v3.7.0
- **What it does (plain English):** AI web search with deep multi-step research, people/company discovery and academic papers.
- **How it helps you make money / ship faster:** Finding prospects and researching companies before outreach or a pitch.
- **Install / use with Claude Code:** `/plugin install exa@claude-plugins-official`

#### Brave Search MCP (community-maintained by Brave)
- **Official link:** https://github.com/brave/brave-search-mcp-server
- **What it does (plain English):** Web, news, image, video and local search through Brave's API.
- **How it helps you make money / ship faster:** Cheap, privacy-friendly live search for market research.
- **Install / use with Claude Code:** `claude mcp add brave-search -e BRAVE_API_KEY=YOUR_KEY -- npx -y @brave/brave-search-mcp-server --transport stdio`
- **Heads-up:** Needs a free API key from https://api-dashboard.search.brave.com/app/keys. The `claude mcp add` line is built from the README's documented `npx -y @brave/brave-search-mcp-server --transport stdio` config + the `BRAVE_API_KEY` variable; the AI-answers tools need a paid plan. Not in the official marketplace.

#### Knowledge Graph Memory server
- **Official link:** https://github.com/modelcontextprotocol/servers/blob/main/src/memory/README.md
- **What it does (plain English):** Official MCP reference server that stores what Claude learns about you/projects as a local knowledge graph, so it remembers across chats.
- **How it helps you make money / ship faster:** Less re-explaining; persistent project context saves tokens.
- **Install / use with Claude Code:** `claude mcp add memory -- npx -y @modelcontextprotocol/server-memory`
- **Heads-up:** Requires Node.js 24+. Package `@modelcontextprotocol/server-memory` is documented in the README; the `claude mcp add` wrapper is built from its npx config. Optional — repo `memory/` files stay the source of truth for both agents.

#### remember
- **Official link:** https://github.com/Digital-Process-Tools/claude-remember
- **What it does (plain English):** Continuous memory for Claude Code: summarises and compresses conversations into tiered daily logs so Claude remembers yesterday.
- **How it helps you make money / ship faster:** Saves re-briefing time every session.
- **Install / use with Claude Code:** `/plugin install remember@claude-plugins-official`
- **Heads-up:** Third-party plugin hosted in the official catalog; read its README before enabling.

#### claude-md-management
- **Official link:** https://claude.com/marketplace/plugins/claude-md-management · source: https://github.com/anthropics/claude-plugins-official/tree/main/plugins/claude-md-management · 287K installs · by Anthropic
- **What it does (plain English):** Audits and improves `CLAUDE.md` files and captures session learnings into project memory.
- **How it helps you make money / ship faster:** Keeps HUB-by-gc's `CLAUDE.md` tight so Claude follows the rules with fewer wasted tokens.
- **Install / use with Claude Code:** `/plugin install claude-md-management@claude-plugins-official`

#### Notion
- **Official link:** https://claude.com/marketplace/plugins/notion · source: https://github.com/makenotion/claude-code-notion-plugin
- **What it does (plain English):** Search, create and update Notion pages/databases from Claude Code.
- **How it helps you make money / ship faster:** Client docs and project wikis, if you already use Notion.
- **Install / use with Claude Code:** `/plugin install notion@claude-plugins-official`  
  Alternative: `claude mcp add --transport http notion https://mcp.notion.com/mcp` (from Claude Code MCP docs)

#### Obsidian MCP (community, unofficial)
- **Official link:** https://mcp-obsidian.org/install
- **What it does (plain English):** Lets Claude read/search/write notes in your Obsidian vault.
- **How it helps you make money / ship faster:** Only if you keep notes in Obsidian.
- **Install / use with Claude Code:** `claude mcp add-json obsidian --scope user '{"type":"stdio","command":"npx","args":["@mauricio.wolff/mcp-obsidian@latest","/path/to/your/vault"]}'`
- **Heads-up:** Third-party, not Anthropic-reviewed — skip unless you use Obsidian.

### D. Official Claude Code Plugins & Workflow Boosters
All installed with `/plugin install <name>@claude-plugins-official` (or `claude plugin install …` in a normal terminal). Browse more with `/plugin` → Discover.

#### feature-dev
- **Official link:** https://claude.com/marketplace/plugins/feature-dev · source: https://github.com/anthropics/claude-plugins-public/tree/main/plugins/feature-dev · 256K installs · by Anthropic
- **What it does (plain English):** `/feature-dev <idea>` runs a 7-phase workflow: explore the codebase, design the architecture, build, then review — using specialised agents.
- **How it helps you make money / ship faster:** Turns a feature request into a planned, reviewed build with less back-and-forth.
- **Install / use with Claude Code:** `/plugin install feature-dev@claude-plugins-official`

#### code-review
- **Official link:** https://claude.com/marketplace/plugins/code-review · source: https://github.com/anthropics/claude-plugins-public/tree/main/plugins/code-review · 439K installs · by Anthropic
- **What it does (plain English):** `/code-review` reviews a pull request with several specialised agents and confidence scoring; `--comment` posts it on the PR.
- **How it helps you make money / ship faster:** A second pair of eyes on every PR (Grok ⇄ Claude branches) before client or customer code ships.
- **Install / use with Claude Code:** `/plugin install code-review@claude-plugins-official`

#### security-guidance
- **Official link:** https://claude.com/marketplace/plugins/security-guidance · source: https://github.com/anthropics/claude-plugins-official/tree/main/plugins/security-guidance · 242K installs · by Anthropic
- **What it does (plain English):** A hook that warns when Claude writes risky code (command injection, XSS, eval, hardcoded secrets, 25+ vulnerability classes) and reviews diffs at the end.
- **How it helps you make money / ship faster:** Protects you and clients once you handle logins and payments — a leak costs far more than the plugin.
- **Install / use with Claude Code:** `/plugin install security-guidance@claude-plugins-official`

#### commit-commands
- **Official link:** https://claude.com/marketplace/plugins/commit-commands · source: https://github.com/anthropics/claude-plugins-public/tree/main/plugins/commit-commands · 171K installs · by Anthropic
- **What it does (plain English):** Slash commands for committing, pushing and opening PRs.
- **How it helps you make money / ship faster:** Shaves minutes off every change.
- **Install / use with Claude Code:** `/plugin install commit-commands@claude-plugins-official`
- **Heads-up:** Docs use this as the example install.

#### pr-review-toolkit
- **Official link:** https://claude.com/marketplace/plugins/pr-review-toolkit · source: https://github.com/anthropics/claude-plugins-public/tree/main/plugins/pr-review-toolkit · 115K installs
- **What it does (plain English):** Review agents focused on comments, tests, error handling, type design and code simplification.
- **How it helps you make money / ship faster:** Deeper PR checks when quality matters.
- **Install / use with Claude Code:** `/plugin install pr-review-toolkit@claude-plugins-official`

#### ralph-loop
- **Official link:** https://claude.com/marketplace/plugins/ralph-loop · source: https://github.com/anthropics/claude-plugins-public/tree/main/plugins/ralph-loop · 197K installs
- **What it does (plain English):** Autonomous loop: re-feeds the same prompt until Claude says it's done (or hits an iteration limit): `/ralph-loop "prompt" --max-iterations 10 --completion-promise "DONE"`; cancel with `/cancel-ralph`.
- **How it helps you make money / ship faster:** Let Claude grind through well-defined tasks with tests while you work your shift.
- **Install / use with Claude Code:** `/plugin install ralph-loop@claude-plugins-official`
- **Heads-up:** Marketplace flags it **"Can run code without asking"** — always set `--max-iterations`. It replaces the deprecated `ralph-wiggum` plugin.

#### hookify
- **Official link:** https://claude.com/marketplace/plugins/hookify · source: https://github.com/anthropics/claude-plugins-public/tree/main/plugins/hookify · 60K installs · by Anthropic
- **What it does (plain English):** Create guard-rail hooks in plain English, e.g. `/hookify Warn me when I use rm -rf commands`; rules are saved as small markdown files.
- **How it helps you make money / ship faster:** Stops Claude repeating costly mistakes without you writing hook code.
- **Install / use with Claude Code:** `/plugin install hookify@claude-plugins-official`

#### skill-creator
- **Official link:** https://claude.com/marketplace/plugins/skill-creator · source: https://github.com/anthropics/claude-plugins-official/tree/main/plugins/skill-creator
- **What it does (plain English):** Create, improve and measure your own Claude skills.
- **How it helps you make money / ship faster:** Package your repeatable agency workflows (proposals, audits, onboarding) as reusable skills.
- **Install / use with Claude Code:** `/plugin install skill-creator@claude-plugins-official`

#### Superpowers (community, very popular)
- **Official link:** https://claude.com/marketplace/plugins/superpowers · source: https://github.com/obra/superpowers · 1.0M installs · v7.1.0
- **What it does (plain English):** A skills framework for disciplined development: brainstorm before building, test-driven development, systematic debugging, subagent-driven builds with built-in review.
- **How it helps you make money / ship faster:** Higher-quality output with fewer rewrites; popular but opinionated and slows quick hacks.
- **Install / use with Claude Code:** `/plugin install superpowers@claude-plugins-official`
- **Heads-up:** Marketplace flags it **"Can run code without asking"**. Try on one project first.

#### Anthropic Agent Skills (document-skills / example-skills)
- **Official link:** https://github.com/anthropics/skills
- **What it does (plain English):** Anthropic's public skills repo; `document-skills` bundles skills for working with Word, Excel, PowerPoint and PDF files.
- **How it helps you make money / ship faster:** Generate client proposals, invoices, decks and reports straight from Claude Code.
- **Install / use with Claude Code:** `/plugin marketplace add anthropics/skills  →  /plugin install document-skills@anthropic-agent-skills`
- **Heads-up:** Commands from the repo README.

#### claude-code-setup / mcp-server-dev / plugin-dev
- **Official link:** https://github.com/anthropics/claude-plugins-official/blob/main/.claude-plugin/marketplace.json
- **What it does (plain English):** Setup helper, plus tools to build your own MCP servers (`mcp-server-dev`) and plugins (`plugin-dev`).
- **How it helps you make money / ship faster:** Later: package your own tool as a plugin/MCP product.
- **Install / use with Claude Code:** `/plugin install mcp-server-dev@claude-plugins-official  (also: claude-code-setup, plugin-dev)`
- **Heads-up:** Catalog entries verified in the official marketplace.json.

### E. Lead Gen, Sales & Automation (for client / agency work)


#### Zapier
- **Official link:** https://github.com/zapier/zapier-mcp/tree/main/plugins/zapier
- **What it does (plain English):** Connects Claude to 8,000+ apps so it can trigger actions (add row, send email, create task).
- **How it helps you make money / ship faster:** Automate client workflows without writing integrations — billable agency work.
- **Install / use with Claude Code:** `/plugin install zapier@claude-plugins-official`

#### HubSpot Sales
- **Official link:** https://github.com/anthropics/claude-plugins-official/blob/main/.claude-plugin/marketplace.json
- **What it does (plain English):** Skills for running a HubSpot sales day: import contacts, ranked deal briefings, pipeline work.
- **How it helps you make money / ship faster:** Lead follow-up and CRM tidy-up for yourself or clients.
- **Install / use with Claude Code:** `/plugin install hubspot-sales@claude-plugins-official`
- **Heads-up:** Needs a HubSpot account; catalog entry `hubspot-sales` verified.

#### Linear / Sentry / Slack
- **Official link:** https://claude.com/marketplace/plugins/linear
- **What it does (plain English):** Issue tracking (Linear), error monitoring (Sentry, https://claude.com/marketplace/plugins/sentry) and Slack search/messaging.
- **How it helps you make money / ship faster:** Only when a client project needs them.
- **Install / use with Claude Code:** `/plugin install linear@claude-plugins-official · /plugin install sentry@claude-plugins-official · /plugin install slack@claude-plugins-official`

## Hooks — what they are & one safe starter
Hooks are small commands Claude Code runs automatically at set moments (e.g. after every file edit). Docs: https://docs.claude.com/en/docs/claude-code/hooks-guide. Add to `.claude/settings.json` in a project, then check with `/hooks`. Example from the docs — auto-format every edited file with Prettier (needs `jq` and Node):

```json
{
  "hooks": {
    "PostToolUse": [
      {
        "matcher": "Edit|Write",
        "hooks": [{ "type": "command", "command": "f=$(jq -r '.tool_input.file_path') && npx prettier --write --ignore-unknown \"$f\"" }]
      }
    ]
  }
}
```

Other documented uses: desktop notification when Claude needs you (`Notification` event) and blocking edits to protected files (`PreToolUse`). The easiest route is the **hookify** plugin above — describe the rule in plain English.

## Suggested install order for Kiz
1. Day 1: frontend-design, Context7 → start building the HUB UI.
2. When HUB needs accounts/data: Supabase. When it needs revenue: Stripe (test mode) + security-guidance.
3. When ready to show people: Vercel (or Cloudflare / netlify-skills).
4. Quality & speed: feature-dev, code-review, Playwright, commit-commands, hookify.
5. Client/agency work: Firecrawl / Exa (lead research), Resend, Zapier, document-skills.

## Light-hardware note (ROG Strix, 16 GB RAM, RTX 2060)
None of these need the GPU: they are cloud-hosted MCP servers or small Node processes. Only Playwright downloads browsers (a few hundred MB). Node.js 20+ is needed for Playwright; 24+ for the Memory server.

## Not included / not verified this run
- Generic "Fetch" MCP and "Postgres" MCP reference servers: not confirmed in this sweep (Supabase/Neon plugins cover Postgres). 
- Exact paid-plan prices for Firecrawl, Exa, Brave — check vendor pages before subscribing.
- Install counts are a snapshot from claude.com on 2026-12-19, not a quality guarantee.

## Sources
- https://code.claude.com/docs/en/plugins/anthropic-marketplaces · https://code.claude.com/docs/en/plugins/install · https://code.claude.com/docs/en/mcp
- https://github.com/anthropics/claude-plugins-official (+ `.claude-plugin/marketplace.json`) · https://github.com/anthropics/skills
- https://docs.stripe.com/mcp · https://supabase.com/docs/guides/ai-tools/mcp · https://playwright.dev/mcp/installation · https://docs.firecrawl.dev/quickstarts/claude-code
- https://vercel.com/docs/agent-resources/vercel-mcp · https://developers.cloudflare.com/agents/model-context-protocol/cloudflare/servers-for-cloudflare/ · https://developers.figma.com/docs/figma-mcp-server/remote-server-installation/
- https://github.com/github/github-mcp-server · https://github.com/modelcontextprotocol/servers/tree/main/src/memory · https://github.com/brave/brave-search-mcp-server · https://mcp-obsidian.org/install
