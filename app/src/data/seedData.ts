import type { Agent, MemoryEntry, Plugin, Project, Task } from "../types";

/* ------------------------------------------------------------------ *
 * SEED DATA. Source of truth at generation time (2026-12-19):
 *   tasks   -> Kiz's real To-Do list (life-app todo.md + todo-status.json) + HUB-by-gc board
 *   memory  -> memory/FACTS.md, DECISIONS.md, log-grok.md, log-claude.md (snapshot)
 *   plugins -> docs/plugin-research.md (baseline 2026-12-19)
 * Edits made in the UI live in localStorage and never touch these seeds.
 * ------------------------------------------------------------------ */

const D = "2026-12-19";
const REPORT = "Research report ready in the Life App: reports/";

function task(
  n: number,
  title: string,
  workspace: Task["workspace"],
  priority: Task["priority"],
  stage: Task["stage"],
  notes: string,
): Task {
  return {
    id: "seed-" + n,
    title,
    workspace,
    priority,
    stage,
    notes,
    createdAt: D,
    completedAt: stage === "Done" ? D : undefined,
    elapsedSec: 0,
  };
}

export const SEED_TASKS: Task[] = [
  // --- Kiz's real To-Do list (todo.md + todo-status.json, stage mapped research->Research, trying->Trying) ---
  task(1, "Social media clipping automation (FFmpeg pipelines, YouTube/TikTok/Instagram upload APIs, costs, rate limits)", "Work", "High", "Trying",
    REPORT + "social-media-clipping-automation.md. Stage in the Life App: trying."),
  task(2, "Research AI-generated OnlyFans management (OFM): what is possible, platform policy and legal risks, realistic revenue", "Research", "Low", "Research",
    REPORT + "ai-onlyfans-management.md. Check OnlyFans ToS, age verification and disclosure rules before anything else."),
  task(3, "Research a multi-agent AI trading bot (20 agents, 18/20 consensus, GBP 10 test budget)", "Research", "Low", "Research",
    REPORT + "multi-agent-ai-trading-bot.md. Paper-trade first, no real money until backtested."),
  task(4, "Make money from short-form clips in 2026 (YouTube Shorts, Reels, TikTok monetization, payouts, niches)", "Work", "High", "Research",
    REPORT + "shorts-monetization-2026.md."),
  task(5, "Research how to make money with AI: practical income methods using AI skills in 2026", "Research", "High", "Research",
    REPORT + "make-money-with-ai-2026.md."),
  task(6, "Maximize earnings with TikTok Shop affiliate marketing (commissions, categories, content, scaling for UK creators)", "Work", "High", "Research",
    REPORT + "tiktok-shop-affiliate-uk-2026.md."),
  task(7, "Research every company and platform that pays for UGC videos (rates, requirements, how to apply)", "Work", "High", "Research",
    REPORT + "paid-ugc-platforms-2026.md. Goal: stack UGC alongside clipping bounties and TikTok Shop affiliate."),
  task(8, "Research automated video creation for three lanes: Roblox Brainrot, Story Time, streamer clipping", "Work", "Medium", "Research",
    REPORT + "video-creation-automation-2026.md."),
  task(9, "Research long-form faceless YouTube (8+ min videos, UK/US audience, GBP 1,000 budget)", "Work", "Medium", "Research",
    REPORT + "long-form-faceless-youtube-2026.md."),
  task(10, "Research niche Micro-SaaS and digital tools/templates (Etsy UK, Chrome extensions, small B2B tools)", "Projects", "High", "Research",
    REPORT + "micro-saas-and-digital-tools-2026.md. Pricing idea: GBP 9-29/mo or one-off; fastest path to recoup GBP 1,000."),
  task(11, "Set up the shared private GitHub repo bridging Grok Bot and Claude on PC", "Projects", "Medium", "Research",
    REPORT + "github-bridge-grokbot-claude.md. Done in practice: kizzle2x/HUB-by-gc exists, clone it on the PC."),
  task(12, "Build the autonomous short and long-form video pipeline (daily uploads, morning briefing, EOD views report)", "Projects", "Medium", "Research",
    REPORT + "video-automation-autonomy-spec.md."),
  task(13, "Repo ready by end of today: workflow rules, plugin inventory, autonomy spec, dashboard and to-do list for laptop handoff", "Projects", "High", "Trying",
    "In progress: this dashboard (grok/hub-v1-dashboard) is the dashboard piece. Stage in the Life App: trying."),

  // --- HUB-by-gc board (TASKS.md / conversation) ---
  task(14, "Run the HUB dashboard locally and review the PR (cd app && npm install && npm run dev)", "Projects", "High", "Ready",
    "Pull grok/hub-v1-dashboard, run it, then merge the PR into main."),
  task(15, "Install the Top 5 Claude Code plugins: frontend-design, context7, stripe, supabase, vercel", "Projects", "High", "Ready",
    "Run the five /plugin install lines inside Claude Code on the PC. Copy each one from the Plugin Radar. Start Stripe in test mode."),
  task(16, "Refresh Claude plugin and MCP research (routine runs every 3 days, next ~22 Dec 2026)", "Research", "Medium", "Backlog",
    "Grok Bot routine updates docs/plugin-research.md and pings the chat when it finds revenue-relevant picks."),
  task(17, "Initial repo scaffold and shared Grok Bot + Claude workflow rules (AGENTS.md, CLAUDE.md, SPEC.md, TASKS.md)", "Projects", "Medium", "Done",
    "Grok Bot, commit d2edcfb."),
  task(18, "Shared repo memory system (memory/FACTS, DECISIONS, log-grok, log-claude)", "Projects", "Medium", "Done",
    "Grok Bot, commit 54b8192."),
  task(19, "Baseline Claude plugin research and REPO_MAP.md (making money set as north star)", "Research", "Medium", "Done",
    "Grok Bot, commit 4c15303. Report: docs/plugin-research.md."),
];

