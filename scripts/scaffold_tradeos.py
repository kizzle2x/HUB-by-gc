#!/usr/bin/env python3
"""ONE-TIME generator for tradeos/ - the white-label TradeOS CRM demo (HUB-by-gc repo).

Writes the full file structure and seed files for a Vite + React 18 + TypeScript + Tailwind +
lucide-react app on port 5174 (host: true, so it also opens on a phone over Wi-Fi).
Refuses to overwrite an existing tradeos/ unless --force. After the first run, edit tradeos/
files directly instead of re-running (re-running with --force would wipe hand edits).

Usage:  python3 scripts/scaffold_tradeos.py
"""
import argparse
import pathlib
import shutil
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent / "tradeos"
FILES = {}


def f(path, content):
    FILES[path] = content.lstrip("\n")


# ---------------------------------------------------------------- config
f("package.json", r'''
{
  "name": "tradeos",
  "private": true,
  "version": "0.1.0",
  "description": "TradeOS - white-label CRM demo for UK trade businesses (leads, quotes, jobs, invoices, auto follow-ups)",
  "type": "module",
  "scripts": {
    "dev": "vite --host",
    "build": "tsc --noEmit && vite build",
    "typecheck": "tsc --noEmit",
    "preview": "vite preview --host --port 5174"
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
''')

f("vite.config.ts", r'''
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Port 5174 so TradeOS never clashes with the HUB app (5173). host: true = reachable from a phone on the same Wi-Fi.
export default defineConfig({
  plugins: [react()],
  server: { host: true, port: 5174, open: false },
  preview: { host: true, port: 5174 },
});
''')

f("tsconfig.json", r'''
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
''')

f("postcss.config.js", r'''
export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
};
''')

f("tailwind.config.js", r'''
/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: { 950: "#030305", 900: "#06070A", 800: "#0d0e13" },
        accent: "rgb(var(--accent-rgb) / <alpha-value>)",
      },
      fontFamily: {
        sans: ["-apple-system", "BlinkMacSystemFont", "SF Pro Display", "SF Pro Text", "system-ui", "Inter", "Segoe UI", "sans-serif"],
        mono: ["JetBrains Mono", "ui-monospace", "SFMono-Regular", "Menlo", "Consolas", "monospace"],
      },
      boxShadow: {
        glass: "inset 0 1px 0 rgba(255,255,255,0.14), 0 24px 60px -18px rgba(0,0,0,0.8), 0 4px 14px rgba(0,0,0,0.35)",
        lift: "inset 0 1px 0 rgba(255,255,255,0.18), 0 30px 70px -18px rgba(0,0,0,0.9), 0 6px 18px rgba(0,0,0,0.45)",
        glow: "inset 0 1px 0 rgba(255,255,255,0.18), 0 0 26px var(--accent-glow)",
      },
      keyframes: {
        floaty: {
          "0%, 100%": { transform: "translate3d(0,0,0) scale(1)" },
          "50%": { transform: "translate3d(30px,-40px,0) scale(1.08)" },
        },
        rise: {
          from: { opacity: "0", transform: "translateY(8px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        floaty: "floaty 18s ease-in-out infinite",
        "floaty-slow": "floaty 26s ease-in-out infinite reverse",
        rise: "rise 0.35s ease-out both",
      },
    },
  },
  plugins: [],
};
''')

f("index.html", r'''
<!doctype html>
<html lang="en-GB" class="dark" data-accent="pink">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
    <meta name="theme-color" content="#030305" />
    <meta name="apple-mobile-web-app-capable" content="yes" />
    <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
    <title>TradeOS | CRM for UK trades</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
''')

f("public/favicon.svg", r'''
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="16" fill="#030305"/><path d="M14 44V26l18-12 18 12v18" fill="none" stroke="#FF2D78" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/><path d="M24 44V32h16v12" fill="none" stroke="#fff" stroke-opacity=".85" stroke-width="4" stroke-linejoin="round"/></svg>
''')

f(".gitignore", r'''
node_modules
dist
*.local
''')

f("README.md", r'''
# TradeOS - white-label CRM demo for UK trades

A self-contained demo CRM you can re-brand for any UK trade prospect in seconds and screen-record or hand over on a phone.

```bash
cd tradeos
npm install
npm run dev        # http://localhost:5174  (also http://<PC-IP>:5174 on your phone, same Wi-Fi)
npm run build      # typecheck + production build
```

## Five modules
1. **New Leads** - incoming enquiries (Instagram DM, Website Form, Google, Referral) with value, urgency, **Send Quote** and **Move Stage**.
2. **Quotes Sent** - tracked quotes with deposit %, status, **Approve & Convert to Job** and **Trigger Follow-Up**.
3. **Active Jobs** - live job board: crew, dates, progress bar, materials checklist, **Mark Complete & Invoice**.
4. **Invoices Paid** - paid this month / outstanding / overdue, **Mark Paid** and **Send Reminder**.
5. **Auto Follow-Ups** - SMS / WhatsApp / Email automations with toggles, editable message previews and a live activity log.

## White-label live customiser
Top bar -> **Brand**: type any Company Name, Owner Name, pick the Trade Type and an Accent (Neon Pink / Tactical Green / Stealth Ice / Construction Amber).
The whole app re-brands live (name, greeting, icon, accent, message templates, and - optionally - trade-specific demo data).
Everything persists in localStorage; **Export JSON** downloads the current brand + data, **Reset Demo** restores the defaults.
No personal data of the author lives in this folder: all names, postcodes and amounts are fictional.

## Files
- src/data/seed.ts - trade job pools and the demo dataset builder (edit this to change demo content)
- src/state/Store.tsx - all state + actions (persisted)
- src/views/* - the five modules; src/components/* - shell, customiser, UI kit
- Generated once by scripts/scaffold_tradeos.py (repo root). After the first run, edit files directly.
''')

# ---------------------------------------------------------------- styles
f("src/index.css", r'''
@tailwind base;
@tailwind components;
@tailwind utilities;

/* ---- Accent presets (live-switchable via data-accent on <html>) ---- */
:root {
  --accent-rgb: 255 45 120;
  --accent: #ff2d78;
  --accent-soft: rgba(255, 45, 120, 0.14);
  --accent-glow: rgba(255, 45, 120, 0.45);
  --accent-border: rgba(255, 45, 120, 0.45);
  color-scheme: dark;
}
[data-accent="pink"] {
  --accent-rgb: 255 45 120;
  --accent: #ff2d78;
  --accent-soft: rgba(255, 45, 120, 0.14);
  --accent-glow: rgba(255, 45, 120, 0.45);
  --accent-border: rgba(255, 45, 120, 0.45);
}
[data-accent="green"] {
  --accent-rgb: 0 230 118;
  --accent: #00e676;
  --accent-soft: rgba(0, 230, 118, 0.12);
  --accent-glow: rgba(0, 230, 118, 0.38);
  --accent-border: rgba(0, 230, 118, 0.42);
}
[data-accent="ice"] {
  --accent-rgb: 56 189 248;
  --accent: #38bdf8;
  --accent-soft: rgba(56, 189, 248, 0.13);
  --accent-glow: rgba(56, 189, 248, 0.4);
  --accent-border: rgba(56, 189, 248, 0.45);
}
[data-accent="amber"] {
  --accent-rgb: 255 176 32;
  --accent: #ffb020;
  --accent-soft: rgba(255, 176, 32, 0.13);
  --accent-glow: rgba(255, 176, 32, 0.4);
  --accent-border: rgba(255, 176, 32, 0.45);
}

html,
body,
#root {
  min-height: 100%;
}

body {
  @apply font-sans text-white antialiased;
  letter-spacing: -0.011em;
  background-color: #030305;
  background-image:
    radial-gradient(ellipse 70% 45% at 50% -8%, rgba(128, 134, 148, 0.14) 0%, rgba(128, 134, 148, 0) 70%),
    radial-gradient(ellipse 55% 40% at 105% 105%, rgba(90, 95, 108, 0.1) 0%, rgba(90, 95, 108, 0) 70%),
    radial-gradient(ellipse 45% 35% at -5% 60%, rgba(70, 74, 86, 0.08) 0%, rgba(70, 74, 86, 0) 70%),
    linear-gradient(180deg, #06070a 0%, #030305 100%);
  background-attachment: fixed;
}

.no-scrollbar {
  scrollbar-width: none;
}
.no-scrollbar::-webkit-scrollbar {
  display: none;
}

h1,
h2,
h3 {
  letter-spacing: -0.025em;
}

::selection {
  background: rgb(var(--accent-rgb) / 0.4);
}

select option {
  background: #0d0e13;
  color: #fff;
}

::-webkit-scrollbar {
  width: 10px;
  height: 10px;
}
::-webkit-scrollbar-thumb {
  background: rgba(255, 255, 255, 0.12);
  border-radius: 999px;
  border: 2px solid transparent;
  background-clip: padding-box;
}

@layer components {
  .glass {
    position: relative;
    border-radius: 26px;
    border: 1px solid rgba(255, 255, 255, 0.08);
    background-color: rgba(18, 19, 24, 0.62);
    background-image: linear-gradient(180deg, rgba(255, 255, 255, 0.05), rgba(255, 255, 255, 0) 45%);
    -webkit-backdrop-filter: blur(28px) saturate(180%);
    backdrop-filter: blur(28px) saturate(180%);
    box-shadow:
      inset 0 1px 0 rgba(255, 255, 255, 0.14),
      0 24px 60px -18px rgba(0, 0, 0, 0.8),
      0 4px 14px rgba(0, 0, 0, 0.35);
  }
  .glass-strong {
    position: relative;
    border-radius: 28px;
    border: 1px solid rgba(255, 255, 255, 0.12);
    background-color: rgba(14, 15, 19, 0.78);
    background-image: linear-gradient(180deg, rgba(255, 255, 255, 0.07), rgba(255, 255, 255, 0) 50%);
    -webkit-backdrop-filter: blur(32px) saturate(180%);
    backdrop-filter: blur(32px) saturate(180%);
    box-shadow:
      inset 0 1px 0 rgba(255, 255, 255, 0.18),
      0 30px 70px -18px rgba(0, 0, 0, 0.9),
      0 6px 18px rgba(0, 0, 0, 0.45);
  }
  .glass-hover {
    transition: transform 0.3s ease, border-color 0.3s ease, background-color 0.3s ease;
  }
  .glass-hover:hover {
    transform: translateY(-2px);
    border-color: rgba(255, 255, 255, 0.15);
    background-color: rgba(26, 27, 34, 0.7);
  }
  .pill {
    @apply inline-flex items-center gap-1.5 rounded-full border border-white/[0.08] bg-white/[0.06] px-3 py-1 text-xs font-medium text-white/75 backdrop-blur-xl transition;
  }
  .pill-active {
    @apply border-accent/50 bg-accent/20 text-white;
  }
  .btn {
    @apply inline-flex items-center justify-center gap-1.5 rounded-full border border-white/[0.1] bg-white/[0.07] px-3.5 py-1.5 text-xs font-semibold text-white/90 transition hover:border-white/20 hover:bg-white/[0.13] active:scale-95 disabled:cursor-not-allowed disabled:opacity-40;
  }
  .btn-primary {
    @apply border-transparent bg-accent text-[#05060a] shadow-glow;
  }
  .btn-primary:hover {
    background-color: rgb(var(--accent-rgb));
    border-color: transparent;
    filter: brightness(1.12);
  }
  .btn-danger {
    @apply hover:border-rose-300/50 hover:bg-rose-500/25;
  }
  .input {
    @apply w-full rounded-2xl border border-white/[0.08] bg-black/35 px-3.5 py-2.5 text-sm text-white placeholder-white/35 outline-none backdrop-blur-xl transition focus:border-accent/60 focus:bg-black/45 focus:ring-2 focus:ring-accent/20;
  }
  .label {
    @apply mb-1 block text-[11px] font-semibold uppercase tracking-wider text-white/45;
  }
  .kpi-label {
    @apply text-[11px] font-semibold uppercase tracking-wider text-white/50;
  }
}
''')

