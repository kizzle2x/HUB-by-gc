#!/usr/bin/env python3
"""HUB-by-gc app scaffold generator (Kiz's standing rule: ONE Python generator script).

Generates the full Vite + React 18 + TypeScript + Tailwind + lucide-react app under ../app/
(config files, glass design system, state, six views, seed data from Kiz's real To-Do list,
shared memory/ and docs/plugin-research.md).

Usage:
    python3 scripts/scaffold_app.py          # create app/ (refuses to overwrite existing files)
    python3 scripts/scaffold_app.py --force  # regenerate and overwrite every generated file

After the first generation + verification, iterate with DIRECT file edits (do not re-run with --force
unless you intend to throw away hand edits). Then:
    cd app && npm install && npm run dev
"""
import pathlib
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent / "app"
FILES = {}


def f(path, content):
    FILES[path] = content.lstrip("\n")


f("package.json", r"""
{
  "name": "hub-by-gc",
  "private": true,
  "version": "0.1.0",
  "description": "HUB-by-gc - Kiz's liquid-glass Personal OS & To-Do Hub",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc --noEmit && vite build",
    "typecheck": "tsc --noEmit",
    "preview": "vite preview"
  },
  "dependencies": {
    "lucide-react": "^0.469.0",
    "react": "^18.3.1",
    "react-dom": "^18.3.1"
  },
  "devDependencies": {
    "@types/react": "^18.3.12",
    "@types/react-dom": "^18.3.1",
    "@vitejs/plugin-react": "^4.3.4",
    "autoprefixer": "^10.4.20",
    "postcss": "^8.4.49",
    "tailwindcss": "^3.4.17",
    "typescript": "~5.6.3",
    "vite": "^5.4.11"
  }
}
""")

f("index.html", r"""
<!doctype html>
<html lang="en-GB" class="dark">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
    <meta name="theme-color" content="#05060f" />
    <title>HUB-by-gc | Kiz's Personal OS</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
""")

f("public/favicon.svg", r"""
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#a78bfa"/>
      <stop offset="1" stop-color="#22d3ee"/>
    </linearGradient>
  </defs>
  <rect width="64" height="64" rx="18" fill="#0a0c1c"/>
  <rect x="4" y="4" width="56" height="56" rx="15" fill="none" stroke="url(#g)" stroke-width="2.5"/>
  <path d="M20 18v28M44 18v28M20 32h24" stroke="url(#g)" stroke-width="5" stroke-linecap="round"/>
</svg>
""")

f("vite.config.ts", r"""
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: { port: 5173, open: false },
});
""")

f("tsconfig.json", r"""
{
  "compilerOptions": {
    "target": "ES2020",
    "useDefineForClassFields": true,
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "skipLibCheck": true,
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "resolveJsonModule": true,
    "isolatedModules": true,
    "noEmit": true,
    "jsx": "react-jsx",
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true,
    "types": ["vite/client"]
  },
  "include": ["src"]
}
""")

f("postcss.config.js", r"""
export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
};
""")

f("tailwind.config.js", r"""
/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: { 950: "#05060f", 900: "#0a0c1c", 800: "#10132b" },
      },
      fontFamily: {
        sans: ["Inter", "SF Pro Display", "ui-sans-serif", "system-ui", "-apple-system", "Segoe UI", "Roboto", "sans-serif"],
        mono: ["JetBrains Mono", "ui-monospace", "SFMono-Regular", "Menlo", "Consolas", "monospace"],
      },
      boxShadow: {
        glass: "0 8px 32px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.22), inset 0 -1px 0 rgba(255,255,255,0.04)",
        lift: "0 18px 48px rgba(0,0,0,0.45), 0 0 0 1px rgba(167,139,250,0.12), inset 0 1px 0 rgba(255,255,255,0.3)",
        glow: "0 0 24px rgba(167,139,250,0.35)",
      },
      keyframes: {
        floaty: {
          "0%, 100%": { transform: "translate3d(0,0,0) scale(1)" },
          "50%": { transform: "translate3d(30px,-40px,0) scale(1.08)" },
        },
        dash: { to: { strokeDashoffset: "-24" } },
        pulseGlow: {
          "0%, 100%": { boxShadow: "0 0 14px rgba(250,204,21,0.25)" },
          "50%": { boxShadow: "0 0 30px rgba(250,204,21,0.55)" },
        },
        rise: {
          from: { opacity: "0", transform: "translateY(8px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        floaty: "floaty 18s ease-in-out infinite",
        "floaty-slow": "floaty 26s ease-in-out infinite reverse",
        dash: "dash 1.2s linear infinite",
        "pulse-glow": "pulseGlow 3s ease-in-out infinite",
        rise: "rise 0.35s ease-out both",
      },
    },
  },
  plugins: [],
};
""")

f("README.md", r"""
# HUB-by-gc app

Kiz's liquid-glass **Personal OS & To-Do Hub** (v1). Vite + React 18 + TypeScript + Tailwind CSS + lucide-react.

## Run it

    cd app && npm install && npm run dev

Then open http://localhost:5173. Everything you add or change is saved in this browser's localStorage
(use **To-Do Hub -> Export JSON** to back it up, **Reset** to go back to the seed data).

## Verify

    npm run build      # tsc --noEmit + vite build

## Views
Command Center - To-Do Hub - Projects - Memory Vault - Plugin Radar - Agent Map. Press Ctrl/Cmd+K for the floating command bar
(type add something to capture a task, or a view name to jump).

## Where things live
- src/data/seedData.ts - seed tasks (Kiz's real To-Do list), projects, memory snapshot, plugin radar, agents
- src/state/HubContext.tsx - all app state + localStorage persistence + focus timer logic
- src/views/ - the six views; src/components/ - shell, command bar and glass UI kit
- src/index.css + tailwind.config.js - liquid-glass design tokens

Generated by scripts/scaffold_app.py (one-time scaffold). Iterate with direct edits.
""")

f("src/main.tsx", r"""
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
""")

f("src/vite-env.d.ts", r"""
/// <reference types="vite/client" />
""")

f("src/types.ts", r"""
export type ViewId = "command" | "todo" | "projects" | "memory" | "plugins" | "agents";
export type Workspace = "Life" | "Work" | "Projects" | "Research";
export type Stage = "Backlog" | "Research" | "Ready" | "Trying" | "Done";
export type Priority = "High" | "Medium" | "Low";

export interface Task {
  id: string;
  title: string;
  workspace: Workspace;
  priority: Priority;
  stage: Stage;
  notes: string;
  createdAt: string;
  completedAt?: string;
  elapsedSec: number;
}

export type ProjectStatus = "Active" | "Prototype" | "Trying" | "Paused" | "Done";

export interface Project {
  id: string;
  name: string;
  description: string;
  status: ProjectStatus;
  stack: string[];
  repoUrl?: string;
  liveUrl?: string;
  localPath?: string;
  branch?: string;
}

export type MemoryKind = "fact" | "decision" | "grok" | "claude";

export interface MemoryEntry {
  id: string;
  kind: MemoryKind;
  title: string;
  body: string;
  date: string;
  source: string;
  owner?: string;
  pinned?: boolean;
  custom?: boolean;
}

export type PluginStatus = "Recommended" | "Installed" | "Skip";

export interface Plugin {
  id: string;
  name: string;
  tier: "top5" | "next";
  by: string;
  installs?: string;
  what: string;
  roi: string;
  install: string;
  link: string;
}

export type AgentStatus = "Active" | "Idle" | "Scheduled" | "Planned" | "Online";

export interface Agent {
  id: string;
  name: string;
  role: string;
  status: AgentStatus;
  branch: string;
  detail: string;
  touches: string[];
  x: number;
  y: number;
  tone: "violet" | "cyan" | "amber" | "pink" | "emerald";
}

export interface TimerState {
  activeId: string | null;
  running: boolean;
  startedAt: number | null;
}
""")

f("src/lib/storage.ts", r"""
import { useEffect, useState } from "react";
import type { Dispatch, SetStateAction } from "react";

export const STORAGE_PREFIX = "hubbygc.v1.";

export function useLocalStorage<T>(key: string, initial: T): [T, Dispatch<SetStateAction<T>>] {
  const fullKey = STORAGE_PREFIX + key;
  const [value, setValue] = useState<T>(() => {
    try {
      const raw = window.localStorage.getItem(fullKey);
      if (raw !== null) return JSON.parse(raw) as T;
    } catch {
      /* ignore corrupt storage */
    }
    return initial;
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(fullKey, JSON.stringify(value));
    } catch {
      /* storage full or blocked */
    }
  }, [fullKey, value]);

  return [value, setValue];
}

export function clearHubStorage(): void {
  const keys: string[] = [];
  for (let i = 0; i < window.localStorage.length; i++) {
    const k = window.localStorage.key(i);
    if (k && k.startsWith(STORAGE_PREFIX)) keys.push(k);
  }
  keys.forEach((k) => window.localStorage.removeItem(k));
}
""")

f("src/lib/time.ts", r"""
import { useEffect, useState } from "react";

const TZ = "Europe/London";

function parts(d: Date): Record<string, string> {
  const fmt = new Intl.DateTimeFormat("en-GB", {
    timeZone: TZ,
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  });
  const out: Record<string, string> = {};
  fmt.formatToParts(d).forEach((p) => {
    out[p.type] = p.value;
  });
  return out;
}

export function greeting(d: Date): string {
  const h = parseInt(parts(d).hour, 10) % 24;
  if (h < 5) return "Burning the midnight oil";
  if (h < 12) return "Good morning";
  if (h < 18) return "Good afternoon";
  return "Good evening";
}

export function formatClock(d: Date): string {
  const p = parts(d);
  return p.hour + ":" + p.minute + ":" + p.second;
}

export function formatDateLong(d: Date): string {
  const p = parts(d);
  return p.weekday + ", " + p.day + " " + p.month + " " + p.year;
}

export function londonISODate(d: Date): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: TZ }).format(d);
}

export function formatElapsed(totalSec: number): string {
  const s = Math.max(0, Math.floor(totalSec));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = s % 60;
  return h + "h " + String(m).padStart(2, "0") + "m " + String(sec).padStart(2, "0") + "s";
}

export function formatShort(totalSec: number): string {
  const s = Math.max(0, Math.floor(totalSec));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  return h + "h " + String(m).padStart(2, "0") + "m";
}

function addDays(ymd: string, n: number): string {
  const [y, m, d] = ymd.split("-").map((x) => parseInt(x, 10));
  const dt = new Date(Date.UTC(y, m - 1, d, 12));
  dt.setUTCDate(dt.getUTCDate() + n);
  return dt.toISOString().slice(0, 10);
}

export interface Weekend {
  sat: string;
  sun: string;
  current: boolean;
}

/** The current (Sat/Sun) or next Saturday-Sunday pair in Europe/London. */
export function weekendDates(d: Date): Weekend {
  const ymd = londonISODate(d);
  const [y, m, day] = ymd.split("-").map((x) => parseInt(x, 10));
  const dow = new Date(Date.UTC(y, m - 1, day, 12)).getUTCDay();
  if (dow === 6) return { sat: ymd, sun: addDays(ymd, 1), current: true };
  if (dow === 0) return { sat: addDays(ymd, -1), sun: ymd, current: true };
  const sat = addDays(ymd, 6 - dow);
  return { sat, sun: addDays(sat, 1), current: false };
}

export function useNow(intervalMs = 1000): Date {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), intervalMs);
    return () => window.clearInterval(id);
  }, [intervalMs]);
  return now;
}
""")