export const SEED_PROJECTS: Project[] = [
  {
    id: "proj-hub",
    name: "HUB-by-gc",
    description: "Liquid-glass Personal OS: To-Do Hub, focus timer, shared agent memory, plugin radar and agent map. Built by Grok Bot and Claude in parallel.",
    status: "Active",
    stack: ["Vite", "React", "TypeScript", "Tailwind"],
    repoUrl: "https://github.com/kizzle2x/HUB-by-gc",
    branch: "grok/hub-v1-dashboard",
    localPath: "HUB-by-gc/app",
  },
  {
    id: "proj-life",
    name: "To-Do List / Life App",
    description: "Kiz's original to-do list and research pipeline: todo.md, todo-status.json and 13 research reports. Its tasks seed this Hub.",
    status: "Prototype",
    stack: ["Python", "HTML", "Markdown"],
    localPath: "life-app/ (todo.md, todo-status.json, reports/)",
  },
  {
    id: "proj-clip",
    name: "Social Media Clipping Automation",
    description: "FFmpeg clip pipelines with auto upload to YouTube Shorts, TikTok and Instagram. Currently in the Trying stage.",
    status: "Trying",
    stack: ["FFmpeg", "Upload APIs"],
    localPath: "life-app/reports/social-media-clipping-automation.md",
  },
  {
    id: "proj-radar",
    name: "Claude Plugins & MCP Research Routine",
    description: "Recurring Grok Bot routine (every 3 days, ~9:00 GMT) that refreshes docs/plugin-research.md with the best plugins for making money.",
    status: "Active",
    stack: ["Routine", "Markdown"],
    repoUrl: "https://github.com/kizzle2x/HUB-by-gc/blob/main/docs/plugin-research.md",
  },
];

const m = (
  id: string,
  kind: MemoryEntry["kind"],
  date: string,
  title: string,
  body: string,
  source: string,
  extra: Partial<MemoryEntry> = {},
): MemoryEntry => ({ id, kind, date, title, body, source, ...extra });

