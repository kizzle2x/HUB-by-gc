import type { Agent, MemoryEntry, Plugin, Project, Task } from "../types";

/* Generic demo data for the buyer-ready template (npm run build:template).
 * vite.config.ts swaps this file in for seedData.ts in template mode, so it must export the
 * same names. Nothing here may mention Kiz, his businesses, income or repo. */

const D = "2027-01-04";

const t = (n: number, title: string, workspace: Task["workspace"], priority: Task["priority"], stage: Task["stage"], notes: string): Task => ({
  id: "demo-" + n, title, workspace, priority, stage, notes, createdAt: D,
  completedAt: stage === "Done" ? D : undefined, elapsedSec: 0,
});

export const SEED_TASKS: Task[] = [
  t(1, "Reply to this week's quote requests", "Work", "High", "Ready", "Aim to reply the same day: fast replies win the job."),
  t(2, "Chase two quotes sent last week", "Work", "High", "Ready", "A friendly nudge after 3 days, then once more after a week."),
  t(3, "Post one finished job on Instagram", "Work", "Medium", "Backlog", "Before and after photos plus the area. Ask the customer first."),
  t(4, "Ask last month's happy customers for a Google review", "Work", "Medium", "Backlog", "Send your review link with a short thank-you."),
  t(5, "Set prices for the new season", "Projects", "Medium", "Research", "Compare three local competitors before changing anything."),
  t(6, "Set up the business WhatsApp", "Projects", "High", "Done", "Greeting message, away message and quick replies."),
];

export const SEED_PROJECTS: Project[] = [
  { id: "demo-site", name: "Business website", description: "One fast page with prices, areas and a quote form.", status: "Active", stack: ["Website"] },
  { id: "demo-social", name: "Instagram growth", description: "Three posts a week from real jobs.", status: "Trying", stack: ["Instagram"] },
];

export const SEED_MEMORY: MemoryEntry[] = [
  { id: "demo-f1", kind: "fact", date: D, title: "Goal for this quarter", body: "Book 10 jobs a week by the end of March.", source: "Notes", pinned: true },
  { id: "demo-d1", kind: "decision", date: D, title: "Quotes go out within 24 hours", body: "Slow quotes lose jobs to whoever answers first.", source: "Notes" },
];

export const PLUGINS: Plugin[] = [];

export const AGENTS: Agent[] = [
  { id: "hub", name: "HQ", role: "Your dashboard", status: "Online", branch: "-", x: 50, y: 50, tone: "violet", detail: "Everything in one place.", touches: [] },
];