f("src/data/seedData.ts", r"""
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
""")

f("src/index.css", r"""
@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  color-scheme: dark;
}

html,
body,
#root {
  min-height: 100%;
}

body {
  @apply bg-ink-950 font-sans text-white antialiased;
  background-image: radial-gradient(ellipse at 20% 0%, #14123a 0%, #080a1a 45%, #04050d 100%);
  background-attachment: fixed;
}

::selection {
  background: rgba(167, 139, 250, 0.45);
}

select option {
  background: #0a0c1c;
  color: #fff;
}

::-webkit-scrollbar {
  width: 10px;
  height: 10px;
}
::-webkit-scrollbar-thumb {
  background: rgba(255, 255, 255, 0.14);
  border-radius: 999px;
  border: 2px solid transparent;
  background-clip: padding-box;
}

@layer components {
  /* Frosted liquid-glass surface */
  .glass {
    @apply relative rounded-3xl border border-white/[0.12] bg-white/[0.06] bg-gradient-to-b from-white/[0.07] to-transparent shadow-glass backdrop-blur-[20px] backdrop-saturate-150;
  }
  .glass-hover {
    @apply transition duration-300 ease-out hover:-translate-y-0.5 hover:border-white/[0.22] hover:bg-white/[0.09] hover:shadow-lift;
  }
  .glass-strong {
    @apply relative rounded-3xl border border-white/[0.16] bg-white/[0.10] bg-gradient-to-b from-white/[0.12] to-transparent shadow-lift backdrop-blur-[28px] backdrop-saturate-150;
  }
  .pill {
    @apply inline-flex items-center gap-1.5 rounded-full border border-white/[0.14] bg-white/[0.07] px-3 py-1 text-xs font-medium text-white/80 backdrop-blur-xl transition;
  }
  .pill-active {
    @apply border-violet-300/50 bg-violet-400/25 text-white shadow-glow;
  }
  .btn {
    @apply inline-flex items-center justify-center gap-1.5 rounded-full border border-white/[0.14] bg-white/[0.08] px-3.5 py-1.5 text-xs font-semibold text-white/90 transition hover:border-white/30 hover:bg-white/[0.16] active:scale-95 disabled:cursor-not-allowed disabled:opacity-40;
  }
  .btn-primary {
    @apply border-violet-300/40 bg-gradient-to-r from-violet-500/70 to-cyan-500/60 text-white shadow-glow hover:from-violet-400/80 hover:to-cyan-400/70;
  }
  .btn-danger {
    @apply hover:border-rose-300/50 hover:bg-rose-500/25;
  }
  .input {
    @apply w-full rounded-2xl border border-white/[0.12] bg-black/25 px-3.5 py-2.5 text-sm text-white placeholder-white/35 outline-none backdrop-blur-xl transition focus:border-violet-300/60 focus:bg-black/35 focus:ring-2 focus:ring-violet-400/20;
  }
  .label {
    @apply mb-1 block text-[11px] font-semibold uppercase tracking-wider text-white/45;
  }
  .kpi-label {
    @apply text-[11px] font-semibold uppercase tracking-wider text-white/50;
  }
}
""")

f("src/lib/styles.ts", r"""
import type { AgentStatus, Priority, ProjectStatus, Stage } from "../types";

export const PRIORITY_STYLE: Record<Priority, string> = {
  High: "border-rose-300/40 bg-rose-400/20 text-rose-100",
  Medium: "border-amber-300/40 bg-amber-400/20 text-amber-100",
  Low: "border-emerald-300/40 bg-emerald-400/15 text-emerald-100",
};

export const STAGE_STYLE: Record<Stage, string> = {
  Backlog: "border-slate-300/30 bg-slate-400/15 text-slate-100",
  Research: "border-indigo-300/40 bg-indigo-400/20 text-indigo-100",
  Ready: "border-cyan-300/40 bg-cyan-400/20 text-cyan-100",
  Trying: "border-fuchsia-300/40 bg-fuchsia-400/20 text-fuchsia-100",
  Done: "border-emerald-300/40 bg-emerald-400/20 text-emerald-100",
};

export const PROJECT_STATUS_STYLE: Record<ProjectStatus, string> = {
  Active: "border-emerald-300/40 bg-emerald-400/20 text-emerald-100",
  Prototype: "border-cyan-300/40 bg-cyan-400/20 text-cyan-100",
  Trying: "border-fuchsia-300/40 bg-fuchsia-400/20 text-fuchsia-100",
  Paused: "border-slate-300/30 bg-slate-400/15 text-slate-100",
  Done: "border-indigo-300/40 bg-indigo-400/20 text-indigo-100",
};

export const AGENT_STATUS_STYLE: Record<AgentStatus, string> = {
  Active: "border-emerald-300/40 bg-emerald-400/20 text-emerald-100",
  Online: "border-emerald-300/40 bg-emerald-400/20 text-emerald-100",
  Scheduled: "border-amber-300/40 bg-amber-400/20 text-amber-100",
  Idle: "border-slate-300/30 bg-slate-400/15 text-slate-100",
  Planned: "border-indigo-300/40 bg-indigo-400/20 text-indigo-100",
};

export const TONE_RING: Record<string, string> = {
  violet: "border-violet-300/60 shadow-[0_0_32px_rgba(167,139,250,0.55)]",
  cyan: "border-cyan-300/60 shadow-[0_0_32px_rgba(34,211,238,0.5)]",
  amber: "border-amber-300/60 shadow-[0_0_32px_rgba(251,191,36,0.45)]",
  pink: "border-pink-300/60 shadow-[0_0_32px_rgba(244,114,182,0.5)]",
  emerald: "border-emerald-300/60 shadow-[0_0_32px_rgba(52,211,153,0.45)]",
};

export const TONE_STROKE: Record<string, string> = {
  violet: "#a78bfa",
  cyan: "#22d3ee",
  amber: "#fbbf24",
  pink: "#f472b6",
  emerald: "#34d399",
};

export const STAGES: Stage[] = ["Backlog", "Research", "Ready", "Trying", "Done"];
export const WORKSPACES = ["Life", "Work", "Projects", "Research"] as const;
export const PRIORITIES: Priority[] = ["High", "Medium", "Low"];
export const PRIORITY_WEIGHT: Record<Priority, number> = { High: 0, Medium: 1, Low: 2 };
export const STAGE_WEIGHT: Record<Stage, number> = { Trying: 0, Ready: 1, Research: 2, Backlog: 3, Done: 4 };
""")

f("src/components/ui.tsx", r"""
import { useEffect } from "react";
import type { ReactNode } from "react";
import { X } from "lucide-react";

export function cx(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(" ");
}

export function Glass({
  children,
  className,
  hover,
  strong,
  onClick,
}: {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  strong?: boolean;
  onClick?: () => void;
}) {
  return (
    <div
      onClick={onClick}
      className={cx(strong ? "glass-strong" : "glass", hover && "glass-hover", onClick && "cursor-pointer", className)}
    >
      {children}
    </div>
  );
}

export function SectionTitle({ icon, title, hint, right }: { icon?: ReactNode; title: string; hint?: string; right?: ReactNode }) {
  return (
    <div className="mb-3 flex flex-wrap items-end justify-between gap-2">
      <div>
        <h2 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-white/80">
          {icon}
          {title}
        </h2>
        {hint && <p className="mt-0.5 text-xs text-white/45">{hint}</p>}
      </div>
      {right}
    </div>
  );
}

export function PageHeader({ title, subtitle, right }: { title: string; subtitle: string; right?: ReactNode }) {
  return (
    <header className="mb-6 flex flex-wrap items-end justify-between gap-3 animate-rise">
      <div>
        <h1 className="bg-gradient-to-r from-white via-violet-100 to-cyan-200 bg-clip-text text-3xl font-semibold tracking-tight text-transparent md:text-4xl">
          {title}
        </h1>
        <p className="mt-1 text-sm text-white/55">{subtitle}</p>
      </div>
      {right}
    </header>
  );
}

export function Modal({ title, onClose, children }: { title: string; onClose: () => void; children: ReactNode }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-sm" onClick={onClose}>
      <div className="glass-strong w-full max-w-lg animate-rise p-6" onClick={(e) => e.stopPropagation()}>
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-lg font-semibold">{title}</h3>
          <button className="btn !px-2" onClick={onClose} aria-label="Close">
            <X size={14} />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
""")