export const SEED_MEMORY: MemoryEntry[] = [
  // ---- memory/FACTS.md ----
  m("f-north", "fact", "2026-12-19", "North Star: Making Money",
    "Making money is the #1 primary goal of HUB-by-gc and all projects, plugins and tools built around it (ship web apps/SaaS/tools fast, automate workflows, client/agency work, payments, lead gen). Prioritize choices by revenue impact.",
    "memory/FACTS.md", { pinned: true }),
  m("f-pc", "fact", "2026-12-19", "ASUS ROG Strix: 16 GB RAM, RTX 2060 (6 GB)",
    "Kiz's local PC. Plan around 16 GB RAM and 6 GB VRAM: cloud-hosted tools first, nothing GPU-hungry.",
    "memory/FACTS.md", { pinned: true }),
  m("f-scaffold", "fact", "2026-12-17", "Scaffolding rule: one Python generator script",
    "For initial scaffolding on every new project build, write and run a single Python generator script to create the full file structure and seed files, verify the output, then switch to direct file edits for iteration.",
    "memory/FACTS.md", { pinned: true }),
  m("f-tz", "fact", "2026-12-19", "Owner timezone: Europe/London",
    "Kiz is in Europe/London. All times in the Hub use this zone.",
    "memory/FACTS.md", { pinned: true }),
  m("f-structure", "fact", "2026-12-19", "Grok Bot owns repo structure and REPO_MAP.md",
    "Read REPO_MAP.md first instead of searching the repo. Claude does not reorganize folders. Any add/move/rename updates REPO_MAP.md in the same commit.",
    "memory/FACTS.md", { pinned: true }),
  m("f-goal", "fact", "2026-12-19", "Current goal: a fresh take on the To-Do List",
    "Build a completely different take on the To-Do List app inside HUB-by-gc, inspired by the videos Kiz shared (glass admin dashboards, Command Center, Personal OS, agent node graph).",
    "memory/FACTS.md"),

  // ---- memory/DECISIONS.md ----
  m("d-repo", "decision", "2026-12-19", "Use kizzle2x/HUB-by-gc as the shared repo for Grok Bot and Claude",
    "Lets both agents work simultaneously on separate branches (grok/*, claude/*) with shared context.", "memory/DECISIONS.md", { owner: "Kiz" }),
  m("d-memory", "decision", "2026-12-19", "Store shared memory in memory/ inside the repo",
    "Keeps both agents aligned across sessions, with separate write logs (log-grok.md, log-claude.md) to avoid merge conflicts.", "memory/DECISIONS.md", { owner: "Kiz" }),
  m("d-vision", "decision", "2026-12-19", "Build v1 as an iOS-style liquid-glass Personal OS Command Center",
    "Command Center + innovative To-Do Hub + Workspaces/Command Bar + Agent Map: fuses the To-Do List with the sleek futuristic look from the 4 inspiration Reels so Kiz can work from it daily.", "memory/DECISIONS.md", { owner: "Kiz" }),
  m("d-extras", "decision", "2026-12-19", "Include Projects Launcher, Memory Explorer and a 3-day Claude Plugin Radar",
    "One hub to open all projects, inspect shared agent memory and stay on top of the best Claude plugins and MCP servers every 3 days.", "memory/DECISIONS.md", { owner: "Kiz" }),
  m("d-money", "decision", "2026-12-19", "North star: making money is the primary goal of everything built here",
    "Every feature, plugin and workflow choice is ranked by how fast it helps Kiz ship and earn (SaaS, client work, payments, lead gen, automation).", "memory/DECISIONS.md", { owner: "Kiz" }),
  m("d-map", "decision", "2026-12-19", "Grok Bot owns repo structure and REPO_MAP.md",
    "Eliminates file-hunting usage: both agents read REPO_MAP.md first, Claude does not reorganize folders, any add/move updates the map in the same commit.", "memory/DECISIONS.md", { owner: "Kiz" }),

  // ---- memory/log-grok.md ----
  m("g-4", "grok", "2026-12-19", "Built the v1 dashboard (scaffold_app.py)",
    "Generated app/ with scripts/scaffold_app.py: six glass views, focus timer, seeded from Kiz's real to-do list, memory/ and docs/plugin-research.md. Branch grok/hub-v1-dashboard, PR into main. Run: cd app && npm install && npm run dev.",
    "memory/log-grok.md"),
  m("g-3", "grok", "2026-12-19", "Baseline Claude plugin/MCP research + Repo Map",
    "Wrote docs/plugin-research.md. Top 5 Install First: frontend-design, Context7, Stripe, Supabase, Vercel. Next wave: Playwright, feature-dev, code-review, security-guidance, GitHub MCP. Added REPO_MAP.md and the file-map rule; recorded the making-money north star. Next: refresh ~2026-12-22.",
    "memory/log-grok.md"),
  m("g-2", "grok", "2026-12-19", "Added Projects Hub, Memory Explorer and 3-day plugin research cycle",
    "Expanded SPEC.md and TASKS.md with Projects Launcher, Memory Explorer and Plugin Radar. Created docs/plugin-research.md as the target of the recurring research routine.",
    "memory/log-grok.md"),
  m("g-1", "grok", "2026-12-19", "Locked in v1 spec and build split",
    "Watched Kiz's 4-Reel inspiration recording and confirmed the vision: iOS liquid-glass Personal OS with Command Center, focus timer, KPIs, Workspaces, command bar and live Agent Map. Wrote SPEC.md, split TASKS.md.",
    "memory/log-grok.md"),
  m("g-0", "grok", "2026-12-19", "Initial repo and shared memory setup",
    "Scaffolded kizzle2x/HUB-by-gc (README, AGENTS, CLAUDE, SPEC, TASKS) and memory/ (INDEX, FACTS, DECISIONS, log-grok, log-claude).",
    "memory/log-grok.md"),

  // ---- memory/log-claude.md ----
  m("c-0", "claude", "2026-12-19", "No handoff yet",
    "Claude has not written a handoff yet. After pulling main it will append dated entries to memory/log-claude.md before pushing a branch or PR.",
    "memory/log-claude.md"),
];