# ---------------------------------------------------------------- types + lib
f("src/types.ts", r'''
export type TradeType = "Builders" | "Roofers" | "Electricians" | "Landscapers" | "Plumbers";
export const TRADES: TradeType[] = ["Builders", "Roofers", "Electricians", "Landscapers", "Plumbers"];

export type AccentId = "pink" | "green" | "ice" | "amber";

export interface Brand {
  company: string;
  trade: TradeType;
  owner: string;
  accent: AccentId;
}

export type ViewId = "leads" | "quotes" | "jobs" | "invoices" | "followups";

export type LeadSource = "Instagram DM" | "Website Form" | "Google" | "Referral";
export type Urgency = "Hot" | "Warm" | "Cold";
export type LeadStage = "New" | "Contacted" | "Site Visit";

export interface Lead {
  id: string;
  client: string;
  job: string;
  source: LeadSource;
  postcode: string;
  value: number;
  urgency: Urgency;
  stage: LeadStage;
  received: string;
}

export type QuoteStatus = "Viewed" | "Awaiting Reply" | "Accepted" | "Expired";

export interface Quote {
  id: string;
  client: string;
  job: string;
  postcode: string;
  amount: number;
  depositPct: number;
  sent: string;
  status: QuoteStatus;
  jobId?: string;
}

export interface MaterialItem {
  name: string;
  done: boolean;
}

export interface Job {
  id: string;
  client: string;
  job: string;
  address: string;
  crew: string;
  start: string;
  target: string;
  progress: number;
  materials: MaterialItem[];
  amount: number;
  status: "Active" | "Complete";
  invoiceId?: string;
}

export type InvoiceStatus = "Paid" | "Sent" | "Overdue";

export interface Invoice {
  id: string;
  client: string;
  job: string;
  amount: number;
  issued: string;
  due: string;
  status: InvoiceStatus;
  paid?: string;
}

export type Channel = "SMS" | "WhatsApp" | "Email";

export interface Automation {
  id: string;
  name: string;
  channel: Channel;
  trigger: string;
  enabled: boolean;
  template: string;
}

export interface LogEntry {
  id: string;
  at: string;
  channel: Channel;
  text: string;
  auto: boolean;
}

export interface Data {
  leads: Lead[];
  quotes: Quote[];
  jobs: Job[];
  invoices: Invoice[];
  automations: Automation[];
  log: LogEntry[];
}
''')

f("src/lib/storage.ts", r'''
import { useEffect, useState } from "react";
import type { Dispatch, SetStateAction } from "react";

export const STORAGE_PREFIX = "tradeos.v1.";

export function readStored<T>(key: string): T | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_PREFIX + key);
    return raw !== null ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}

export function useLocalStorage<T>(key: string, initial: () => T): [T, Dispatch<SetStateAction<T>>] {
  const fullKey = STORAGE_PREFIX + key;
  const [value, setValue] = useState<T>(() => readStored<T>(key) ?? initial());

  useEffect(() => {
    try {
      window.localStorage.setItem(fullKey, JSON.stringify(value));
    } catch {
      /* storage full or blocked */
    }
  }, [fullKey, value]);

  return [value, setValue];
}

export function clearTradeosStorage(): void {
  const keys: string[] = [];
  for (let i = 0; i < window.localStorage.length; i++) {
    const k = window.localStorage.key(i);
    if (k && k.startsWith(STORAGE_PREFIX)) keys.push(k);
  }
  keys.forEach((k) => window.localStorage.removeItem(k));
}
''')

f("src/lib/format.ts", r'''
export function gbp(n: number): string {
  return "£" + Math.round(n).toLocaleString("en-GB");
}

/** ISO date (YYYY-MM-DD) offset by n days from today (local time). */
export function isoOffset(days: number): string {
  const d = new Date();
  d.setDate(d.getDate() + days);
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return d.getFullYear() + "-" + m + "-" + day;
}

/** A date "n days ago" that never crosses into the previous month (keeps "paid this month" honest in the demo). */
export function recentThisMonth(daysAgo: number): string {
  const dom = new Date().getDate();
  return isoOffset(-Math.min(daysAgo, Math.max(0, dom - 1)));
}

export function thisMonthPrefix(): string {
  return isoOffset(0).slice(0, 7);
}

export function shortDate(iso: string): string {
  const d = new Date(iso.length === 10 ? iso + "T12:00:00" : iso);
  return d.toLocaleDateString("en-GB", { day: "numeric", month: "short" });
}

export function timeAgo(iso: string): string {
  const mins = Math.max(0, Math.round((Date.now() - new Date(iso).getTime()) / 60000));
  if (mins < 1) return "just now";
  if (mins < 60) return mins + " min ago";
  const hrs = Math.round(mins / 60);
  if (hrs < 24) return hrs + "h ago";
  return Math.round(hrs / 24) + "d ago";
}

export function greeting(): string {
  const h = new Date().getHours();
  return h < 12 ? "Good morning" : h < 18 ? "Good afternoon" : "Good evening";
}

export function firstName(full: string): string {
  return full.trim().split(/\s+/)[0] || "there";
}

export function fill(template: string, vars: Record<string, string>): string {
  return template.replace(/\{\{(\w+)\}\}/g, (_m, k: string) => vars[k] ?? "");
}
''')

f("src/lib/brand.ts", r'''
import { Droplets, HardHat, TreePine, Zap, Home } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { AccentId, Brand, TradeType } from "../types";

export const ACCENTS: Array<{ id: AccentId; label: string; color: string }> = [
  { id: "pink", label: "Neon Pink", color: "#FF2D78" },
  { id: "green", label: "Tactical Green", color: "#00E676" },
  { id: "ice", label: "Stealth Ice", color: "#38BDF8" },
  { id: "amber", label: "Construction Amber", color: "#FFB020" },
];

export const TRADE_ICON: Record<TradeType, LucideIcon> = {
  Builders: HardHat,
  Roofers: Home,
  Electricians: Zap,
  Landscapers: TreePine,
  Plumbers: Droplets,
};

export const DEFAULT_BRAND: Brand = {
  company: "Northgate Building Co",
  trade: "Builders",
  owner: "Dave Mitchell",
  accent: "pink",
};

export function isAccent(v: unknown): v is AccentId {
  return v === "pink" || v === "green" || v === "ice" || v === "amber";
}

export function sanitizeBrand(raw: Partial<Brand> | null): Brand {
  const b = raw ?? {};
  const trades: TradeType[] = ["Builders", "Roofers", "Electricians", "Landscapers", "Plumbers"];
  return {
    company: typeof b.company === "string" && b.company.trim() ? b.company : DEFAULT_BRAND.company,
    trade: trades.includes(b.trade as TradeType) ? (b.trade as TradeType) : DEFAULT_BRAND.trade,
    owner: typeof b.owner === "string" && b.owner.trim() ? b.owner : DEFAULT_BRAND.owner,
    accent: isAccent(b.accent) ? b.accent : DEFAULT_BRAND.accent,
  };
}

export function applyAccent(a: AccentId): void {
  document.documentElement.dataset.accent = a;
}
''')