f("src/state/HubContext.tsx", r"""
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import type { ReactNode } from "react";
import { AGENTS, PLUGINS, SEED_MEMORY, SEED_PROJECTS, SEED_TASKS } from "../data/seedData";
import { STORAGE_PREFIX, clearHubStorage, useLocalStorage } from "../lib/storage";
import { londonISODate } from "../lib/time";
import type { MemoryEntry, Plugin, PluginStatus, Project, Stage, Task, TimerState, ViewId, Workspace } from "../types";

export const DAY_RATE_GBP = 185;
const STAGE_ORDER: Stage[] = ["Backlog", "Research", "Ready", "Trying", "Done"];

export type NewTask = Pick<Task, "title"> & Partial<Pick<Task, "workspace" | "priority" | "stage" | "notes">>;
export type NewProject = Omit<Project, "id">;
export type NewMemory = Pick<MemoryEntry, "kind" | "title" | "body">;

interface Hub {
  view: ViewId;
  setView: (v: ViewId) => void;
  workspaceFilter: Workspace | "All";
  setWorkspaceFilter: (w: Workspace | "All") => void;
  stageFilter: Stage | "All";
  setStageFilter: (s: Stage | "All") => void;

  tasks: Task[];
  addTask: (t: NewTask) => void;
  updateTask: (id: string, patch: Partial<Task>) => void;
  deleteTask: (id: string) => void;
  setStage: (id: string, stage: Stage) => void;
  cycleStage: (id: string) => void;
  resetTasks: () => void;

  timer: TimerState;
  focusTask: (id: string) => void;
  toggleTimer: () => void;
  pauseTimer: () => void;
  resetTimer: () => void;
  elapsedFor: (task: Task, nowMs: number) => number;
  totalFocusSec: (nowMs: number) => number;

  projects: Project[];
  addProject: (p: NewProject) => void;
  deleteProject: (id: string) => void;

  memories: MemoryEntry[];
  addMemory: (m: NewMemory) => void;
  deleteMemory: (id: string) => void;

  plugins: Plugin[];
  pluginStatus: Record<string, PluginStatus>;
  setPluginStatus: (id: string, s: PluginStatus) => void;

  earnings: Record<string, boolean>;
  toggleEarning: (ymd: string) => void;

  toast: string | null;
  notify: (msg: string) => void;

  exportJSON: () => void;
  resetAll: () => void;
}

const Ctx = createContext<Hub | null>(null);

export function useHub(): Hub {
  const v = useContext(Ctx);
  if (!v) throw new Error("useHub must be used inside HubProvider");
  return v;
}

function uid(prefix: string): string {
  return prefix + "-" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
}

export function HubProvider({ children }: { children: ReactNode }) {
  const [view, setView] = useState<ViewId>("command");
  const [workspaceFilter, setWorkspaceFilter] = useState<Workspace | "All">("All");
  const [stageFilter, setStageFilter] = useState<Stage | "All">("All");

  const [tasks, setTasks] = useLocalStorage<Task[]>("tasks", SEED_TASKS);
  const [timer, setTimer] = useLocalStorage<TimerState>("timer", { activeId: null, running: false, startedAt: null });
  const [projects, setProjects] = useLocalStorage<Project[]>("projects", SEED_PROJECTS);
  const [memories, setMemories] = useLocalStorage<MemoryEntry[]>("memories", SEED_MEMORY);
  const [pluginStatus, setPluginStatusMap] = useLocalStorage<Record<string, PluginStatus>>("pluginStatus", {});
  const [earnings, setEarnings] = useLocalStorage<Record<string, boolean>>("earnings", {});

  const [toast, setToast] = useState<string | null>(null);
  const toastTimer = useRef<number | undefined>(undefined);
  const notify = useCallback((msg: string) => {
    setToast(msg);
    window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(null), 2600);
  }, []);
  useEffect(() => () => window.clearTimeout(toastTimer.current), []);

  /* ---------- timer helpers ---------- */
  const elapsedFor = useCallback(
    (task: Task, nowMs: number): number => {
      const live = timer.running && timer.activeId === task.id && timer.startedAt ? (nowMs - timer.startedAt) / 1000 : 0;
      return task.elapsedSec + Math.max(0, live);
    },
    [timer],
  );

  const totalFocusSec = useCallback(
    (nowMs: number): number => tasks.reduce((sum, t) => sum + elapsedFor(t, nowMs), 0),
    [tasks, elapsedFor],
  );

  /** Fold the running segment into the active task's stored elapsed time. */
  const settle = useCallback(
    (list: Task[], tm: TimerState, nowMs: number): Task[] => {
      if (!tm.running || !tm.activeId || !tm.startedAt) return list;
      const add = Math.max(0, (nowMs - tm.startedAt) / 1000);
      return list.map((t) => (t.id === tm.activeId ? { ...t, elapsedSec: t.elapsedSec + add } : t));
    },
    [],
  );

  const pauseTimer = useCallback(() => {
    if (!timer.running) return;
    setTasks((prev) => settle(prev, timer, Date.now()));
    setTimer({ activeId: timer.activeId, running: false, startedAt: null });
  }, [timer, setTasks, setTimer, settle]);

  const toggleTimer = useCallback(() => {
    if (!timer.activeId) return;
    if (timer.running) {
      pauseTimer();
    } else {
      setTimer({ activeId: timer.activeId, running: true, startedAt: Date.now() });
    }
  }, [timer, pauseTimer, setTimer]);

  const resetTimer = useCallback(() => {
    if (!timer.activeId) return;
    const id = timer.activeId;
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, elapsedSec: 0 } : t)));
    setTimer({ activeId: id, running: false, startedAt: null });
  }, [timer, setTasks, setTimer]);

  const setStage = useCallback(
    (id: string, stage: Stage) => {
      const now = Date.now();
      setTasks((prev) => {
        const settled = timer.activeId === id ? settle(prev, timer, now) : prev;
        return settled.map((t) =>
          t.id === id
            ? { ...t, stage, completedAt: stage === "Done" ? londonISODate(new Date(now)) : undefined }
            : t,
        );
      });
      if (stage === "Done" && timer.activeId === id) {
        setTimer({ activeId: null, running: false, startedAt: null });
      }
    },
    [timer, setTasks, setTimer, settle],
  );

  const focusTask = useCallback(
    (id: string) => {
      const now = Date.now();
      setTasks((prev) => {
        const settled = timer.activeId && timer.activeId !== id ? settle(prev, timer, now) : prev;
        return settled.map((t) => (t.id === id && t.stage !== "Done" && t.stage !== "Trying" ? { ...t, stage: "Trying" as Stage } : t));
      });
      setTimer({ activeId: id, running: true, startedAt: now });
      notify("Focus started");
    },
    [timer, setTasks, setTimer, settle, notify],
  );

  /* ---------- tasks ---------- */
  const addTask = useCallback(
    (t: NewTask) => {
      const title = t.title.trim();
      if (!title) return;
      const task: Task = {
        id: uid("task"),
        title,
        workspace: t.workspace ?? "Life",
        priority: t.priority ?? "Medium",
        stage: t.stage ?? "Backlog",
        notes: t.notes ?? "",
        createdAt: londonISODate(new Date()),
        completedAt: t.stage === "Done" ? londonISODate(new Date()) : undefined,
        elapsedSec: 0,
      };
      setTasks((prev) => [task, ...prev]);
    },
    [setTasks],
  );

  const updateTask = useCallback(
    (id: string, patch: Partial<Task>) => setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, ...patch } : t))),
    [setTasks],
  );

  const deleteTask = useCallback(
    (id: string) => {
      setTasks((prev) => prev.filter((t) => t.id !== id));
      if (timer.activeId === id) setTimer({ activeId: null, running: false, startedAt: null });
    },
    [timer, setTasks, setTimer],
  );

  const cycleStage = useCallback(
    (id: string) => {
      const t = tasks.find((x) => x.id === id);
      if (!t) return;
      const next = STAGE_ORDER[(STAGE_ORDER.indexOf(t.stage) + 1) % STAGE_ORDER.length];
      setStage(id, next);
    },
    [tasks, setStage],
  );

  const resetTasks = useCallback(() => {
    setTasks(SEED_TASKS);
    setTimer({ activeId: null, running: false, startedAt: null });
    notify("To-Do Hub reset to seed data");
  }, [setTasks, setTimer, notify]);

  /* ---------- projects / memory / plugins / earnings ---------- */
  const addProject = useCallback(
    (p: NewProject) => setProjects((prev) => [{ ...p, id: uid("proj") }, ...prev]),
    [setProjects],
  );
  const deleteProject = useCallback((id: string) => setProjects((prev) => prev.filter((p) => p.id !== id)), [setProjects]);

  const addMemory = useCallback(
    (m: NewMemory) => {
      const entry: MemoryEntry = {
        id: uid("mem"),
        kind: m.kind,
        title: m.title.trim(),
        body: m.body.trim(),
        date: londonISODate(new Date()),
        source: "Added in HUB (this browser only)",
        custom: true,
      };
      setMemories((prev) => [entry, ...prev]);
    },
    [setMemories],
  );
  const deleteMemory = useCallback((id: string) => setMemories((prev) => prev.filter((m) => m.id !== id)), [setMemories]);

  const setPluginStatus = useCallback(
    (id: string, s: PluginStatus) => setPluginStatusMap((prev) => ({ ...prev, [id]: s })),
    [setPluginStatusMap],
  );

  const toggleEarning = useCallback(
    (ymd: string) => setEarnings((prev) => ({ ...prev, [ymd]: !prev[ymd] })),
    [setEarnings],
  );

  /* ---------- export / reset ---------- */
  const exportJSON = useCallback(() => {
    const data = {
      app: "HUB-by-gc",
      exportedAt: new Date().toISOString(),
      storagePrefix: STORAGE_PREFIX,
      tasks,
      projects,
      memories: memories.filter((m) => m.custom),
      pluginStatus,
      earnings,
      timer,
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "hub-by-gc-export-" + londonISODate(new Date()) + ".json";
    a.click();
    URL.revokeObjectURL(url);
    notify("Exported JSON");
  }, [tasks, projects, memories, pluginStatus, earnings, timer, notify]);

  const resetAll = useCallback(() => {
    clearHubStorage();
    window.location.reload();
  }, []);

  const value = useMemo<Hub>(
    () => ({
      view, setView, workspaceFilter, setWorkspaceFilter, stageFilter, setStageFilter,
      tasks, addTask, updateTask, deleteTask, setStage, cycleStage, resetTasks,
      timer, focusTask, toggleTimer, pauseTimer, resetTimer, elapsedFor, totalFocusSec,
      projects, addProject, deleteProject,
      memories, addMemory, deleteMemory,
      plugins: PLUGINS, pluginStatus, setPluginStatus,
      earnings, toggleEarning,
      toast, notify, exportJSON, resetAll,
    }),
    [
      view, workspaceFilter, stageFilter, tasks, addTask, updateTask, deleteTask, setStage, cycleStage, resetTasks,
      timer, focusTask, toggleTimer, pauseTimer, resetTimer, elapsedFor, totalFocusSec,
      projects, addProject, deleteProject, memories, addMemory, deleteMemory,
      pluginStatus, setPluginStatus, earnings, toggleEarning, toast, notify, exportJSON, resetAll,
    ],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function activeAgentCount(): { active: number; total: number; names: string[] } {
  const workers = AGENTS.filter((a) => a.id !== "hub");
  const live = workers.filter((a) => a.status === "Active" || a.status === "Scheduled");
  return { active: live.length, total: workers.length, names: live.map((a) => a.name) };
}
""")

