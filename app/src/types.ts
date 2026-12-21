export type ViewId = "command" | "jobs" | "todo" | "calendar" | "approvals" | "goals" | "projects" | "memory" | "plugins" | "agents";

/* ---------- Jobs pipeline (Handy Van Services, later client work) ---------- */
export type JobStage = "Enquiry" | "Quoted" | "Booked" | "Done" | "Reviewed" | "Lost";
export type JobService = "Removal" | "Single item" | "Collection" | "Flat-pack" | "Carpentry" | "Move + build" | "Other";
export type JobSource = "Instagram" | "Google" | "Facebook" | "WhatsApp" | "Website" | "Referral" | "Partner" | "Repeat" | "Other";

export interface Job {
  id: string;
  /** First name only: never store addresses or full contact details here. */
  customer: string;
  service: JobService;
  source: JobSource;
  stage: JobStage;
  /** Quoted / agreed price in GBP. */
  value: number | null;
  /** Job date, YYYY-MM-DD (Europe/London). */
  date: string | null;
  /** When to chase it next, YYYY-MM-DD. */
  followUp: string | null;
  notes: string;
  createdAt: string;
  /** YYYY-MM-DD the job entered its current stage. */
  stageAt: string;
}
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
