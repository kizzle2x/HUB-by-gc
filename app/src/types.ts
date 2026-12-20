export type ViewId = "command" | "todo" | "projects" | "memory" | "plugins" | "agents" | "approvals" | "goals";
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