const INSTALL = (n: string) => "/plugin install " + n + "@claude-plugins-official";

export const PLUGINS: Plugin[] = [
  {
    id: "frontend-design", name: "frontend-design", tier: "top5", by: "Anthropic", installs: "1.13M installs",
    what: "Makes Claude design polished interfaces instead of generic AI-looking ones: picks a clear style, fonts, colours, animation and depth before writing code. Switches on automatically when you ask for UI.",
    roi: "This is the HUB's selling point (the liquid-glass look) and lets you ship premium client landing pages and dashboards in one pass.",
    install: INSTALL("frontend-design"), link: "https://claude.com/marketplace/plugins/frontend-design",
  },
  {
    id: "context7", name: "Context7", tier: "top5", by: "Upstash", installs: "417K installs",
    what: "Feeds Claude live, version-correct docs for React, Tailwind, Vite, Next.js, Supabase, Stripe and more so it stops guessing from old training data. No API key needed to start.",
    roi: "Fewer broken builds and less debugging time means faster shipping. Add 'use context7' to a prompt.",
    install: INSTALL("context7"), link: "https://claude.com/marketplace/plugins/context7",
  },
  {
    id: "stripe", name: "Stripe", tier: "top5", by: "Stripe", installs: "61K installs",
    what: "Connects Claude to your Stripe account and docs to build and debug checkouts, subscriptions and payment flows.",
    roi: "The direct path to getting paid: add checkout, subscriptions and invoices to any SaaS or client site. Start in TEST MODE and never paste live keys into chats or memory/.",
    install: INSTALL("stripe"), link: "https://claude.com/marketplace/plugins/stripe",
  },
  {
    id: "supabase", name: "Supabase", tier: "top5", by: "Supabase community", installs: "119K installs",
    what: "Lets Claude manage hosted Postgres projects: create tables, run SQL, set up logins (auth), file storage and edge functions.",
    roi: "A real backend (database + accounts + storage) in minutes: the fastest way to turn a prototype into a SaaS people can sign up for and pay for. Point it at a dev project first.",
    install: INSTALL("supabase"), link: "https://claude.com/marketplace/plugins/supabase",
  },
  {
    id: "vercel", name: "Vercel", tier: "top5", by: "Vercel", installs: "228K installs",
    what: "Lets Claude deploy your web app to Vercel, check build status and logs, and manage domains and environment settings from Claude Code.",
    roi: "Idea to live URL in minutes: quick client previews and a one-step way to launch paid products.",
    install: INSTALL("vercel"), link: "https://claude.com/marketplace/plugins/vercel",
  },
  {
    id: "playwright", name: "Playwright", tier: "next", by: "Microsoft", installs: "320K installs",
    what: "Claude drives a real browser: opens pages, clicks, fills forms, screenshots and runs end-to-end checks.",
    roi: "Claude tests its own UI and checkout flows before you see them, so fewer bugs reach clients. Needs Node 20+.",
    install: INSTALL("playwright"), link: "https://claude.com/marketplace/plugins/playwright",
  },
  {
    id: "feature-dev", name: "feature-dev", tier: "next", by: "Anthropic", installs: "256K installs",
    what: "/feature-dev <idea> runs a 7-phase workflow: explore the codebase, design the architecture, build, then review, using specialised agents.",
    roi: "Turns a feature request into a planned, reviewed build with less back-and-forth.",
    install: INSTALL("feature-dev"), link: "https://claude.com/marketplace/plugins/feature-dev",
  },
  {
    id: "code-review", name: "code-review", tier: "next", by: "Anthropic", installs: "439K installs",
    what: "/code-review reviews a pull request with several specialised agents and confidence scoring; --comment posts it on the PR.",
    roi: "A second pair of eyes on every Grok / Claude PR before client or customer code ships.",
    install: INSTALL("code-review"), link: "https://claude.com/marketplace/plugins/code-review",
  },
  {
    id: "security-guidance", name: "security-guidance", tier: "next", by: "Anthropic", installs: "242K installs",
    what: "A hook that warns when Claude writes risky code (injection, XSS, eval, hardcoded secrets, 25+ classes) and reviews diffs at the end.",
    roi: "Install before taking any logins or payments: a leak costs far more than the plugin.",
    install: INSTALL("security-guidance"), link: "https://claude.com/marketplace/plugins/security-guidance",
  },
  {
    id: "github", name: "GitHub MCP", tier: "next", by: "GitHub", installs: "319K installs",
    what: "Claude can create issues, open and review pull requests, and search repos through GitHub's API.",
    roi: "Runs the Grok Bot and Claude PR workflow in HUB-by-gc without leaving the terminal. Use a fine-scoped token.",
    install: INSTALL("github"), link: "https://claude.com/marketplace/plugins/github",
  },
  {
    id: "cloudflare", name: "Cloudflare", tier: "next", by: "Cloudflare", installs: "17.6K installs",
    what: "Skills plus managed MCP servers for Workers, R2, DNS, security and performance.",
    roi: "Very cheap or free hosting, domains and edge functions for client sites and small SaaS, with low token cost.",
    install: INSTALL("cloudflare"), link: "https://claude.com/marketplace/plugins/cloudflare",
  },
  {
    id: "firecrawl", name: "Firecrawl", tier: "next", by: "Firecrawl", installs: "39K installs",
    what: "Scrapes, crawls and searches the web and returns clean markdown or structured data.",
    roi: "Lead generation, competitor and pricing research for client work. Check credit pricing first.",
    install: INSTALL("firecrawl"), link: "https://claude.com/marketplace/plugins/firecrawl",
  },
  {
    id: "hookify", name: "hookify", tier: "next", by: "Anthropic", installs: "60K installs",
    what: "Create guard-rail hooks in plain English, e.g. /hookify Warn me when I use rm -rf.",
    roi: "Stops Claude repeating costly mistakes without you writing hook code.",
    install: INSTALL("hookify"), link: "https://claude.com/marketplace/plugins/hookify",
  },
];