# ---------------------------------------------------------------- seed data
f("src/data/seed.ts", r'''
import { isoOffset, recentThisMonth } from "../lib/format";
import type { Automation, Data, Invoice, Job, Lead, LogEntry, Quote, TradeType } from "../types";

/* All names, addresses and amounts below are fictional demo data. */

export interface PoolJob {
  job: string;
  value: number;
  materials: string[];
}

export const TRADE_POOL: Record<TradeType, PoolJob[]> = {
  Builders: [
    { job: "Loft conversion", value: 38500, materials: ["Velux windows", "Steel beams (RSJ)", "Plasterboard + insulation", "Staircase kit"] },
    { job: "Kitchen rewire & refit", value: 6800, materials: ["Cabling + consumer unit", "Base + wall units", "Worktops", "Splashback tiles"] },
    { job: "Roof repair", value: 2450, materials: ["Concrete tiles", "Lead flashing", "Battens + felt", "Ridge mortar"] },
    { job: "Driveway paving", value: 7900, materials: ["Block paving", "Sharp sand", "MOT Type 1 sub-base", "Edging kerbs"] },
    { job: "Bathroom refit", value: 5400, materials: ["Suite + shower tray", "Wall + floor tiles", "Waterproof boards", "Taps + waste"] },
    { job: "Single-storey extension", value: 52000, materials: ["Foundation concrete", "Brick + block", "Bi-fold doors", "Flat roof kit"] },
  ],
  Roofers: [
    { job: "Full re-roof (natural slate)", value: 14800, materials: ["Welsh slate", "Breathable membrane", "Battens", "Lead valleys"] },
    { job: "Flat roof replacement (EPDM)", value: 3900, materials: ["EPDM membrane", "Insulation boards", "Bonding adhesive", "Edge trims"] },
    { job: "Chimney repointing & flashing", value: 1850, materials: ["Lime mortar", "Lead flashing", "Chimney pots", "Scaffold tower hire"] },
    { job: "Fascias, soffits & guttering", value: 2750, materials: ["UPVC fascia boards", "Soffit panels", "Guttering + downpipes", "Fixings"] },
    { job: "Storm damage roof repair", value: 1650, materials: ["Replacement tiles", "Ridge tiles", "Felt + battens", "Roof ladder hire"] },
    { job: "Velux window install", value: 2300, materials: ["Velux unit", "Flashing kit", "Insulation collar", "Internal lining"] },
  ],
  Electricians: [
    { job: "Full house rewire", value: 6400, materials: ["Twin + earth cable", "Consumer unit (18th Ed.)", "Back boxes", "Sockets + switches"] },
    { job: "Consumer unit upgrade", value: 780, materials: ["Dual RCD consumer unit", "Tails + earth kit", "Surge protection", "Test certificate"] },
    { job: "EV charger install (7kW)", value: 1250, materials: ["7kW smart charger", "SWA cable", "RCBO + enclosure", "Mounting post"] },
    { job: "Kitchen rewire", value: 2950, materials: ["Cooker circuit cable", "Ring main cable", "Downlight kit", "Under-cabinet LEDs"] },
    { job: "Garden lighting & power", value: 1980, materials: ["Armoured cable", "Outdoor sockets", "LED spike lights", "Weatherproof junction boxes"] },
    { job: "EICR + remedial works", value: 640, materials: ["Test equipment", "Replacement fittings", "Warning labels", "Certificate pack"] },
  ],
  Landscapers: [
    { job: "Driveway paving", value: 8400, materials: ["Porcelain / block paving", "Sharp sand", "MOT Type 1 sub-base", "Drainage channel"] },
    { job: "Patio & composite decking", value: 5600, materials: ["Indian sandstone", "Composite boards", "Joists + posts", "Pointing mortar"] },
    { job: "Artificial lawn install", value: 3200, materials: ["Artificial turf", "Sub-base + sand", "Weed membrane", "Edging"] },
    { job: "Full garden redesign", value: 14500, materials: ["Topsoil + turf", "Planting stock", "Sleeper raised beds", "Garden lighting"] },
    { job: "Fencing & gates", value: 2650, materials: ["Fence panels", "Concrete posts", "Gravel boards", "Side gate"] },
    { job: "Retaining wall", value: 4800, materials: ["Sleepers / blocks", "Drainage pipe", "Backfill aggregate", "Capping stones"] },
  ],
  Plumbers: [
    { job: "Bathroom refit", value: 5800, materials: ["Suite + shower enclosure", "Copper + push-fit pipe", "Wall + floor tiles", "Heated towel rail"] },
    { job: "Combi boiler install", value: 3150, materials: ["Combi boiler", "Flue kit", "Magnetic filter", "Smart thermostat"] },
    { job: "Underfloor heating (ground floor)", value: 6900, materials: ["UFH pipe + manifold", "Insulation boards", "Screed", "Room thermostats"] },
    { job: "Leak repair & re-pipe", value: 1450, materials: ["15mm copper pipe", "Fittings + valves", "Pipe insulation", "Plaster repair"] },
    { job: "Power flush + new radiators", value: 1850, materials: ["Power flush chemicals", "Designer radiators", "TRVs + lockshields", "Inhibitor"] },
    { job: "Kitchen plumbing + appliances", value: 980, materials: ["Mixer tap", "Washing machine valve", "Waste kit", "Isolation valves"] },
  ],
};

const CREWS = ["Jamie + 2 lads", "Rob (subbie) + 1", "Tom's crew (3)", "Ash + apprentice", "Mo + 2 labourers"];
const STREETS = ["Fernleigh Road", "Oakfield Avenue", "Meadow Close", "Station Road", "Kingsway", "Church Lane", "Hartington Gardens", "Elm Grove"];

export function streetFor(seed: number, postcode: string): string {
  return (seed * 7 % 60 + 3) + " " + STREETS[seed % STREETS.length] + ", " + postcode;
}

export function crewFor(n: number): string {
  return CREWS[n % CREWS.length];
}

export const DEFAULT_AUTOMATIONS: Automation[] = [
  {
    id: "auto-missed",
    name: "Instant Missed-Call Text Back",
    channel: "SMS",
    trigger: "Missed call or voicemail",
    enabled: true,
    template: "Hi {{client}}, sorry we missed your call! This is {{owner}} at {{company}}. What do you need a hand with? Reply here and I'll get back to you within the hour.",
  },
  {
    id: "auto-chaser",
    name: "48h Quote Chaser",
    channel: "WhatsApp",
    trigger: "48 hours after a quote is sent with no reply",
    enabled: true,
    template: "Hi {{client}}, {{owner}} from {{company}} here. Just checking you got my quote for the {{job}} ({{amount}}). Happy to talk it through or pop round, no pressure at all.",
  },
  {
    id: "auto-review",
    name: "Post-Job Google Review Request",
    channel: "Email",
    trigger: "1 day after a job is marked complete",
    enabled: false,
    template: "Hi {{client}}, thanks for choosing {{company}} for your {{job}}. If you're happy with the work, a quick Google review would mean the world to a small business: it takes 30 seconds. - {{owner}}",
  },
];

function ago(mins: number): string {
  return new Date(Date.now() - mins * 60000).toISOString();
}

export function buildSeed(trade: TradeType): Data {
  const p = TRADE_POOL[trade];

  const leads: Lead[] = [
    { id: "l-1", client: "Sarah Whitfield", job: p[0].job, source: "Instagram DM", postcode: "N16 8QR", value: p[0].value, urgency: "Hot", stage: "New", received: ago(12) },
    { id: "l-2", client: "Imran Qureshi", job: p[1].job, source: "Website Form", postcode: "SW12 9LD", value: p[1].value, urgency: "Warm", stage: "New", received: ago(95) },
    { id: "l-3", client: "Gemma & Paul Hartley", job: p[2].job, source: "Google", postcode: "M20 4PB", value: p[2].value, urgency: "Hot", stage: "Contacted", received: ago(60 * 5) },
    { id: "l-4", client: "Priya Natarajan", job: p[3].job, source: "Referral", postcode: "B15 2TT", value: p[3].value, urgency: "Cold", stage: "Site Visit", received: ago(60 * 26) },
    { id: "l-5", client: "Callum Reid", job: p[4].job, source: "Instagram DM", postcode: "LS6 1AX", value: p[4].value, urgency: "Warm", stage: "New", received: ago(60 * 30) },
  ];

  const quotes: Quote[] = [
    { id: "q-1", client: "Helen Ashworth", job: p[1].job, postcode: "E17 6HN", amount: p[1].value, depositPct: 25, sent: isoOffset(-1), status: "Viewed" },
    { id: "q-2", client: "Marcus Bell", job: p[2].job, postcode: "BS7 8JQ", amount: p[2].value, depositPct: 30, sent: isoOffset(-3), status: "Awaiting Reply" },
    { id: "q-3", client: "The Okafor Family", job: p[5].job, postcode: "CF14 3DE", amount: p[5].value, depositPct: 20, sent: isoOffset(-6), status: "Accepted", jobId: "j-1" },
    { id: "q-4", client: "Dennis Harker", job: p[3].job, postcode: "NG5 2RF", amount: p[3].value, depositPct: 25, sent: isoOffset(-19), status: "Expired" },
  ];

  const mats = (idx: number, done: number) => p[idx].materials.map((name, i) => ({ name, done: i < done }));
  const jobs: Job[] = [
    { id: "j-1", client: "The Okafor Family", job: p[5].job, address: streetFor(3, "CF14 3DE"), crew: CREWS[0], start: isoOffset(-9), target: isoOffset(21), progress: 35, materials: mats(5, 2), amount: p[5].value, status: "Active" },
    { id: "j-2", client: "Lauren Pierce", job: p[0].job, address: streetFor(5, "SE15 4UH"), crew: CREWS[1], start: isoOffset(-20), target: isoOffset(6), progress: 80, materials: mats(0, 3), amount: p[0].value, status: "Active" },
    { id: "j-3", client: "Tariq Mahmood", job: p[4].job, address: streetFor(8, "L17 7BA"), crew: CREWS[2], start: isoOffset(-4), target: isoOffset(10), progress: 55, materials: mats(4, 2), amount: p[4].value, status: "Active" },
  ];

  const invoices: Invoice[] = [
    { id: "INV-1041", client: "Rachel Donnelly", job: p[1].job, amount: p[1].value, issued: recentThisMonth(9), due: isoOffset(5), status: "Paid", paid: recentThisMonth(2) },
    { id: "INV-1042", client: "Joe & Katie Lamb", job: p[4].job, amount: p[4].value, issued: recentThisMonth(12), due: isoOffset(2), status: "Paid", paid: recentThisMonth(4) },
    { id: "INV-1043", client: "Stuart Ellison", job: p[2].job, amount: p[2].value, issued: isoOffset(-6), due: isoOffset(8), status: "Sent" },
    { id: "INV-1044", client: "Mrs. B. Kowalski", job: p[3].job, amount: p[3].value, issued: isoOffset(-10), due: isoOffset(4), status: "Sent" },
    { id: "INV-1039", client: "Neil Fairweather", job: p[1].job, amount: Math.round(p[1].value * 0.6), issued: isoOffset(-34), due: isoOffset(-20), status: "Overdue" },
  ];

  const log: LogEntry[] = [
    { id: "log-1", at: ago(8), channel: "SMS", text: "Missed-call text back sent to +44 7700 900123", auto: true },
    { id: "log-2", at: ago(75), channel: "WhatsApp", text: "48h quote chaser sent to Marcus Bell", auto: true },
    { id: "log-3", at: ago(60 * 20), channel: "Email", text: "Google review request sent to Rachel Donnelly", auto: true },
  ];

  return { leads, quotes, jobs, invoices, automations: DEFAULT_AUTOMATIONS.map((a) => ({ ...a })), log };
}
''')