f("src/components/Sidebar.tsx", r"""
import { Brain, FolderKanban, LayoutDashboard, ListChecks, Network, Puzzle, Sparkles, Target } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { WORKSPACES } from "../lib/styles";
import { useHub } from "../state/HubContext";
import type { ViewId } from "../types";
import { cx } from "./ui";

export interface NavItem {
  id: ViewId;
  label: string;
  icon: LucideIcon;
  aliases: string[];
}

export const NAV: NavItem[] = [
  { id: "command", label: "Command Center", icon: LayoutDashboard, aliases: ["home", "command", "center", "dashboard"] },
  { id: "todo", label: "To-Do Hub", icon: ListChecks, aliases: ["todo", "to-do", "tasks", "task"] },
  { id: "projects", label: "Projects", icon: FolderKanban, aliases: ["project", "launcher", "repos"] },
  { id: "memory", label: "Memory Vault", icon: Brain, aliases: ["memory", "vault", "facts", "decisions"] },
  { id: "plugins", label: "Plugin Radar", icon: Puzzle, aliases: ["plugin", "plugins", "radar", "mcp"] },
  { id: "agents", label: "Agent Map", icon: Network, aliases: ["agent", "agents", "map", "graph"] },
];

export function Sidebar() {
  const { view, setView, tasks, workspaceFilter, setWorkspaceFilter, setStageFilter } = useHub();

  return (
    <aside className="sticky top-4 m-4 hidden h-[calc(100vh-2rem)] w-64 shrink-0 flex-col md:flex">
      <div className="glass flex h-full flex-col p-4">
        <div className="mb-6 flex items-center gap-3 px-1">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-white/20 bg-gradient-to-br from-violet-500/60 to-cyan-400/50 shadow-glow">
            <Sparkles size={18} />
          </div>
          <div>
            <div className="text-base font-semibold leading-tight">HUB-by-gc</div>
            <div className="text-[11px] uppercase tracking-wider text-white/45">Kiz Personal OS</div>
          </div>
        </div>

        <nav className="space-y-1">
          {NAV.map((n) => {
            const Icon = n.icon;
            const active = view === n.id;
            return (
              <button
                key={n.id}
                onClick={() => setView(n.id)}
                className={cx(
                  "flex w-full items-center gap-3 rounded-2xl border px-3 py-2.5 text-sm font-medium transition",
                  active
                    ? "border-violet-300/40 bg-violet-400/20 text-white shadow-glow"
                    : "border-transparent text-white/65 hover:bg-white/[0.07] hover:text-white",
                )}
              >
                <Icon size={17} />
                {n.label}
              </button>
            );
          })}
        </nav>

        <div className="mb-2 mt-6 px-1 text-[11px] font-semibold uppercase tracking-wider text-white/40">Workspaces</div>
        <div className="space-y-1">
          {WORKSPACES.map((w) => {
            const open = tasks.filter((t) => t.workspace === w && t.stage !== "Done").length;
            const active = view === "todo" && workspaceFilter === w;
            return (
              <button
                key={w}
                onClick={() => {
                  setWorkspaceFilter(w);
                  setStageFilter("All");
                  setView("todo");
                }}
                className={cx(
                  "flex w-full items-center justify-between rounded-xl px-3 py-2 text-sm transition",
                  active ? "bg-white/[0.12] text-white" : "text-white/60 hover:bg-white/[0.07] hover:text-white",
                )}
              >
                <span>{w}</span>
                <span className="rounded-full bg-white/10 px-2 py-0.5 text-[11px] text-white/70">{open}</span>
              </button>
            );
          })}
        </div>

        <div className="mt-auto rounded-2xl border border-amber-300/25 bg-amber-300/10 p-3 text-xs text-amber-100/90">
          <div className="mb-1 flex items-center gap-1.5 font-semibold">
            <Target size={13} /> North Star
          </div>
          Making money. Every task, plugin and project is ranked by revenue impact.
        </div>
      </div>
    </aside>
  );
}

export function MobileNav() {
  const { view, setView } = useHub();
  return (
    <nav className="glass-strong fixed inset-x-3 bottom-3 z-30 flex justify-around p-1.5 md:hidden">
      {NAV.map((n) => {
        const Icon = n.icon;
        return (
          <button
            key={n.id}
            aria-label={n.label}
            onClick={() => setView(n.id)}
            className={cx(
              "flex flex-1 flex-col items-center gap-0.5 rounded-2xl py-2 text-[10px] transition",
              view === n.id ? "bg-violet-400/25 text-white" : "text-white/55",
            )}
          >
            <Icon size={18} />
            {n.label.split(" ")[0]}
          </button>
        );
      })}
    </nav>
  );
}
""")

f("src/components/CommandBar.tsx", r"""
import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import { Command, CornerDownLeft, Plus } from "lucide-react";
import { useHub } from "../state/HubContext";
import { NAV } from "./Sidebar";

export function CommandBar() {
  const { setView, addTask, notify, workspaceFilter } = useHub();
  const [text, setText] = useState("");
  const [open, setOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        inputRef.current?.focus();
        setOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const trimmed = text.trim();
  const q = trimmed.toLowerCase();
  const isAdd = /^add(\s|$)/i.test(trimmed);
  const addTitle = isAdd ? trimmed.slice(3).trim() : "";
  const matches = isAdd
    ? []
    : NAV.filter((n) => !q || n.label.toLowerCase().includes(q) || n.aliases.some((a) => a.includes(q)));

  const close = () => {
    setText("");
    setOpen(false);
    inputRef.current?.blur();
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (isAdd) {
      if (!addTitle) {
        notify("Type a task after add, e.g. add call the bank");
        return;
      }
      addTask({ title: addTitle, workspace: workspaceFilter === "All" ? "Life" : workspaceFilter, stage: "Backlog" });
      notify("Task added: " + addTitle);
      close();
    } else if (matches.length > 0) {
      setView(matches[0].id);
      close();
    } else if (trimmed) {
      notify("No view matches that. Try add <task> or a view name.");
    }
  };

  return (
    <div className="fixed bottom-24 left-1/2 z-40 w-[min(92vw,640px)] -translate-x-1/2 md:bottom-6">
      {open && (
        <div className="glass-strong mb-2 animate-rise p-2">
          {isAdd ? (
            <div className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm text-white/80">
              <Plus size={15} className="text-emerald-300" />
              {addTitle ? <span>Add task: <b className="text-white">{addTitle}</b></span> : <span>Type the task after add</span>}
              <CornerDownLeft size={14} className="ml-auto text-white/40" />
            </div>
          ) : (
            matches.map((n, i) => {
              const Icon = n.icon;
              return (
                <button
                  key={n.id}
                  type="button"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => {
                    setView(n.id);
                    close();
                  }}
                  className={"flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left text-sm transition hover:bg-white/10 " + (i === 0 ? "bg-white/[0.07]" : "")}
                >
                  <Icon size={16} className="text-violet-200" />
                  {n.label}
                  {i === 0 && <CornerDownLeft size={13} className="ml-auto text-white/40" />}
                </button>
              );
            })
          )}
          {!isAdd && matches.length === 0 && <div className="px-3 py-2 text-sm text-white/50">No matching view. Try: add buy milk</div>}
        </div>
      )}
      <form onSubmit={submit} className="glass-strong flex items-center gap-3 !rounded-full px-5 py-2.5">
        <Command size={16} className="shrink-0 text-violet-200" />
        <input
          ref={inputRef}
          value={text}
          onChange={(e) => setText(e.target.value)}
          onFocus={() => setOpen(true)}
          onBlur={() => setOpen(false)}
          onKeyDown={(e) => {
            if (e.key === "Escape") close();
          }}
          placeholder="add <task>  or jump to a view...   (Ctrl/Cmd + K)"
          className="min-w-0 flex-1 bg-transparent text-sm text-white placeholder-white/40 outline-none"
          aria-label="Command bar"
        />
        <kbd className="hidden rounded-md border border-white/15 bg-white/10 px-1.5 py-0.5 text-[10px] text-white/60 sm:block">Ctrl K</kbd>
      </form>
    </div>
  );
}
""")

f("src/App.tsx", r"""
import { CheckCircle2 } from "lucide-react";
import { CommandBar } from "./components/CommandBar";
import { MobileNav, Sidebar } from "./components/Sidebar";
import { HubProvider, useHub } from "./state/HubContext";
import { AgentMap } from "./views/AgentMap";
import { CommandCenter } from "./views/CommandCenter";
import { MemoryVault } from "./views/MemoryVault";
import { PluginRadar } from "./views/PluginRadar";
import { Projects } from "./views/Projects";
import { TodoHub } from "./views/TodoHub";

function Ambient() {
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden="true">
      <div className="absolute -left-32 -top-32 h-[520px] w-[520px] animate-floaty rounded-full bg-violet-600/30 blur-[120px]" />
      <div className="absolute right-[-120px] top-[18%] h-[460px] w-[460px] animate-floaty-slow rounded-full bg-indigo-500/25 blur-[120px]" />
      <div className="absolute bottom-[-160px] left-[28%] h-[520px] w-[520px] animate-floaty rounded-full bg-cyan-500/20 blur-[130px]" />
    </div>
  );
}

function Toast() {
  const { toast } = useHub();
  if (!toast) return null;
  return (
    <div className="glass-strong fixed right-4 top-4 z-[60] flex animate-rise items-center gap-2 px-4 py-2.5 text-sm">
      <CheckCircle2 size={16} className="text-emerald-300" />
      {toast}
    </div>
  );
}

function Shell() {
  const { view } = useHub();
  return (
    <div className="relative min-h-screen">
      <Ambient />
      <div className="relative z-10 flex min-h-screen">
        <Sidebar />
        <main className="min-w-0 flex-1 px-4 pb-52 pt-6 md:px-6 md:pb-32 lg:px-10">
          <div className="mx-auto max-w-6xl">
            {view === "command" && <CommandCenter />}
            {view === "todo" && <TodoHub />}
            {view === "projects" && <Projects />}
            {view === "memory" && <MemoryVault />}
            {view === "plugins" && <PluginRadar />}
            {view === "agents" && <AgentMap />}
          </div>
        </main>
      </div>
      <CommandBar />
      <MobileNav />
      <Toast />
    </div>
  );
}

export default function App() {
  return (
    <HubProvider>
      <Shell />
    </HubProvider>
  );
}
""")