export const AGENTS: Agent[] = [
  {
    id: "hub", name: "HUB-by-gc", role: "Shared repo and brain: main branch, memory/, SPEC.md, TASKS.md, REPO_MAP.md",
    status: "Online", branch: "main + memory/", x: 50, y: 50, tone: "violet",
    detail: "kizzle2x/HUB-by-gc. Every agent pulls main first, reads REPO_MAP.md and memory/, works on its own branch and opens a PR.",
    touches: ["memory/FACTS.md", "memory/DECISIONS.md", "TASKS.md", "REPO_MAP.md"],
  },
  {
    id: "grok", name: "Grok Bot", role: "Repo owner and builder: structure, REPO_MAP.md, memory, research, data layer",
    status: "Active", branch: "grok/hub-v1-dashboard", x: 17, y: 22, tone: "cyan",
    detail: "Owns folder structure and file map. Built this dashboard via scripts/scaffold_app.py and logs handoffs in memory/log-grok.md.",
    touches: ["scripts/scaffold_app.py", "memory/log-grok.md", "docs/plugin-research.md"],
  },
  {
    id: "claude", name: "Claude", role: "Claude Code on the PC: glass UI polish, Agent Map, plugin-powered builds",
    status: "Idle", branch: "claude/<slug> (none open yet)", x: 83, y: 22, tone: "pink",
    detail: "Waiting to git pull main. Iterates on app/ with direct edits on claude/* branches and logs in memory/log-claude.md.",
    touches: ["app/src/**", "memory/log-claude.md"],
  },
  {
    id: "research", name: "Research Bot", role: "Recurring plugin and MCP research that feeds the Plugin Radar",
    status: "Scheduled", branch: "Every 3 days ~09:00 GMT, next ~22 Dec 2026", x: 17, y: 78, tone: "amber",
    detail: "Grok Bot routine: researches the best Claude plugins and MCP servers for making money, updates docs/plugin-research.md and pings chat on useful finds.",
    touches: ["docs/plugin-research.md"],
  },
  {
    id: "polisher", name: "Prompt Polisher", role: "Turns rough ideas into sharp prompts before they hit Grok Bot or Claude",
    status: "Planned", branch: "Not built yet", x: 83, y: 78, tone: "emerald",
    detail: "Idea from the inspiration Reels. Not implemented in v1: a good first Claude branch once the shell is merged.",
    touches: ["TASKS.md"],
  },
];