# ---------------------------------------------------------------- state
f("src/state/Store.tsx", r'''
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import type { ReactNode } from "react";
import { TRADE_POOL, buildSeed, crewFor, streetFor } from "../data/seed";
import { applyAccent, DEFAULT_BRAND, sanitizeBrand } from "../lib/brand";
import { fill, firstName, gbp, isoOffset, thisMonthPrefix } from "../lib/format";
import { clearTradeosStorage, useLocalStorage } from "../lib/storage";
import type { Brand, Channel, Data, Invoice, Job, Lead, LeadStage, Quote, TradeType, ViewId } from "../types";

interface Stats {
  newLeads: number;
  pipeline: number;
  hotLeads: number;
  quotesOpen: number;
  quotesValue: number;
  activeJobs: number;
  paidThisMonth: number;
  outstanding: number;
  overdue: number;
  overdueCount: number;
}

interface Store {
  brand: Brand;
  setBrand: (patch: Partial<Brand>) => void;
  data: Data;
  stats: Stats;
  view: ViewId;
  setView: (v: ViewId) => void;
  toast: string | null;
  notify: (m: string) => void;
  sendQuote: (leadId: string) => void;
  moveStage: (leadId: string) => void;
  convertQuote: (quoteId: string) => void;
  followUpQuote: (quoteId: string) => void;
  bumpProgress: (jobId: string) => void;
  toggleMaterial: (jobId: string, idx: number) => void;
  completeJob: (jobId: string) => void;
  markPaid: (invoiceId: string) => void;
  remindInvoice: (invoiceId: string) => void;
  toggleAutomation: (id: string) => void;
  setTemplate: (id: string, text: string) => void;
  reseedForTrade: (trade: TradeType) => void;
  renderTemplate: (tpl: string, extra?: Record<string, string>) => string;
  exportJSON: () => void;
  resetDemo: () => void;
}

const Ctx = createContext<Store | null>(null);
let counter = 0;
const uid = (p: string) => p + "-" + Date.now().toString(36) + (counter++).toString(36);
const NEXT_STAGE: Record<LeadStage, LeadStage | null> = { New: "Contacted", Contacted: "Site Visit", "Site Visit": null };

export function StoreProvider({ children }: { children: ReactNode }) {
  const [brand, setBrandState] = useLocalStorage<Brand>("brand", () => DEFAULT_BRAND);
  const [data, setData] = useLocalStorage<Data>("data", () => buildSeed(DEFAULT_BRAND.trade));
  const [view, setView] = useState<ViewId>("leads");
  const [toast, setToast] = useState<string | null>(null);
  const toastTimer = useRef<number | undefined>(undefined);

  const safeBrand = useMemo(() => sanitizeBrand(brand), [brand]);

  useEffect(() => {
    applyAccent(safeBrand.accent);
    document.title = safeBrand.company + " | CRM powered by TradeOS";
  }, [safeBrand]);

  const notify = useCallback((m: string) => {
    setToast(m);
    window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(null), 2600);
  }, []);
  useEffect(() => () => window.clearTimeout(toastTimer.current), []);

  const setBrand = useCallback((patch: Partial<Brand>) => setBrandState((b) => ({ ...sanitizeBrand(b), ...patch })), [setBrandState]);

  const renderTemplate = useCallback(
    (tpl: string, extra: Record<string, string> = {}) =>
      fill(tpl, { company: safeBrand.company, owner: firstName(safeBrand.owner), client: "Sam", job: "job", amount: "£0", ...extra }),
    [safeBrand],
  );

  const addLog = (d: Data, channel: Channel, text: string, auto: boolean): Data => ({
    ...d,
    log: [{ id: uid("log"), at: new Date().toISOString(), channel, text, auto }, ...d.log].slice(0, 40),
  });

  const sendQuote = useCallback(
    (leadId: string) => {
      const lead = data.leads.find((l) => l.id === leadId);
      if (!lead) return;
      setData((d) => {
        const quote: Quote = {
          id: uid("q"), client: lead.client, job: lead.job, postcode: lead.postcode, amount: lead.value,
          depositPct: 25, sent: isoOffset(0), status: "Awaiting Reply",
        };
        const next = { ...d, leads: d.leads.filter((l) => l.id !== leadId), quotes: [quote, ...d.quotes] };
        return addLog(next, "Email", "Quote " + gbp(lead.value) + " for " + lead.job + " sent to " + lead.client, false);
      });
      notify("Quote sent to " + lead.client + " - moved to Quotes");
    },
    [data.leads, setData, notify],
  );

  const moveStage = useCallback(
    (leadId: string) => {
      const lead = data.leads.find((l) => l.id === leadId);
      const next = lead ? NEXT_STAGE[lead.stage] : null;
      if (!lead || !next) return;
      setData((d) => ({ ...d, leads: d.leads.map((l: Lead) => (l.id === leadId ? { ...l, stage: next } : l)) }));
      notify(lead.client + " -> " + next);
    },
    [data.leads, setData, notify],
  );

  const convertQuote = useCallback(
    (quoteId: string) => {
      const q = data.quotes.find((x) => x.id === quoteId);
      if (!q || q.jobId) return;
      const pool = TRADE_POOL[safeBrand.trade].find((p) => p.job === q.job);
      const materials = (pool ? pool.materials : ["Materials (TBC)", "Skip hire", "Consumables"]).map((name) => ({ name, done: false }));
      const jobId = uid("j");
      setData((d) => {
        const job: Job = {
          id: jobId, client: q.client, job: q.job, address: streetFor(d.jobs.length + 2, q.postcode), crew: crewFor(d.jobs.length),
          start: isoOffset(7), target: isoOffset(35), progress: 0, materials, amount: q.amount, status: "Active",
        };
        const next = { ...d, jobs: [job, ...d.jobs], quotes: d.quotes.map((x) => (x.id === quoteId ? { ...x, status: "Accepted" as const, jobId } : x)) };
        return addLog(next, "WhatsApp", "Quote accepted - deposit request sent to " + q.client + " (" + gbp((q.amount * q.depositPct) / 100) + ")", false);
      });
      notify(q.client + " approved - job created on the board");
    },
    [data.quotes, safeBrand.trade, setData, notify],
  );

  const followUpQuote = useCallback(
    (quoteId: string) => {
      const q = data.quotes.find((x) => x.id === quoteId);
      if (!q) return;
      const auto = data.automations.find((a) => a.id === "auto-chaser");
      const channel: Channel = auto ? auto.channel : "WhatsApp";
      setData((d) => addLog(d, channel, "Quote chaser sent to " + q.client + " for the " + q.job, true));
      notify("Follow-up sent to " + q.client + " via " + channel);
    },
    [data.quotes, data.automations, setData, notify],
  );

  const bumpProgress = useCallback(
    (jobId: string) => setData((d) => ({ ...d, jobs: d.jobs.map((j) => (j.id === jobId && j.status === "Active" ? { ...j, progress: Math.min(95, j.progress + 10) } : j)) })),
    [setData],
  );

  const toggleMaterial = useCallback(
    (jobId: string, idx: number) =>
      setData((d) => ({
        ...d,
        jobs: d.jobs.map((j) => (j.id === jobId ? { ...j, materials: j.materials.map((m, i) => (i === idx ? { ...m, done: !m.done } : m)) } : j)),
      })),
    [setData],
  );

  const completeJob = useCallback(
    (jobId: string) => {
      const job = data.jobs.find((j) => j.id === jobId);
      if (!job || job.status === "Complete") return;
      setData((d) => {
        const num = 1045 + d.invoices.length;
        const inv: Invoice = { id: "INV-" + num, client: job.client, job: job.job, amount: job.amount, issued: isoOffset(0), due: isoOffset(14), status: "Sent" };
        const next = {
          ...d,
          invoices: [inv, ...d.invoices],
          jobs: d.jobs.map((j) => (j.id === jobId ? { ...j, status: "Complete" as const, progress: 100, invoiceId: inv.id, materials: j.materials.map((m) => ({ ...m, done: true })) } : j)),
        };
        return addLog(next, "Email", "Invoice " + inv.id + " (" + gbp(inv.amount) + ") sent to " + job.client, false);
      });
      notify("Job complete - invoice raised for " + gbp(job.amount));
    },
    [data.jobs, setData, notify],
  );

  const markPaid = useCallback(
    (invoiceId: string) => {
      const inv = data.invoices.find((i) => i.id === invoiceId);
      if (!inv || inv.status === "Paid") return;
      setData((d) => {
        const next = { ...d, invoices: d.invoices.map((i) => (i.id === invoiceId ? { ...i, status: "Paid" as const, paid: isoOffset(0) } : i)) };
        return addLog(next, "Email", "Payment received " + gbp(inv.amount) + " from " + inv.client, false);
      });
      notify(gbp(inv.amount) + " marked as paid");
    },
    [data.invoices, setData, notify],
  );

  const remindInvoice = useCallback(
    (invoiceId: string) => {
      const inv = data.invoices.find((i) => i.id === invoiceId);
      if (!inv) return;
      setData((d) => addLog(d, "SMS", "Payment reminder for " + inv.id + " sent to " + inv.client, false));
      notify("Reminder sent to " + inv.client);
    },
    [data.invoices, setData, notify],
  );

  const toggleAutomation = useCallback(
    (id: string) => setData((d) => ({ ...d, automations: d.automations.map((a) => (a.id === id ? { ...a, enabled: !a.enabled } : a)) })),
    [setData],
  );

  const setTemplate = useCallback(
    (id: string, text: string) => setData((d) => ({ ...d, automations: d.automations.map((a) => (a.id === id ? { ...a, template: text } : a)) })),
    [setData],
  );

  const reseedForTrade = useCallback(
    (trade: TradeType) => {
      setData((d) => ({ ...buildSeed(trade), automations: d.automations, log: d.log }));
    },
    [setData],
  );

  const stats = useMemo<Stats>(() => {
    const open = data.quotes.filter((q) => q.status === "Viewed" || q.status === "Awaiting Reply");
    const prefix = thisMonthPrefix();
    const unpaid = data.invoices.filter((i) => i.status !== "Paid");
    const overdue = data.invoices.filter((i) => i.status === "Overdue");
    return {
      newLeads: data.leads.filter((l) => l.stage === "New").length,
      pipeline: data.leads.reduce((s, l) => s + l.value, 0),
      hotLeads: data.leads.filter((l) => l.urgency === "Hot").length,
      quotesOpen: open.length,
      quotesValue: open.reduce((s, q) => s + q.amount, 0),
      activeJobs: data.jobs.filter((j) => j.status === "Active").length,
      paidThisMonth: data.invoices.filter((i) => i.status === "Paid" && (i.paid ?? "").startsWith(prefix)).reduce((s, i) => s + i.amount, 0),
      outstanding: unpaid.filter((i) => i.status === "Sent").reduce((s, i) => s + i.amount, 0),
      overdue: overdue.reduce((s, i) => s + i.amount, 0),
      overdueCount: overdue.length,
    };
  }, [data]);

  const exportJSON = useCallback(() => {
    const blob = new Blob([JSON.stringify({ exportedAt: new Date().toISOString(), brand: safeBrand, data }, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "tradeos-" + safeBrand.company.toLowerCase().replace(/[^a-z0-9]+/g, "-") + ".json";
    a.click();
    URL.revokeObjectURL(url);
    notify("Exported JSON");
  }, [safeBrand, data, notify]);

  const resetDemo = useCallback(() => {
    clearTradeosStorage();
    setBrandState(DEFAULT_BRAND);
    setData(buildSeed(DEFAULT_BRAND.trade));
    setView("leads");
    notify("Demo reset to defaults");
  }, [setBrandState, setData, notify]);

  const value: Store = {
    brand: safeBrand, setBrand, data, stats, view, setView, toast, notify, sendQuote, moveStage, convertQuote, followUpQuote,
    bumpProgress, toggleMaterial, completeJob, markPaid, remindInvoice, toggleAutomation, setTemplate, reseedForTrade,
    renderTemplate, exportJSON, resetDemo,
  };
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useStore(): Store {
  const v = useContext(Ctx);
  if (!v) throw new Error("useStore must be used inside StoreProvider");
  return v;
}
''')