f("src/views/CommandCenter.tsx", r"""
import { useMemo, useState } from "react";
import {
  Bot, Brain, CheckCheck, Clock, FolderKanban, Pause, Play, PoundSterling, Puzzle, RotateCcw, Search, Sparkles, Target, Timer, Zap,
} from "lucide-react";
import { Glass, SectionTitle, cx } from "../components/ui";
import { PRIORITY_STYLE, PRIORITY_WEIGHT, STAGE_STYLE, STAGE_WEIGHT } from "../lib/styles";
import { formatClock, formatDateLong, formatElapsed, formatShort, greeting, useNow, weekendDates } from "../lib/time";
import { DAY_RATE_GBP, activeAgentCount, useHub } from "../state/HubContext";
import type { Task } from "../types";

function dayLabel(ymd: string): string {
  return new Date(ymd + "T12:00:00Z").toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short", timeZone: "UTC" });
}

function TaskActions({ task }: { task: Task }) {
  const { focusTask, setStage, timer } = useHub();
  const isActive = timer.activeId === task.id;
  return (
    <div className="flex shrink-0 gap-1.5">
      <button className="btn btn-primary" onClick={() => focusTask(task.id)} disabled={isActive && timer.running}>
        <Zap size={12} /> Focus
      </button>
      <button className="btn" onClick={() => setStage(task.id, "Done")}>
        <CheckCheck size={12} /> Done
      </button>
    </div>
  );
}

function FocusTimer() {
  const { tasks, timer, toggleTimer, resetTimer, setStage, elapsedFor, focusTask } = useHub();
  const now = useNow(1000);
  const active = tasks.find((t) => t.id === timer.activeId) ?? null;
  const elapsed = active ? elapsedFor(active, now.getTime()) : 0;
  const R = 54;
  const C = 2 * Math.PI * R;
  const progress = active ? (elapsed % 1500) / 1500 : 0;
  const open = tasks.filter((t) => t.stage !== "Done");

  return (
    <Glass strong className="flex flex-col p-5 lg:col-span-2">
      <SectionTitle
        icon={<Timer size={15} />}
        title="Active Focus"
        right={
          timer.running ? (
            <span className="pill border-emerald-300/40 bg-emerald-400/20 text-emerald-100">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-300" /> Live
            </span>
          ) : (
            <span className="pill">{active ? "Paused" : "Idle"}</span>
          )
        }
      />
      <div className="flex flex-1 flex-col items-center gap-4 sm:flex-row">
        <div className="relative h-36 w-36 shrink-0">
          <svg viewBox="0 0 128 128" className="h-full w-full -rotate-90">
            <defs>
              <linearGradient id="ringGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#a78bfa" />
                <stop offset="1" stopColor="#22d3ee" />
              </linearGradient>
            </defs>
            <circle cx="64" cy="64" r={R} fill="none" stroke="rgba(255,255,255,0.09)" strokeWidth="8" />
            <circle
              cx="64" cy="64" r={R} fill="none" stroke="url(#ringGrad)" strokeWidth="8" strokeLinecap="round"
              strokeDasharray={C} strokeDashoffset={C * (1 - progress)}
              style={{ transition: "stroke-dashoffset 0.9s linear", filter: "drop-shadow(0 0 6px rgba(167,139,250,0.7))" }}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <div className="font-mono text-xl font-semibold tabular-nums">{formatElapsed(elapsed).replace(/ /g, "")}</div>
            <div className="text-[10px] uppercase tracking-wider text-white/45">25 min ring</div>
          </div>
        </div>

        <div className="min-w-0 flex-1 text-center sm:text-left">
          {active ? (
            <>
              <div className="text-xs uppercase tracking-wider text-white/45">Working on</div>
              <div className="mt-1 line-clamp-3 text-base font-medium leading-snug">{active.title}</div>
              <div className="mt-4 flex flex-wrap justify-center gap-2 sm:justify-start">
                <button className="btn btn-primary" onClick={toggleTimer}>
                  {timer.running ? <><Pause size={13} /> Pause</> : <><Play size={13} /> Start</>}
                </button>
                <button className="btn" onClick={resetTimer}>
                  <RotateCcw size={13} /> Reset
                </button>
                <button className="btn" onClick={() => setStage(active.id, "Done")}>
                  <CheckCheck size={13} /> Complete
                </button>
              </div>
            </>
          ) : (
            <>
              <div className="text-base font-medium">Nothing pinned yet</div>
              <p className="mt-1 text-sm text-white/55">Hit Focus on any task in Up Next, or pin one here to start the clock.</p>
              <select
                className="input mt-3"
                value=""
                onChange={(e) => e.target.value && focusTask(e.target.value)}
                aria-label="Pin a task to focus on"
              >
                <option value="">Pin a task and start...</option>
                {open.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.title.slice(0, 70)}
                  </option>
                ))}
              </select>
            </>
          )}
        </div>
      </div>
    </Glass>
  );
}

function Kpis() {
  const { tasks, totalFocusSec, timer, earnings, toggleEarning } = useHub();
  const now = useNow(1000);
  const done = tasks.filter((t) => t.stage === "Done").length;
  const pct = tasks.length ? Math.round((done / tasks.length) * 100) : 0;
  const focusSec = totalFocusSec(now.getTime());
  const focusedTasks = tasks.filter((t) => t.elapsedSec > 0 || t.id === timer.activeId).length;
  const wk = weekendDates(now);
  const days = [wk.sat, wk.sun];
  const earned = days.filter((d) => earnings[d]).length * DAY_RATE_GBP;
  const agents = activeAgentCount();

  return (
    <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
      <Glass hover className="p-4">
        <div className="kpi-label flex items-center gap-1.5"><CheckCheck size={13} /> Tasks Done</div>
        <div className="mt-2 text-3xl font-semibold tabular-nums">{done} <span className="text-lg font-normal text-white/50">of {tasks.length}</span></div>
        <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/10">
          <div className="h-full rounded-full bg-gradient-to-r from-violet-400 to-cyan-300 transition-all duration-500" style={{ width: pct + "%" }} />
        </div>
      </Glass>
      <Glass hover className="p-4">
        <div className="kpi-label flex items-center gap-1.5"><Clock size={13} /> Active Focus Time</div>
        <div className="mt-2 text-3xl font-semibold tabular-nums">{formatShort(focusSec)}</div>
        <div className="mt-3 text-xs text-white/50">{focusedTasks} task{focusedTasks === 1 ? "" : "s"} tracked{timer.running ? " - clock running" : ""}</div>
      </Glass>
      <Glass hover className="p-4">
        <div className="kpi-label flex items-center gap-1.5"><PoundSterling size={13} /> {wk.current ? "This weekend" : "Next weekend"}</div>
        <div className="mt-2 text-3xl font-semibold tabular-nums">
          {"£" + earned} <span className="text-lg font-normal text-white/50">/ {"£" + DAY_RATE_GBP * 2}</span>
        </div>
        <div className="mt-3 flex gap-1.5">
          {days.map((d) => (
            <button
              key={d}
              onClick={() => toggleEarning(d)}
              className={cx("pill !px-2 !py-0.5 text-[10px]", earnings[d] && "pill-active")}
              title={"Mark " + dayLabel(d) + " as worked (" + "£" + DAY_RATE_GBP + "/day)"}
            >
              {dayLabel(d)}
            </button>
          ))}
        </div>
      </Glass>
      <Glass hover className="p-4">
        <div className="kpi-label flex items-center gap-1.5"><Bot size={13} /> Active Agents</div>
        <div className="mt-2 text-3xl font-semibold tabular-nums">{agents.active} <span className="text-lg font-normal text-white/50">of {agents.total}</span></div>
        <div className="mt-3 truncate text-xs text-white/50">{agents.names.join(" - ")}</div>
      </Glass>
    </div>
  );
}

function UpNext() {
  const { tasks, timer } = useHub();
  const queue = useMemo(
    () =>
      tasks
        .filter((t) => t.stage !== "Done")
        .sort((a, b) => {
          if (a.id === timer.activeId) return -1;
          if (b.id === timer.activeId) return 1;
          return PRIORITY_WEIGHT[a.priority] - PRIORITY_WEIGHT[b.priority] || STAGE_WEIGHT[a.stage] - STAGE_WEIGHT[b.stage];
        })
        .slice(0, 6),
    [tasks, timer.activeId],
  );

  return (
    <div className="lg:col-span-3">
      <SectionTitle icon={<Target size={15} />} title="Up Next" hint="Highest priority first, then closest to done" />
      <div className="space-y-2.5">
        {queue.length === 0 && <Glass className="p-6 text-center text-sm text-white/55">All clear. Add a task with the command bar below.</Glass>}
        {queue.map((t) => (
          <Glass key={t.id} hover className={cx("flex flex-col gap-3 p-4 sm:flex-row sm:items-center", t.id === timer.activeId && "!border-violet-300/50 shadow-glow")}>
            <div className="min-w-0 flex-1">
              <div className="line-clamp-2 text-sm font-medium leading-snug">{t.title}</div>
              <div className="mt-2 flex flex-wrap gap-1.5">
                <span className={cx("pill !py-0.5 text-[10px]", PRIORITY_STYLE[t.priority])}>{t.priority}</span>
                <span className={cx("pill !py-0.5 text-[10px]", STAGE_STYLE[t.stage])}>{t.stage}</span>
                <span className="pill !py-0.5 text-[10px]">{t.workspace}</span>
                {t.id === timer.activeId && <span className="pill pill-active !py-0.5 text-[10px]">Active now</span>}
              </div>
            </div>
            <TaskActions task={t} />
          </Glass>
        ))}
      </div>
    </div>
  );
}

function SearchResults({ query }: { query: string }) {
  const { tasks, projects, memories, plugins, setView, setStage } = useHub();
  const q = query.trim().toLowerCase();
  const hit = (s: string) => s.toLowerCase().includes(q);
  const t = tasks.filter((x) => hit(x.title) || hit(x.notes)).slice(0, 5);
  const p = projects.filter((x) => hit(x.name) || hit(x.description)).slice(0, 3);
  const m = memories.filter((x) => hit(x.title) || hit(x.body)).slice(0, 4);
  const pl = plugins.filter((x) => hit(x.name) || hit(x.what)).slice(0, 3);
  const none = !t.length && !p.length && !m.length && !pl.length;

  const row = (key: string, icon: JSX.Element, label: string, sub: string, go: () => void) => (
    <button key={key} onClick={go} className="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left text-sm transition hover:bg-white/10">
      {icon}
      <span className="line-clamp-1 flex-1">{label}</span>
      <span className="text-[11px] text-white/45">{sub}</span>
    </button>
  );

  return (
    <Glass strong className="animate-rise p-3">
      {none && <div className="px-3 py-2 text-sm text-white/55">Nothing matches "{query}".</div>}
      {t.map((x) => (
        <div key={x.id} className="flex items-center gap-2 rounded-xl px-3 py-1.5 hover:bg-white/10">
          <Sparkles size={14} className="text-violet-200" />
          <span className="line-clamp-1 flex-1 text-sm">{x.title}</span>
          <span className={cx("pill !py-0.5 text-[10px]", STAGE_STYLE[x.stage])}>{x.stage}</span>
          {x.stage !== "Done" && (
            <button className="btn !py-0.5" onClick={() => setStage(x.id, "Done")}>Done</button>
          )}
        </div>
      ))}
      {p.map((x) => row("p" + x.id, <FolderKanban size={14} className="text-cyan-200" />, x.name, "Project", () => setView("projects")))}
      {m.map((x) => row("m" + x.id, <Brain size={14} className="text-pink-200" />, x.title, "Memory - " + x.kind, () => setView("memory")))}
      {pl.map((x) => row("l" + x.id, <Puzzle size={14} className="text-amber-200" />, x.name, "Plugin", () => setView("plugins")))}
    </Glass>
  );
}

export function CommandCenter() {
  const now = useNow(1000);
  const [query, setQuery] = useState("");

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-end justify-between gap-4 animate-rise">
        <div>
          <div className="text-sm text-white/50">{formatDateLong(now)} - London</div>
          <h1 className="bg-gradient-to-r from-white via-violet-100 to-cyan-200 bg-clip-text text-3xl font-semibold tracking-tight text-transparent md:text-4xl">
            {greeting(now)}, Kiz
          </h1>
          <div className="mt-1 font-mono text-lg tabular-nums text-white/70">{formatClock(now)}</div>
        </div>
        <div className="inline-flex animate-pulse-glow items-center gap-2 rounded-full border border-amber-300/50 bg-gradient-to-r from-amber-300/25 to-yellow-200/15 px-4 py-2 text-sm font-semibold text-amber-100 backdrop-blur-xl">
          <Target size={15} /> North Star: Making Money
        </div>
      </header>

      <div className="relative">
        <Search size={16} className="pointer-events-none absolute left-4 top-1/2 z-10 -translate-y-1/2 text-white/45" />
        <input
          className="input !rounded-full !py-3 pl-11"
          placeholder="Search tasks, projects, memory and plugins..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="Search the hub"
        />
      </div>
      {query.trim() && <SearchResults query={query} />}

      <Kpis />

      <div className="grid gap-6 lg:grid-cols-5">
        <FocusTimer />
        <UpNext />
      </div>
    </div>
  );
}
""")

