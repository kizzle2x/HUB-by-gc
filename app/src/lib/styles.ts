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