# ---------------------------------------------------------------- ui kit
f("src/components/ui.tsx", r'''
import { useEffect } from "react";
import type { ReactNode } from "react";
import { X } from "lucide-react";

export function cx(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(" ");
}

export function Glass({ children, className, hover }: { children: ReactNode; className?: string; hover?: boolean }) {
  return <div className={cx("glass", hover && "glass-hover", className)}>{children}</div>;
}

export function PageHeader({ title, subtitle, right }: { title: string; subtitle: string; right?: ReactNode }) {
  return (
    <header className="mb-5 flex flex-wrap items-end justify-between gap-3 animate-rise">
      <div>
        <h1 className="bg-gradient-to-r from-white to-white/60 bg-clip-text text-3xl font-semibold tracking-tight text-transparent md:text-4xl">{title}</h1>
        <p className="mt-1 text-sm text-white/55">{subtitle}</p>
      </div>
      {right}
    </header>
  );
}

export function Stat({ label, value, sub, tone }: { label: string; value: string; sub?: string; tone?: "accent" | "good" | "warn" | "bad" }) {
  const color = tone === "accent" ? "text-accent" : tone === "good" ? "text-emerald-300" : tone === "warn" ? "text-amber-300" : tone === "bad" ? "text-rose-300" : "text-white";
  return (
    <Glass className="p-4" hover>
      <div className="kpi-label">{label}</div>
      <div className={cx("mt-1.5 text-2xl font-semibold tabular-nums sm:text-3xl", color)}>{value}</div>
      {sub && <div className="mt-1 text-xs text-white/45">{sub}</div>}
    </Glass>
  );
}

export type Tone = "accent" | "good" | "warn" | "bad" | "info" | "muted";
const TONE: Record<Tone, string> = {
  accent: "border-accent/40 bg-accent/15 text-accent",
  good: "border-emerald-300/30 bg-emerald-400/15 text-emerald-200",
  warn: "border-amber-300/30 bg-amber-400/15 text-amber-200",
  bad: "border-rose-300/30 bg-rose-400/15 text-rose-200",
  info: "border-sky-300/30 bg-sky-400/15 text-sky-200",
  muted: "border-white/10 bg-white/[0.06] text-white/65",
};

export function Chip({ tone = "muted", children }: { tone?: Tone; children: ReactNode }) {
  return <span className={cx("inline-flex items-center gap-1 whitespace-nowrap rounded-full border px-2.5 py-0.5 text-[11px] font-semibold", TONE[tone])}>{children}</span>;
}

export function ProgressBar({ pct }: { pct: number }) {
  return (
    <div className="h-2 overflow-hidden rounded-full bg-white/10" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
      <div className="h-full rounded-full bg-accent shadow-[0_0_10px_var(--accent-glow)] transition-all duration-500" style={{ width: pct + "%" }} />
    </div>
  );
}

export function Toggle({ on, onChange, label }: { on: boolean; onChange: (next: boolean) => void; label: string }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-label={label}
      onClick={() => onChange(!on)}
      className={cx("relative h-[26px] w-[44px] shrink-0 rounded-full transition-colors duration-200", on ? "bg-accent shadow-[0_0_14px_var(--accent-glow)]" : "bg-white/[0.16]")}
    >
      <span className={cx("absolute top-[2px] h-[22px] w-[22px] rounded-full bg-white shadow-md transition-all duration-200", on ? "left-[20px]" : "left-[2px]")} />
    </button>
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
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/55 p-3 backdrop-blur-sm sm:items-center sm:p-4" onClick={onClose}>
      <div className="glass-strong max-h-[92vh] w-full max-w-lg animate-rise overflow-y-auto p-5 sm:p-6" onClick={(e) => e.stopPropagation()} role="dialog" aria-label={title}>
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
''')