f("src/views/TodoHub.tsx", r"""
import { useState } from "react";
import type { FormEvent } from "react";
import { ChevronDown, Download, Plus, RotateCcw, Trash2, Zap, CheckCheck } from "lucide-react";
import { Glass, PageHeader, SectionTitle, cx } from "../components/ui";
import { PRIORITIES, PRIORITY_STYLE, PRIORITY_WEIGHT, STAGES, STAGE_STYLE, STAGE_WEIGHT, WORKSPACES } from "../lib/styles";
import { formatShort } from "../lib/time";
import { useHub } from "../state/HubContext";
import type { Priority, Stage, Task, Workspace } from "../types";

function QuickAdd() {
  const { addTask, notify, workspaceFilter, stageFilter } = useHub();
  const [title, setTitle] = useState("");
  const [workspace, setWorkspace] = useState<Workspace>("Life");
  const [priority, setPriority] = useState<Priority>("Medium");
  const [stage, setStage] = useState<Stage>("Backlog");

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    addTask({
      title,
      workspace: workspaceFilter === "All" ? workspace : workspaceFilter,
      priority,
      stage: stageFilter === "All" ? stage : stageFilter,
    });
    notify("Task added");
    setTitle("");
  };

  return (
    <Glass className="p-4">
      <form onSubmit={submit} className="grid gap-3 md:grid-cols-12">
        <div className="md:col-span-12">
          <label className="label" htmlFor="qa-title">Quick add</label>
          <input id="qa-title" className="input" placeholder="What needs doing?" value={title} onChange={(e) => setTitle(e.target.value)} />
        </div>
        <div className="md:col-span-3">
          <label className="label" htmlFor="qa-ws">Workspace</label>
          <select id="qa-ws" className="input" value={workspace} onChange={(e) => setWorkspace(e.target.value as Workspace)}>
            {WORKSPACES.map((w) => <option key={w}>{w}</option>)}
          </select>
        </div>
        <div className="md:col-span-3">
          <label className="label" htmlFor="qa-pr">Priority</label>
          <select id="qa-pr" className="input" value={priority} onChange={(e) => setPriority(e.target.value as Priority)}>
            {PRIORITIES.map((p) => <option key={p}>{p}</option>)}
          </select>
        </div>
        <div className="md:col-span-3">
          <label className="label" htmlFor="qa-st">Stage</label>
          <select id="qa-st" className="input" value={stage} onChange={(e) => setStage(e.target.value as Stage)}>
            {STAGES.map((s) => <option key={s}>{s}</option>)}
          </select>
        </div>
        <div className="flex items-end md:col-span-3">
          <button type="submit" className="btn btn-primary w-full !py-2.5" disabled={!title.trim()}>
            <Plus size={14} /> Add task
          </button>
        </div>
      </form>
    </Glass>
  );
}

function TaskCard({ task }: { task: Task }) {
  const { focusTask, setStage, cycleStage, deleteTask, updateTask, timer } = useHub();
  const [open, setOpen] = useState(false);
  const done = task.stage === "Done";
  const isActive = timer.activeId === task.id;

  return (
    <Glass hover className={cx("p-4", isActive && "!border-violet-300/50 shadow-glow")}>
      <div className="flex items-start gap-3">
        <button
          aria-label={done ? "Reopen task" : "Mark done"}
          onClick={() => setStage(task.id, done ? "Backlog" : "Done")}
          className={cx(
            "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition",
            done ? "border-emerald-300 bg-emerald-400/60" : "border-white/30 hover:border-violet-300",
          )}
        >
          {done && <CheckCheck size={11} />}
        </button>
        <div className="min-w-0 flex-1">
          <div className={cx("text-sm font-medium leading-snug", done && "text-white/45 line-through")}>{task.title}</div>
          <div className="mt-2 flex flex-wrap items-center gap-1.5">
            <button
              onClick={() => cycleStage(task.id)}
              title="Click to move to the next stage"
              className={cx("pill !py-0.5 text-[10px] hover:brightness-125", STAGE_STYLE[task.stage])}
            >
              {task.stage}
            </button>
            <span className={cx("pill !py-0.5 text-[10px]", PRIORITY_STYLE[task.priority])}>{task.priority}</span>
            <span className="pill !py-0.5 text-[10px]">{task.workspace}</span>
            {task.elapsedSec > 0 && <span className="pill !py-0.5 text-[10px]">{formatShort(task.elapsedSec)} focused</span>}
            {isActive && <span className="pill pill-active !py-0.5 text-[10px]">Active now</span>}
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-1.5">
          {!done && (
            <button className="btn btn-primary !px-2.5" onClick={() => focusTask(task.id)} aria-label="Focus on this task" title="Focus">
              <Zap size={12} />
            </button>
          )}
          <button className="btn !px-2.5" onClick={() => setOpen((o) => !o)} aria-label="Toggle notes" title="Notes">
            <ChevronDown size={13} className={cx("transition", open && "rotate-180")} />
          </button>
          <button className="btn btn-danger !px-2.5" onClick={() => deleteTask(task.id)} aria-label="Delete task" title="Delete">
            <Trash2 size={12} />
          </button>
        </div>
      </div>
      {open && (
        <div className="mt-3 animate-rise border-t border-white/10 pt-3">
          <label className="label" htmlFor={"notes-" + task.id}>Notes</label>
          <textarea
            id={"notes-" + task.id}
            className="input min-h-[84px] resize-y"
            value={task.notes}
            placeholder="Notes, links, research findings..."
            onChange={(e) => updateTask(task.id, { notes: e.target.value })}
          />
          <div className="mt-2 text-[11px] text-white/40">Created {task.createdAt}{task.completedAt ? " - completed " + task.completedAt : ""}</div>
        </div>
      )}
    </Glass>
  );
}

export function TodoHub() {
  const { tasks, workspaceFilter, setWorkspaceFilter, stageFilter, setStageFilter, exportJSON, resetTasks } = useHub();
  const [confirmReset, setConfirmReset] = useState(false);

  const byWs = tasks.filter((t) => workspaceFilter === "All" || t.workspace === workspaceFilter);
  const visible = byWs
    .filter((t) => stageFilter === "All" || t.stage === stageFilter)
    .sort((a, b) => STAGE_WEIGHT[a.stage] - STAGE_WEIGHT[b.stage] || PRIORITY_WEIGHT[a.priority] - PRIORITY_WEIGHT[b.priority]);
  const stageCount = (s: Stage | "All") => byWs.filter((t) => s === "All" || t.stage === s).length;

  return (
    <div className="space-y-5">
      <PageHeader
        title="To-Do Hub"
        subtitle={"Kiz's real to-do list as a pipeline: Backlog, Research, Ready, Trying, Done. " + tasks.length + " tasks, saved in this browser."}
        right={
          <div className="flex gap-2">
            <button className="btn" onClick={exportJSON}><Download size={13} /> Export JSON</button>
            {confirmReset ? (
              <button className="btn btn-danger !border-rose-300/50 !bg-rose-500/25" onClick={() => { resetTasks(); setConfirmReset(false); }}>
                Really reset?
              </button>
            ) : (
              <button className="btn btn-danger" onClick={() => { setConfirmReset(true); window.setTimeout(() => setConfirmReset(false), 4000); }}>
                <RotateCcw size={13} /> Reset
              </button>
            )}
          </div>
        }
      />

      <QuickAdd />

      <div className="space-y-3">
        <div className="flex flex-wrap gap-2">
          {(["All", ...STAGES] as Array<Stage | "All">).map((s) => (
            <button key={s} onClick={() => setStageFilter(s)} className={cx("pill", stageFilter === s && "pill-active")}>
              {s} <span className="text-white/50">{stageCount(s)}</span>
            </button>
          ))}
        </div>
        <div className="flex flex-wrap gap-2">
          {(["All", ...WORKSPACES] as Array<Workspace | "All">).map((w) => (
            <button key={w} onClick={() => setWorkspaceFilter(w)} className={cx("pill", workspaceFilter === w && "pill-active")}>
              {w}
            </button>
          ))}
        </div>
      </div>

      <SectionTitle title={visible.length + " task" + (visible.length === 1 ? "" : "s")} />
      <div className="grid gap-3 xl:grid-cols-2">
        {visible.map((t) => <TaskCard key={t.id} task={t} />)}
      </div>
      {visible.length === 0 && <Glass className="p-8 text-center text-sm text-white/55">No tasks here. Add one above or change the filters.</Glass>}
    </div>
  );
}
""")

f("src/views/Projects.tsx", r"""
import { useState } from "react";
import type { FormEvent } from "react";
import { ExternalLink, FolderGit2, GitBranch, HardDrive, Plus, Trash2 } from "lucide-react";
import { Glass, Modal, PageHeader, cx } from "../components/ui";
import { PROJECT_STATUS_STYLE } from "../lib/styles";
import { useHub } from "../state/HubContext";
import type { ProjectStatus } from "../types";

const STATUSES: ProjectStatus[] = ["Active", "Prototype", "Trying", "Paused", "Done"];

function AddProject({ onClose }: { onClose: () => void }) {
  const { addProject, notify } = useHub();
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState<ProjectStatus>("Active");
  const [stack, setStack] = useState("");
  const [repoUrl, setRepoUrl] = useState("");
  const [localPath, setLocalPath] = useState("");

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    addProject({
      name: name.trim(),
      description: description.trim(),
      status,
      stack: stack.split(",").map((s) => s.trim()).filter(Boolean),
      repoUrl: repoUrl.trim() || undefined,
      localPath: localPath.trim() || undefined,
    });
    notify("Project added");
    onClose();
  };

  return (
    <Modal title="Add project" onClose={onClose}>
      <form onSubmit={submit} className="space-y-3">
        <div>
          <label className="label" htmlFor="pj-name">Name</label>
          <input id="pj-name" className="input" autoFocus value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Micro-SaaS idea" />
        </div>
        <div>
          <label className="label" htmlFor="pj-desc">What is it?</label>
          <textarea id="pj-desc" className="input min-h-[70px]" value={description} onChange={(e) => setDescription(e.target.value)} />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="label" htmlFor="pj-status">Status</label>
            <select id="pj-status" className="input" value={status} onChange={(e) => setStatus(e.target.value as ProjectStatus)}>
              {STATUSES.map((s) => <option key={s}>{s}</option>)}
            </select>
          </div>
          <div>
            <label className="label" htmlFor="pj-stack">Stack (comma separated)</label>
            <input id="pj-stack" className="input" value={stack} onChange={(e) => setStack(e.target.value)} placeholder="React, Supabase" />
          </div>
        </div>
        <div>
          <label className="label" htmlFor="pj-repo">Repo or live link</label>
          <input id="pj-repo" className="input" value={repoUrl} onChange={(e) => setRepoUrl(e.target.value)} placeholder="https://github.com/..." />
        </div>
        <div>
          <label className="label" htmlFor="pj-path">Local path on the PC</label>
          <input id="pj-path" className="input" value={localPath} onChange={(e) => setLocalPath(e.target.value)} placeholder="C:\Projects\my-project" />
        </div>
        <div className="flex justify-end gap-2 pt-2">
          <button type="button" className="btn" onClick={onClose}>Cancel</button>
          <button type="submit" className="btn btn-primary" disabled={!name.trim()}>Add project</button>
        </div>
      </form>
    </Modal>
  );
}

export function Projects() {
  const { projects, deleteProject, tasks, setView, setWorkspaceFilter, setStageFilter } = useHub();
  const [adding, setAdding] = useState(false);
  const openProjectTasks = tasks.filter((t) => t.workspace === "Projects" && t.stage !== "Done").length;

  return (
    <div className="space-y-5">
      <PageHeader
        title="Projects Launcher"
        subtitle="Everything Kiz is building, one click from the repo, branch or folder."
        right={
          <button className="btn btn-primary !px-4 !py-2" onClick={() => setAdding(true)}>
            <Plus size={14} /> Add Project
          </button>
        }
      />
      <button
        className="pill"
        onClick={() => {
          setWorkspaceFilter("Projects");
          setStageFilter("All");
          setView("todo");
        }}
      >
        {openProjectTasks} open tasks in the Projects workspace - open them
      </button>

      <div className="grid gap-4 md:grid-cols-2">
        {projects.map((p) => (
          <Glass key={p.id} hover className="flex flex-col p-5">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-white/15 bg-gradient-to-br from-violet-500/40 to-cyan-400/30">
                  <FolderGit2 size={18} />
                </div>
                <div className="text-lg font-semibold leading-tight">{p.name}</div>
              </div>
              <span className={cx("pill !py-0.5 text-[11px]", PROJECT_STATUS_STYLE[p.status])}>{p.status}</span>
            </div>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-white/65">{p.description}</p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {p.stack.map((s) => <span key={s} className="pill !py-0.5 text-[10px]">{s}</span>)}
            </div>
            <div className="mt-3 space-y-1 text-xs text-white/55">
              {p.branch && <div className="flex items-center gap-1.5"><GitBranch size={12} /> {p.branch}</div>}
              {p.localPath && <div className="flex items-center gap-1.5"><HardDrive size={12} /> {p.localPath}</div>}
            </div>
            <div className="mt-4 flex items-center gap-2">
              {p.repoUrl && (
                <a className="btn btn-primary" href={p.repoUrl} target="_blank" rel="noreferrer">
                  <ExternalLink size={12} /> Open repo
                </a>
              )}
              {p.liveUrl && (
                <a className="btn" href={p.liveUrl} target="_blank" rel="noreferrer">
                  <ExternalLink size={12} /> Live app
                </a>
              )}
              <button className="btn btn-danger ml-auto !px-2.5" onClick={() => deleteProject(p.id)} aria-label={"Delete " + p.name}>
                <Trash2 size={12} />
              </button>
            </div>
          </Glass>
        ))}
      </div>
      {adding && <AddProject onClose={() => setAdding(false)} />}
    </div>
  );
}
""")

f("src/views/MemoryVault.tsx", r"""
import { useState } from "react";
import type { FormEvent } from "react";
import { Bot, Brain, GitCommitHorizontal, Pin, Plus, Search, Sparkles, Trash2 } from "lucide-react";
import { Glass, Modal, PageHeader, SectionTitle, cx } from "../components/ui";
import { useHub } from "../state/HubContext";
import type { MemoryEntry, MemoryKind } from "../types";

type Filter = "all" | "fact" | "decision" | "grok" | "claude";
const FILTERS: Array<{ id: Filter; label: string }> = [
  { id: "all", label: "All" },
  { id: "fact", label: "Facts" },
  { id: "decision", label: "Decisions" },
  { id: "grok", label: "Grok" },
  { id: "claude", label: "Claude" },
];

function AddMemory({ onClose }: { onClose: () => void }) {
  const { addMemory, notify } = useHub();
  const [kind, setKind] = useState<MemoryKind>("fact");
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    addMemory({ kind, title, body });
    notify("Memory captured");
    onClose();
  };
  return (
    <Modal title="Add memory" onClose={onClose}>
      <form onSubmit={submit} className="space-y-3">
        <div>
          <label className="label" htmlFor="mm-kind">Type</label>
          <select id="mm-kind" className="input" value={kind} onChange={(e) => setKind(e.target.value as MemoryKind)}>
            <option value="fact">Fact</option>
            <option value="decision">Decision</option>
            <option value="grok">Grok Bot handoff</option>
            <option value="claude">Claude handoff</option>
          </select>
        </div>
        <div>
          <label className="label" htmlFor="mm-title">Title</label>
          <input id="mm-title" className="input" autoFocus value={title} onChange={(e) => setTitle(e.target.value)} />
        </div>
        <div>
          <label className="label" htmlFor="mm-body">Details</label>
          <textarea id="mm-body" className="input min-h-[100px]" value={body} onChange={(e) => setBody(e.target.value)} />
        </div>
        <p className="text-[11px] text-white/45">Saved in this browser only. To share it with Grok Bot and Claude, also add it to the matching file in memory/ and commit. Never store secrets here.</p>
        <div className="flex justify-end gap-2">
          <button type="button" className="btn" onClick={onClose}>Cancel</button>
          <button type="submit" className="btn btn-primary" disabled={!title.trim()}>Save memory</button>
        </div>
      </form>
    </Modal>
  );
}

function Delete({ entry }: { entry: MemoryEntry }) {
  const { deleteMemory } = useHub();
  if (!entry.custom) return null;
  return (
    <button className="btn btn-danger ml-auto !px-2 !py-0.5" onClick={() => deleteMemory(entry.id)} aria-label="Delete memory">
      <Trash2 size={11} />
    </button>
  );
}

function FeedColumn({ title, tone, entries, icon }: { title: string; tone: string; entries: MemoryEntry[]; icon: JSX.Element }) {
  return (
    <div>
      <div className={cx("mb-3 flex items-center gap-2 text-sm font-semibold", tone)}>{icon} {title}</div>
      <div className="space-y-3">
        {entries.length === 0 && <Glass className="p-4 text-sm text-white/50">Nothing matches.</Glass>}
        {entries.map((e) => (
          <Glass key={e.id} hover className="p-4">
            <div className="flex items-center gap-2 text-[11px] text-white/45">
              <GitCommitHorizontal size={12} /> {e.date} - {e.source}
              <Delete entry={e} />
            </div>
            <div className="mt-1 text-sm font-semibold leading-snug">{e.title}</div>
            <p className="mt-1.5 text-[13px] leading-relaxed text-white/65">{e.body}</p>
          </Glass>
        ))}
      </div>
    </div>
  );
}

export function MemoryVault() {
  const { memories } = useHub();
  const [filter, setFilter] = useState<Filter>("all");
  const [query, setQuery] = useState("");
  const [adding, setAdding] = useState(false);
  const [openPin, setOpenPin] = useState<string | null>("f-north");

  const q = query.trim().toLowerCase();
  const matches = (m: MemoryEntry) => !q || m.title.toLowerCase().includes(q) || m.body.toLowerCase().includes(q);
  const all = memories.filter(matches);
  const pinned = all.filter((m) => m.pinned);
  const facts = all.filter((m) => m.kind === "fact");
  const decisions = all.filter((m) => m.kind === "decision").sort((a, b) => b.date.localeCompare(a.date));
  const grok = all.filter((m) => m.kind === "grok");
  const claude = all.filter((m) => m.kind === "claude");

  const showPinned = filter === "all" || filter === "fact";
  const showFacts = filter === "fact";
  const showDecisions = filter === "all" || filter === "decision";
  const showGrok = filter === "all" || filter === "grok";
  const showClaude = filter === "all" || filter === "claude";
  const openEntry = pinned.find((p) => p.id === openPin);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Memory Vault"
        subtitle="What Grok Bot and Claude both remember. Snapshot of memory/*.md from 2026-12-19, plus anything you add here."
        right={
          <button className="btn btn-primary !px-4 !py-2" onClick={() => setAdding(true)}>
            <Plus size={14} /> Add Memory
          </button>
        }
      />

      <div className="flex flex-wrap items-center gap-3">
        <div className="relative min-w-[220px] flex-1">
          <Search size={15} className="pointer-events-none absolute left-4 top-1/2 z-10 -translate-y-1/2 text-white/45" />
          <input className="input !rounded-full pl-10" placeholder="Search memory..." value={query} onChange={(e) => setQuery(e.target.value)} aria-label="Search memory" />
        </div>
        <div className="flex flex-wrap gap-2">
          {FILTERS.map((f) => (
            <button key={f.id} onClick={() => setFilter(f.id)} className={cx("pill", filter === f.id && "pill-active")}>
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {showPinned && pinned.length > 0 && (
        <section>
          <SectionTitle icon={<Pin size={14} />} title="Pinned North Star & Core Facts" />
          <div className="flex flex-wrap gap-2.5">
            {pinned.map((p) => {
              const star = p.id === "f-north";
              return (
                <button
                  key={p.id}
                  onClick={() => setOpenPin(openPin === p.id ? null : p.id)}
                  className={cx(
                    "inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium backdrop-blur-xl transition hover:-translate-y-0.5",
                    star
                      ? "animate-pulse-glow border-amber-300/50 bg-amber-300/20 text-amber-50"
                      : "border-violet-300/30 bg-violet-400/15 text-white shadow-[0_0_20px_rgba(167,139,250,0.25)]",
                    openPin === p.id && "ring-2 ring-white/30",
                  )}
                >
                  {star ? <Sparkles size={14} /> : <Brain size={14} />} {p.title}
                </button>
              );
            })}
          </div>
          {openEntry && (
            <Glass strong className="mt-3 animate-rise p-4 text-sm leading-relaxed text-white/75">
              {openEntry.body}
              <div className="mt-2 text-[11px] text-white/40">{openEntry.source} - {openEntry.date}</div>
            </Glass>
          )}
        </section>
      )}

      {showFacts && (
        <section>
          <SectionTitle icon={<Brain size={14} />} title="All Facts" hint="memory/FACTS.md" />
          <div className="grid gap-3 md:grid-cols-2">
            {facts.map((f) => (
              <Glass key={f.id} hover className="p-4">
                <div className="flex items-center gap-2 text-[11px] text-white/45">{f.pinned && <Pin size={11} />} {f.date} - {f.source}<Delete entry={f} /></div>
                <div className="mt-1 text-sm font-semibold">{f.title}</div>
                <p className="mt-1.5 text-[13px] leading-relaxed text-white/65">{f.body}</p>
              </Glass>
            ))}
            {facts.length === 0 && <Glass className="p-4 text-sm text-white/50">Nothing matches.</Glass>}
          </div>
        </section>
      )}

      {showDecisions && (
        <section>
          <SectionTitle icon={<GitCommitHorizontal size={14} />} title="Decisions Timeline" hint="Locked in. Neither agent undoes these without Kiz. memory/DECISIONS.md" />
          <div className="relative ml-3 border-l border-white/15 pl-6">
            {decisions.length === 0 && <div className="text-sm text-white/50">Nothing matches.</div>}
            {decisions.map((d) => (
              <div key={d.id} className="relative mb-4 animate-rise">
                <span className="absolute -left-[31px] top-5 h-3 w-3 rounded-full border border-violet-200/60 bg-violet-400 shadow-[0_0_12px_rgba(167,139,250,0.9)]" />
                <Glass hover className="p-4">
                  <div className="flex flex-wrap items-center gap-2 text-[11px] text-white/45">
                    <span className="pill !py-0.5 text-[10px]">{d.date}</span>
                    {d.owner && <span>Owner: {d.owner}</span>}
                    <Delete entry={d} />
                  </div>
                  <div className="mt-1.5 text-sm font-semibold leading-snug">{d.title}</div>
                  <p className="mt-1 text-[13px] leading-relaxed text-white/65">Why: {d.body}</p>
                </Glass>
              </div>
            ))}
          </div>
        </section>
      )}

      {(showGrok || showClaude) && (
        <section>
          <SectionTitle icon={<Bot size={14} />} title="Live Handoff Feed" hint="Grok Bot and Claude write to separate logs so there are never merge conflicts" />
          <div className={cx("grid gap-5", showGrok && showClaude && "lg:grid-cols-2")}>
            {showGrok && <FeedColumn title="Grok Bot - log-grok.md" tone="text-cyan-200" entries={grok} icon={<Bot size={15} />} />}
            {showClaude && <FeedColumn title="Claude - log-claude.md" tone="text-pink-200" entries={claude} icon={<Sparkles size={15} />} />}
          </div>
        </section>
      )}

      {adding && <AddMemory onClose={() => setAdding(false)} />}
    </div>
  );
}
""")