# ---------------------------------------------------------------- shell
f("src/components/Shell.tsx", r'''
import { useState } from "react";
import { CheckCircle2, Download, FileText, MessageSquareText, Palette, PoundSterling, RotateCcw, UserPlus, Hammer } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { TRADE_ICON } from "../lib/brand";
import { gbp, greeting, firstName } from "../lib/format";
import { useStore } from "../state/Store";
import type { ViewId } from "../types";
import { CustomizeModal } from "./CustomizeModal";
import { cx } from "./ui";

interface NavItem {
  id: ViewId;
  label: string;
  short: string;
  icon: LucideIcon;
}

const NAV: NavItem[] = [
  { id: "leads", label: "New Leads", short: "Leads", icon: UserPlus },
  { id: "quotes", label: "Quotes Sent", short: "Quotes", icon: FileText },
  { id: "jobs", label: "Active Jobs", short: "Jobs", icon: Hammer },
  { id: "invoices", label: "Invoices Paid", short: "Paid", icon: PoundSterling },
  { id: "followups", label: "Auto Follow-Ups", short: "Auto", icon: MessageSquareText },
];

function useBadges(): Record<ViewId, number> {
  const { stats, data } = useStore();
  return {
    leads: stats.newLeads,
    quotes: stats.quotesOpen,
    jobs: stats.activeJobs,
    invoices: stats.overdueCount,
    followups: data.automations.filter((a) => a.enabled).length,
  };
}

export function Ambient() {
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden="true">
      <div className="absolute -left-32 -top-32 h-[520px] w-[520px] animate-floaty rounded-full bg-white/[0.05] blur-[130px]" />
      <div className="absolute right-[-120px] top-[18%] h-[460px] w-[460px] animate-floaty-slow rounded-full bg-white/[0.035] blur-[130px]" />
      <div className="absolute bottom-[-160px] left-[28%] h-[520px] w-[520px] animate-floaty rounded-full bg-accent/[0.06] blur-[150px]" />
    </div>
  );
}

export function Sidebar() {
  const { view, setView, brand } = useStore();
  const badges = useBadges();
  const Logo = TRADE_ICON[brand.trade];
  return (
    <aside className="sticky top-4 m-4 hidden h-[calc(100vh-2rem)] w-64 shrink-0 flex-col md:flex">
      <div className="glass flex h-full flex-col !rounded-[28px] p-4">
        <div className="mb-6 flex items-center gap-3 px-1">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[14px] bg-accent text-[#05060a] shadow-glow">
            <Logo size={18} />
          </div>
          <div className="min-w-0">
            <div className="truncate text-base font-semibold leading-tight" data-testid="brand-company">{brand.company}</div>
            <div className="text-[11px] uppercase tracking-wider text-white/45">{brand.trade} CRM</div>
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
                  "flex w-full items-center gap-3 rounded-2xl border px-3 py-2.5 text-sm font-medium tracking-[-0.01em] transition",
                  active ? "border-white/[0.08] bg-white/[0.09] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]" : "border-transparent text-white/65 hover:bg-white/[0.07] hover:text-white",
                )}
              >
                <Icon size={17} className={active ? "text-accent" : ""} />
                {n.label}
                {badges[n.id] > 0 && (
                  <span className={cx("ml-auto rounded-full px-2 py-0.5 text-[11px] font-semibold", n.id === "invoices" ? "bg-rose-400/25 text-rose-200" : "bg-white/10 text-white/70")}>{badges[n.id]}</span>
                )}
              </button>
            );
          })}
        </nav>
        <div className="mt-auto rounded-2xl border border-white/[0.08] bg-white/[0.04] p-3 text-xs text-white/55">
          <div className="mb-1 font-semibold text-white/80">Demo workspace</div>
          Everything here is sample data. Click Brand to make it yours.
        </div>
      </div>
    </aside>
  );
}

export function MobileNav() {
  const { view, setView } = useStore();
  const badges = useBadges();
  return (
    <nav className="glass-strong fixed inset-x-4 z-30 flex justify-around !rounded-full p-1.5 md:hidden" style={{ bottom: "max(1rem, env(safe-area-inset-bottom))" }}>
      {NAV.map((n) => {
        const Icon = n.icon;
        return (
          <button
            key={n.id}
            aria-label={n.label}
            onClick={() => setView(n.id)}
            className={cx(
              "flex flex-1 flex-col items-center gap-0.5 rounded-full py-2 text-[10px] font-medium transition",
              view === n.id ? "bg-white/[0.14] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.16)]" : "text-white/50",
            )}
          >
            <span className="relative">
              <Icon size={18} className={view === n.id ? "text-accent" : ""} />
              {badges[n.id] > 0 && n.id !== "followups" && (
                <span className={cx("absolute -right-2.5 -top-1.5 flex h-4 min-w-[16px] items-center justify-center rounded-full px-1 text-[9px] font-bold text-[#05060a]", n.id === "invoices" ? "bg-rose-300" : "bg-accent")}>{badges[n.id]}</span>
              )}
            </span>
            {n.short}
          </button>
        );
      })}
    </nav>
  );
}

export function TopBar() {
  const { brand, stats, exportJSON, resetDemo } = useStore();
  const [open, setOpen] = useState(false);
  const Logo = TRADE_ICON[brand.trade];
  return (
    <div className="mb-5 flex items-center justify-between gap-2">
      <div className="hidden min-w-0 md:block">
        <div className="text-xs text-white/45">{greeting()}, {firstName(brand.owner)}</div>
        <div className="truncate text-sm font-medium text-white/80">{brand.company}</div>
      </div>
      <div className="glass-strong flex min-w-0 items-center gap-2 !rounded-full px-3.5 py-2 text-xs md:mx-auto" data-testid="island">
        <Logo size={14} className="shrink-0 text-accent" />
        <span className="truncate font-medium text-white/85">{brand.company}</span>
        <span className="hidden h-3 w-px bg-white/15 sm:block" />
        <span className="hidden whitespace-nowrap font-mono tabular-nums text-white/55 sm:block">{stats.newLeads} new - {gbp(stats.pipeline)} pipeline</span>
      </div>
      <div className="flex shrink-0 gap-1.5">
        <button className="btn btn-primary" onClick={() => setOpen(true)} aria-label="Customize Brand">
          <Palette size={13} /> <span className="hidden sm:inline">Customize Brand</span><span className="sm:hidden">Brand</span>
        </button>
        <button className="btn hidden sm:inline-flex" onClick={exportJSON}>
          <Download size={13} /> Export JSON
        </button>
        <button className="btn btn-danger hidden sm:inline-flex" onClick={resetDemo}>
          <RotateCcw size={13} /> Reset Demo
        </button>
      </div>
      {open && <CustomizeModal onClose={() => setOpen(false)} />}
    </div>
  );
}

export function Toast() {
  const { toast } = useStore();
  if (!toast) return null;
  return (
    <div className="glass-strong fixed right-4 top-4 z-[60] flex animate-rise items-center gap-2 px-4 py-2.5 text-sm">
      <CheckCircle2 size={16} className="text-emerald-300" />
      {toast}
    </div>
  );
}
''')

f("src/components/CustomizeModal.tsx", r'''
import { useState } from "react";
import { Download, RotateCcw } from "lucide-react";
import { ACCENTS, TRADE_ICON } from "../lib/brand";
import { useStore } from "../state/Store";
import { TRADES } from "../types";
import type { TradeType } from "../types";
import { Modal, Toggle, cx } from "./ui";

/** Edits apply LIVE: every keystroke / click re-brands the whole dashboard behind the modal. */
export function CustomizeModal({ onClose }: { onClose: () => void }) {
  const { brand, setBrand, reseedForTrade, exportJSON, resetDemo, notify } = useStore();
  const [swap, setSwap] = useState(true);

  const pickTrade = (t: TradeType) => {
    setBrand({ trade: t });
    if (swap) {
      reseedForTrade(t);
      notify("Demo data swapped to " + t);
    }
  };

  return (
    <Modal title="Customize Brand" onClose={onClose}>
      <p className="mb-4 text-sm text-white/55">Type a prospect's details - the whole dashboard re-brands live behind this panel.</p>
      <div className="space-y-4">
        <div>
          <label className="label" htmlFor="brand-company">Company name</label>
          <input id="brand-company" className="input" value={brand.company} onChange={(e) => setBrand({ company: e.target.value })} placeholder="Apex Roofing London" />
        </div>
        <div>
          <label className="label" htmlFor="brand-owner">Owner name</label>
          <input id="brand-owner" className="input" value={brand.owner} onChange={(e) => setBrand({ owner: e.target.value })} placeholder="Jack Turner" />
        </div>
        <div>
          <div className="label">Trade type</div>
          <div className="flex flex-wrap gap-2">
            {TRADES.map((t) => {
              const Icon = TRADE_ICON[t];
              return (
                <button key={t} className={cx("pill", brand.trade === t && "pill-active")} onClick={() => pickTrade(t)} aria-pressed={brand.trade === t}>
                  <Icon size={13} /> {t}
                </button>
              );
            })}
          </div>
          <label className="mt-2 flex items-center gap-2.5 text-xs text-white/55">
            <Toggle on={swap} onChange={setSwap} label="Swap demo data to match trade" /> Swap demo jobs to match the trade (resets edited data)
          </label>
        </div>
        <div>
          <div className="label">Accent colour</div>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {ACCENTS.map((a) => (
              <button
                key={a.id}
                onClick={() => setBrand({ accent: a.id })}
                aria-pressed={brand.accent === a.id}
                className={cx(
                  "flex items-center gap-2 rounded-2xl border px-3 py-2 text-left text-xs font-medium transition",
                  brand.accent === a.id ? "border-white/40 bg-white/[0.12] text-white" : "border-white/[0.08] bg-white/[0.04] text-white/65 hover:bg-white/[0.09]",
                )}
              >
                <span className="h-4 w-4 shrink-0 rounded-full" style={{ background: a.color, boxShadow: "0 0 10px " + a.color }} />
                {a.label}
              </button>
            ))}
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.08] pt-4">
          <div className="flex gap-2">
            <button className="btn" onClick={exportJSON}><Download size={13} /> Export JSON</button>
            <button className="btn btn-danger" onClick={() => { resetDemo(); onClose(); }}><RotateCcw size={13} /> Reset Demo</button>
          </div>
          <button className="btn btn-primary !px-5 !py-2" onClick={onClose}>Done</button>
        </div>
      </div>
    </Modal>
  );
}
''')

# ---------------------------------------------------------------- views
f("src/views/Leads.tsx", r'''
import { ArrowRightCircle, Flame, Globe, Instagram, MapPin, Search, Send, Users } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Chip, Glass, PageHeader, Stat } from "../components/ui";
import type { Tone } from "../components/ui";
import { gbp, timeAgo } from "../lib/format";
import { useStore } from "../state/Store";
import type { LeadSource, Urgency } from "../types";

const SOURCE_ICON: Record<LeadSource, LucideIcon> = { "Instagram DM": Instagram, "Website Form": Globe, Google: Search, Referral: Users };
const URGENCY_TONE: Record<Urgency, Tone> = { Hot: "bad", Warm: "warn", Cold: "info" };

export function Leads() {
  const { data, stats, sendQuote, moveStage } = useStore();
  return (
    <div className="space-y-5">
      <PageHeader title="New Leads" subtitle="Every enquiry in one place. Quote the hot ones first." />
      <div className="grid grid-cols-3 gap-3">
        <Stat label="New today" value={String(stats.newLeads)} sub="waiting for a reply" />
        <Stat label="Pipeline" value={gbp(stats.pipeline)} sub={data.leads.length + " open leads"} tone="accent" />
        <Stat label="Hot leads" value={String(stats.hotLeads)} sub="reply within the hour" tone="bad" />
      </div>
      {data.leads.length === 0 && <Glass className="p-8 text-center text-sm text-white/55">No open leads - everything has been quoted. Nice work.</Glass>}
      <div className="grid gap-3 lg:grid-cols-2">
        {data.leads.map((l) => {
          const SrcIcon = SOURCE_ICON[l.source];
          const canMove = l.stage !== "Site Visit";
          return (
            <Glass key={l.id} className="p-5" hover>
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="truncate text-base font-semibold">{l.client}</div>
                  <div className="mt-0.5 text-sm text-white/65">{l.job}</div>
                </div>
                <div className="shrink-0 text-right">
                  <div className="text-xl font-semibold tabular-nums">{gbp(l.value)}</div>
                  <div className="text-[11px] text-white/40">est. value</div>
                </div>
              </div>
              <div className="mt-3 flex flex-wrap items-center gap-1.5">
                <Chip tone={URGENCY_TONE[l.urgency]}>{l.urgency === "Hot" && <Flame size={11} />}{l.urgency}</Chip>
                <Chip><SrcIcon size={11} /> {l.source}</Chip>
                <Chip><MapPin size={11} /> {l.postcode}</Chip>
                <Chip tone="accent">{l.stage}</Chip>
                <span className="ml-auto text-[11px] text-white/40">{timeAgo(l.received)}</span>
              </div>
              <div className="mt-4 flex gap-2">
                <button className="btn btn-primary flex-1 !py-2" onClick={() => sendQuote(l.id)}><Send size={13} /> Send Quote</button>
                <button className="btn flex-1 !py-2" onClick={() => moveStage(l.id)} disabled={!canMove}>
                  <ArrowRightCircle size={13} /> {canMove ? "Move Stage" : "Ready to quote"}
                </button>
              </div>
            </Glass>
          );
        })}
      </div>
    </div>
  );
}
''')

f("src/views/Quotes.tsx", r'''
import { BellRing, CheckCircle2 } from "lucide-react";
import { Chip, Glass, PageHeader, Stat } from "../components/ui";
import type { Tone } from "../components/ui";
import { gbp, shortDate } from "../lib/format";
import { useStore } from "../state/Store";
import type { QuoteStatus } from "../types";

const TONE: Record<QuoteStatus, Tone> = { Viewed: "info", "Awaiting Reply": "warn", Accepted: "good", Expired: "bad" };

export function Quotes() {
  const { data, stats, convertQuote, followUpQuote } = useStore();
  const accepted = data.quotes.filter((q) => q.status === "Accepted").reduce((s, q) => s + q.amount, 0);
  return (
    <div className="space-y-5">
      <PageHeader title="Quotes Sent" subtitle="Know who has opened your quote and chase the ones gone quiet." />
      <div className="grid grid-cols-3 gap-3">
        <Stat label="Open quotes" value={String(stats.quotesOpen)} sub="viewed or awaiting reply" />
        <Stat label="Open value" value={gbp(stats.quotesValue)} tone="accent" />
        <Stat label="Won" value={gbp(accepted)} sub="accepted quotes" tone="good" />
      </div>
      <div className="space-y-3">
        {data.quotes.map((q) => {
          const done = q.status === "Accepted";
          return (
            <Glass key={q.id} className="p-5" hover>
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-base font-semibold">{q.client}</span>
                    <Chip tone={TONE[q.status]}>{q.status}</Chip>
                  </div>
                  <div className="mt-0.5 text-sm text-white/65">{q.job} - {q.postcode}</div>
                  <div className="mt-2 text-xs text-white/45">Sent {shortDate(q.sent)} - {q.depositPct}% deposit ({gbp((q.amount * q.depositPct) / 100)})</div>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-semibold tabular-nums">{gbp(q.amount)}</div>
                  <div className="text-[11px] text-white/40">quote total</div>
                </div>
              </div>
              <div className="mt-4 flex flex-col gap-2 sm:flex-row">
                <button className="btn btn-primary flex-1 !py-2" onClick={() => convertQuote(q.id)} disabled={!!q.jobId}>
                  <CheckCircle2 size={13} /> {q.jobId ? "Converted to Job" : "Approve & Convert to Job"}
                </button>
                <button className="btn flex-1 !py-2" onClick={() => followUpQuote(q.id)} disabled={done}>
                  <BellRing size={13} /> Trigger Follow-Up
                </button>
              </div>
            </Glass>
          );
        })}
      </div>
    </div>
  );
}
''')

f("src/views/Jobs.tsx", r'''
import { CalendarDays, CheckCircle2, Circle, MapPin, Plus, ReceiptText, Users } from "lucide-react";
import { Chip, Glass, PageHeader, ProgressBar, Stat } from "../components/ui";
import { gbp, shortDate } from "../lib/format";
import { useStore } from "../state/Store";

export function Jobs() {
  const { data, stats, bumpProgress, toggleMaterial, completeJob } = useStore();
  const active = data.jobs.filter((j) => j.status === "Active");
  const value = active.reduce((s, j) => s + j.amount, 0);
  return (
    <div className="space-y-5">
      <PageHeader title="Active Jobs" subtitle="Live board: who is on site, how far along, what materials are still needed." />
      <div className="grid grid-cols-3 gap-3">
        <Stat label="On site" value={String(stats.activeJobs)} sub="active jobs" />
        <Stat label="Work in hand" value={gbp(value)} tone="accent" />
        <Stat label="Avg progress" value={(active.length ? Math.round(active.reduce((s, j) => s + j.progress, 0) / active.length) : 0) + "%"} />
      </div>
      <div className="grid gap-3 lg:grid-cols-2">
        {data.jobs.map((j) => {
          const complete = j.status === "Complete";
          return (
            <Glass key={j.id} className="p-5" hover>
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="truncate text-base font-semibold">{j.job}</span>
                    {complete && <Chip tone="good">Complete</Chip>}
                  </div>
                  <div className="text-sm text-white/65">{j.client}</div>
                </div>
                <div className="text-xl font-semibold tabular-nums">{gbp(j.amount)}</div>
              </div>
              <div className="mt-3 space-y-1 text-xs text-white/55">
                <div className="flex items-center gap-1.5"><MapPin size={12} className="shrink-0" /> {j.address}</div>
                <div className="flex items-center gap-1.5"><Users size={12} className="shrink-0" /> {j.crew}</div>
                <div className="flex items-center gap-1.5"><CalendarDays size={12} className="shrink-0" /> {shortDate(j.start)} to {shortDate(j.target)}</div>
              </div>
              <div className="mt-4">
                <div className="mb-1.5 flex items-center justify-between text-xs">
                  <span className="text-white/55">Progress</span>
                  <span className="font-semibold tabular-nums">{j.progress}%</span>
                </div>
                <ProgressBar pct={j.progress} />
              </div>
              <div className="mt-4">
                <div className="label">Materials</div>
                <div className="grid gap-1 sm:grid-cols-2">
                  {j.materials.map((m, i) => (
                    <button key={m.name} onClick={() => toggleMaterial(j.id, i)} disabled={complete} className="flex items-center gap-2 rounded-xl px-2 py-1 text-left text-xs transition hover:bg-white/[0.06]">
                      {m.done ? <CheckCircle2 size={14} className="shrink-0 text-accent" /> : <Circle size={14} className="shrink-0 text-white/30" />}
                      <span className={m.done ? "text-white/45 line-through" : "text-white/80"}>{m.name}</span>
                    </button>
                  ))}
                </div>
              </div>
              <div className="mt-4 flex gap-2">
                {complete ? (
                  <button className="btn flex-1 !py-2" disabled><ReceiptText size={13} /> Invoiced {j.invoiceId}</button>
                ) : (
                  <>
                    <button className="btn !py-2" onClick={() => bumpProgress(j.id)}><Plus size={13} /> 10%</button>
                    <button className="btn btn-primary flex-1 !py-2" onClick={() => completeJob(j.id)}><ReceiptText size={13} /> Mark Complete & Invoice</button>
                  </>
                )}
              </div>
            </Glass>
          );
        })}
      </div>
    </div>
  );
}
''')