f("src/views/PluginRadar.tsx", r"""
import { useState } from "react";
import { Check, Copy, ExternalLink, Radar } from "lucide-react";
import { Glass, PageHeader, SectionTitle, cx } from "../components/ui";
import { useHub } from "../state/HubContext";
import type { Plugin, PluginStatus } from "../types";

const STATUSES: PluginStatus[] = ["Recommended", "Installed", "Skip"];
const STATUS_ACTIVE: Record<PluginStatus, string> = {
  Recommended: "border-violet-300/50 bg-violet-400/30 text-white",
  Installed: "border-emerald-300/50 bg-emerald-400/30 text-white",
  Skip: "border-slate-300/40 bg-slate-400/25 text-white",
};

async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const ta = document.createElement("textarea");
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(ta);
    return ok;
  }
}

function PluginCard({ plugin, rank }: { plugin: Plugin; rank?: number }) {
  const { pluginStatus, setPluginStatus, notify } = useHub();
  const [copied, setCopied] = useState(false);
  const status = pluginStatus[plugin.id] ?? "Recommended";

  const copy = async () => {
    const ok = await copyText(plugin.install);
    setCopied(ok);
    notify(ok ? "Copied: " + plugin.install : "Copy failed, select the text manually");
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Glass hover className={cx("flex flex-col p-5", status === "Skip" && "opacity-55")}>
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          {rank !== undefined && (
            <div className="flex h-9 w-9 items-center justify-center rounded-2xl border border-amber-300/40 bg-amber-300/20 text-sm font-bold text-amber-100">{rank}</div>
          )}
          <div>
            <div className="text-lg font-semibold leading-tight">{plugin.name}</div>
            <div className="text-[11px] text-white/45">{plugin.by}{plugin.installs ? " - " + plugin.installs : ""}</div>
          </div>
        </div>
        <a href={plugin.link} target="_blank" rel="noreferrer" className="btn !px-2.5" aria-label={"Open " + plugin.name + " page"}>
          <ExternalLink size={12} />
        </a>
      </div>

      <div className="mt-3 text-[11px] font-semibold uppercase tracking-wider text-white/40">What it does</div>
      <p className="text-[13px] leading-relaxed text-white/70">{plugin.what}</p>
      <div className="mt-3 text-[11px] font-semibold uppercase tracking-wider text-amber-200/70">Revenue / speed ROI</div>
      <p className="text-[13px] leading-relaxed text-white/70">{plugin.roi}</p>

      <div className="mt-4 flex items-center gap-2 rounded-2xl border border-white/10 bg-black/30 p-2 pl-3">
        <code className="min-w-0 flex-1 overflow-x-auto whitespace-nowrap font-mono text-xs text-cyan-100">{plugin.install}</code>
        <button className="btn btn-primary shrink-0" onClick={copy}>
          {copied ? <><Check size={12} /> Copied</> : <><Copy size={12} /> Copy</>}
        </button>
      </div>

      <div className="mt-3 flex gap-1.5">
        {STATUSES.map((s) => (
          <button
            key={s}
            onClick={() => setPluginStatus(plugin.id, s)}
            className={cx("pill flex-1 justify-center", status === s && STATUS_ACTIVE[s])}
          >
            {s}
          </button>
        ))}
      </div>
    </Glass>
  );
}

export function PluginRadar() {
  const { plugins, pluginStatus } = useHub();
  const top = plugins.filter((p) => p.tier === "top5");
  const next = plugins.filter((p) => p.tier === "next");
  const count = (s: PluginStatus) => plugins.filter((p) => (pluginStatus[p.id] ?? "Recommended") === s).length;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Plugin Radar"
        subtitle="Best Claude Code plugins and MCP servers for making money. Baseline 2026-12-19, refreshed every 3 days (next ~22 Dec)."
        right={
          <a className="btn" href="https://github.com/kizzle2x/HUB-by-gc/blob/main/docs/plugin-research.md" target="_blank" rel="noreferrer">
            <ExternalLink size={12} /> Full report
          </a>
        }
      />

      <div className="flex flex-wrap gap-2">
        {STATUSES.map((s) => (
          <span key={s} className="pill">{s} <b className="text-white">{count(s)}</b></span>
        ))}
        <span className="pill"><Radar size={12} /> Run installs inside Claude Code on your PC</span>
      </div>

      <section>
        <SectionTitle title="Top 5: Install First" hint="Chosen for shipping the HUB UI and getting paid" />
        <div className="grid gap-4 lg:grid-cols-2">
          {top.map((p, i) => <PluginCard key={p.id} plugin={p} rank={i + 1} />)}
        </div>
      </section>

      <section>
        <SectionTitle title="Next Wave" hint="Right after the starter pack" />
        <div className="grid gap-4 lg:grid-cols-2 xl:grid-cols-3">
          {next.map((p) => <PluginCard key={p.id} plugin={p} />)}
        </div>
      </section>
    </div>
  );
}
""")

f("src/views/AgentMap.tsx", r"""
import { useState } from "react";
import { GitBranch, Network, Radio } from "lucide-react";
import { Glass, PageHeader, cx } from "../components/ui";
import { AGENTS } from "../data/seedData";
import { AGENT_STATUS_STYLE, TONE_RING, TONE_STROKE } from "../lib/styles";

export function AgentMap() {
  const [selectedId, setSelectedId] = useState("hub");
  const hub = AGENTS.find((a) => a.id === "hub") ?? AGENTS[0];
  const selected = AGENTS.find((a) => a.id === selectedId) ?? hub;
  const spokes = AGENTS.filter((a) => a.id !== "hub");

  return (
    <div className="space-y-5">
      <PageHeader title="Agent Map" subtitle="How HUB-by-gc, Grok Bot, Claude and the helper bots connect. Click any node to inspect it." />

      <div className="grid gap-5 lg:grid-cols-3">
        <Glass className="relative h-[460px] overflow-hidden lg:col-span-2 lg:h-[540px]">
          <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            {spokes.map((a) => (
              <g key={a.id}>
                <line x1={hub.x} y1={hub.y} x2={a.x} y2={a.y} stroke={TONE_STROKE[a.tone]} strokeOpacity="0.18" strokeWidth="1.6" vectorEffect="non-scaling-stroke" />
                <line
                  x1={hub.x} y1={hub.y} x2={a.x} y2={a.y}
                  stroke={TONE_STROKE[a.tone]} strokeWidth="2" strokeLinecap="round" strokeDasharray="6 18"
                  vectorEffect="non-scaling-stroke" className="animate-dash"
                  style={{ filter: "drop-shadow(0 0 4px " + TONE_STROKE[a.tone] + ")" }}
                  opacity={a.status === "Planned" ? 0.35 : 0.95}
                />
              </g>
            ))}
            <line x1="17" y1="22" x2="83" y2="22" stroke="#ffffff" strokeOpacity="0.14" strokeWidth="1.2" strokeDasharray="3 6" vectorEffect="non-scaling-stroke" />
          </svg>

          {AGENTS.map((a) => {
            const isHub = a.id === "hub";
            const active = a.id === selected.id;
            return (
              <button
                key={a.id}
                onClick={() => setSelectedId(a.id)}
                style={{ left: a.x + "%", top: a.y + "%" }}
                className={cx(
                  "absolute -translate-x-1/2 -translate-y-1/2 rounded-3xl border bg-ink-900/85 text-center backdrop-blur-xl transition duration-300 hover:scale-105",
                  isHub ? "w-36 px-3 py-4 sm:w-44" : "w-28 px-2 py-3 sm:w-36",
                  TONE_RING[a.tone],
                  active && "scale-105 bg-ink-800 ring-2 ring-white/40",
                )}
                aria-label={"Inspect " + a.name}
              >
                <div className={cx("font-semibold leading-tight", isHub ? "text-base" : "text-sm")}>{a.name}</div>
                <div className="mt-1 text-[10px] uppercase tracking-wider text-white/50">{isHub ? "main + memory/" : a.status}</div>
              </button>
            );
          })}
        </Glass>

        <Glass strong className="animate-rise p-5" key={selected.id}>
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-lg font-semibold"><Network size={18} /> {selected.name}</div>
            <span className={cx("pill !py-0.5 text-[11px]", AGENT_STATUS_STYLE[selected.status])}>
              <Radio size={11} /> {selected.status}
            </span>
          </div>
          <div className="mt-4 text-[11px] font-semibold uppercase tracking-wider text-white/40">Role</div>
          <p className="text-sm leading-relaxed text-white/80">{selected.role}</p>
          <div className="mt-4 text-[11px] font-semibold uppercase tracking-wider text-white/40">Branch / schedule</div>
          <p className="flex items-center gap-1.5 text-sm text-cyan-100"><GitBranch size={13} /> {selected.branch}</p>
          <div className="mt-4 text-[11px] font-semibold uppercase tracking-wider text-white/40">Details</div>
          <p className="text-sm leading-relaxed text-white/65">{selected.detail}</p>
          <div className="mt-4 text-[11px] font-semibold uppercase tracking-wider text-white/40">Touches</div>
          <div className="mt-1.5 flex flex-wrap gap-1.5">
            {selected.touches.map((t) => <span key={t} className="pill !py-0.5 font-mono text-[10px]">{t}</span>)}
          </div>
        </Glass>
      </div>
    </div>
  );
}
""")

# ---------------------------------------------------------------------------
# Writer
# ---------------------------------------------------------------------------
def main():
    force = "--force" in sys.argv
    existing = [p for p in FILES if (ROOT / p).exists()]
    if existing and not force:
        print("Refusing to overwrite %d existing file(s) in %s (use --force to regenerate)." % (len(existing), ROOT))
        sys.exit(1)
    for rel, content in FILES.items():
        target = ROOT / rel
        target.parent.mkdir(parents=True, exist_ok=True)
        target.write_text(content, encoding="utf-8", newline="\n")
    print("Generated %d files under %s" % (len(FILES), ROOT))
    for rel in sorted(FILES):
        print("  app/" + rel)
    print("")
    print("Next: cd app && npm install && npm run build   (then: npm run dev)")


if __name__ == "__main__":
    main()