f("src/views/Invoices.tsx", r'''
import { BellRing, BadgeCheck } from "lucide-react";
import { Chip, Glass, PageHeader, Stat } from "../components/ui";
import type { Tone } from "../components/ui";
import { gbp, shortDate } from "../lib/format";
import { useStore } from "../state/Store";
import type { InvoiceStatus } from "../types";

const TONE: Record<InvoiceStatus, Tone> = { Paid: "good", Sent: "info", Overdue: "bad" };

export function Invoices() {
  const { data, stats, markPaid, remindInvoice } = useStore();
  return (
    <div className="space-y-5">
      <PageHeader title="Invoices Paid" subtitle="Cash in, cash owed, cash late. Chase it in one tap." />
      <div className="grid grid-cols-3 gap-3">
        <Stat label="Paid this month" value={gbp(stats.paidThisMonth)} tone="good" />
        <Stat label="Outstanding" value={gbp(stats.outstanding)} sub="sent, not yet due" tone="warn" />
        <Stat label="Overdue" value={gbp(stats.overdue)} sub={stats.overdueCount + " invoice" + (stats.overdueCount === 1 ? "" : "s")} tone="bad" />
      </div>
      <Glass className="divide-y divide-white/[0.06] overflow-hidden !rounded-[22px]">
        {data.invoices.map((i) => (
          <div key={i.id} className="flex flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center">
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-semibold">{i.client}</span>
                <Chip tone={TONE[i.status]}>{i.status}</Chip>
              </div>
              <div className="mt-0.5 text-xs text-white/50">
                {i.id} - {i.job} - issued {shortDate(i.issued)} - {i.status === "Paid" && i.paid ? "paid " + shortDate(i.paid) : "due " + shortDate(i.due)}
              </div>
            </div>
            <div className="text-xl font-semibold tabular-nums">{gbp(i.amount)}</div>
            <div className="flex gap-2">
              <button className="btn btn-primary" onClick={() => markPaid(i.id)} disabled={i.status === "Paid"}><BadgeCheck size={13} /> Mark Paid</button>
              <button className="btn" onClick={() => remindInvoice(i.id)} disabled={i.status === "Paid"}><BellRing size={13} /> Send Reminder</button>
            </div>
          </div>
        ))}
      </Glass>
    </div>
  );
}
''')

f("src/views/FollowUps.tsx", r'''
import { useState } from "react";
import { Mail, MessageCircle, MessageSquare, Pencil, Radio } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Chip, Glass, PageHeader, Toggle } from "../components/ui";
import type { Tone } from "../components/ui";
import { timeAgo } from "../lib/format";
import { useStore } from "../state/Store";
import type { Channel } from "../types";

const CH_ICON: Record<Channel, LucideIcon> = { SMS: MessageSquare, WhatsApp: MessageCircle, Email: Mail };
const CH_TONE: Record<Channel, Tone> = { SMS: "info", WhatsApp: "good", Email: "warn" };

export function FollowUps() {
  const { data, toggleAutomation, setTemplate, renderTemplate } = useStore();
  const [editing, setEditing] = useState<string | null>(null);
  return (
    <div className="space-y-5">
      <PageHeader title="Auto Follow-Ups" subtitle="Never lose a job to a slow reply again. These run on their own." />
      <div className="grid gap-5 lg:grid-cols-5">
        <div className="space-y-3 lg:col-span-3">
          {data.automations.map((a) => {
            const Icon = CH_ICON[a.channel];
            const preview = renderTemplate(a.template, { client: "Sam", job: "kitchen refit", amount: "£6,800" });
            return (
              <Glass key={a.id} className="p-5" hover>
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="text-base font-semibold">{a.name}</div>
                    <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-white/50">
                      <Chip tone={CH_TONE[a.channel]}><Icon size={11} /> {a.channel}</Chip>
                      <span>{a.trigger}</span>
                    </div>
                  </div>
                  <Toggle on={a.enabled} onChange={() => toggleAutomation(a.id)} label={"Toggle " + a.name} />
                </div>
                <div className={a.enabled ? "mt-4" : "mt-4 opacity-45"}>
                  {editing === a.id ? (
                    <textarea className="input min-h-[96px]" value={a.template} onChange={(e) => setTemplate(a.id, e.target.value)} aria-label={"Edit template for " + a.name} />
                  ) : (
                    <div className="max-w-[92%] rounded-2xl rounded-bl-md border border-white/[0.08] bg-white/[0.07] px-3.5 py-2.5 text-sm leading-relaxed text-white/85">{preview}</div>
                  )}
                </div>
                <div className="mt-3 flex items-center justify-between text-[11px] text-white/40">
                  <span>{editing === a.id ? "Use {{client}} {{owner}} {{company}} {{job}} {{amount}}" : "Preview with sample client"}</span>
                  <button className="btn !py-1" onClick={() => setEditing(editing === a.id ? null : a.id)}><Pencil size={11} /> {editing === a.id ? "Done" : "Edit message"}</button>
                </div>
              </Glass>
            );
          })}
        </div>
        <section className="lg:col-span-2">
          <h2 className="mb-3 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-white/80"><Radio size={15} className="text-accent" /> Live activity</h2>
          <Glass className="divide-y divide-white/[0.06] overflow-hidden !rounded-[22px]">
            {data.log.map((e) => {
              const Icon = CH_ICON[e.channel];
              return (
                <div key={e.id} className="flex items-start gap-3 px-4 py-3">
                  <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-accent/15 text-accent"><Icon size={13} /></span>
                  <div className="min-w-0 flex-1">
                    <div className="text-sm leading-snug">{e.text}</div>
                    <div className="mt-0.5 text-[11px] text-white/40">{e.channel} - {e.auto ? "automatic" : "manual"} - {timeAgo(e.at)}</div>
                  </div>
                </div>
              );
            })}
          </Glass>
        </section>
      </div>
    </div>
  );
}
''')

f("src/App.tsx", r'''
import { Ambient, MobileNav, Sidebar, Toast, TopBar } from "./components/Shell";
import { StoreProvider, useStore } from "./state/Store";
import { FollowUps } from "./views/FollowUps";
import { Invoices } from "./views/Invoices";
import { Jobs } from "./views/Jobs";
import { Leads } from "./views/Leads";
import { Quotes } from "./views/Quotes";

function Shell() {
  const { view } = useStore();
  return (
    <div className="relative min-h-screen">
      <Ambient />
      <div className="relative z-10 flex min-h-screen">
        <Sidebar />
        <main className="min-w-0 flex-1 px-4 pb-32 pt-3 md:px-6 lg:px-10">
          <div className="mx-auto max-w-6xl">
            <TopBar />
            {view === "leads" && <Leads />}
            {view === "quotes" && <Quotes />}
            {view === "jobs" && <Jobs />}
            {view === "invoices" && <Invoices />}
            {view === "followups" && <FollowUps />}
          </div>
        </main>
      </div>
      <MobileNav />
      <Toast />
    </div>
  );
}

export default function App() {
  return (
    <StoreProvider>
      <Shell />
    </StoreProvider>
  );
}
''')

f("src/main.tsx", r'''
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { applyAccent, sanitizeBrand } from "./lib/brand";
import { readStored } from "./lib/storage";
import type { Brand } from "./types";
import "./index.css";

// Apply the saved accent before first paint so there is no colour flash.
applyAccent(sanitizeBrand(readStored<Partial<Brand>>("brand")).accent);

ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
''')

f("src/vite-env.d.ts", r'''
/// <reference types="vite/client" />
''')

# ---------------------------------------------------------------- write out
def main():
    ap = argparse.ArgumentParser(description="Generate the TradeOS demo app under tradeos/")
    ap.add_argument("--force", action="store_true", help="overwrite an existing tradeos/ folder (wipes hand edits!)")
    args = ap.parse_args()
    if ROOT.exists() and any(ROOT.iterdir()):
        if not args.force:
            print("tradeos/ already exists. Edit the files directly, or pass --force to regenerate (destroys edits).")
            sys.exit(1)
        for child in ROOT.iterdir():
            if child.name in ("node_modules", "package-lock.json"):
                continue
            shutil.rmtree(child) if child.is_dir() else child.unlink()
    for rel, content in FILES.items():
        p = ROOT / rel
        p.parent.mkdir(parents=True, exist_ok=True)
        p.write_text(content, encoding="utf-8")
    print("Wrote " + str(len(FILES)) + " files to " + str(ROOT))
    for rel in sorted(FILES):
        print("  tradeos/" + rel)
    print("Next: cd tradeos && npm install && npm run dev   (http://localhost:5174)")


if __name__ == "__main__":
    main()
