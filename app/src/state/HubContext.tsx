import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import type { ReactNode } from "react";
// "@seed" is data/seedData.ts (Kiz's real data), or data/templateSeed.ts in template builds (vite.config.ts).
import { AGENTS, PLUGINS, SEED_MEMORY, SEED_PROJECTS, SEED_TASKS } from "@seed";
import { CONFIG } from "../config/templateConfig";

export { AGENTS };
import { STORAGE_PREFIX, clearHubStorage, useLocalStorage } from "../lib/storage";
import { londonISODate } from "../lib/time";
import type { Job, JobStage, MemoryEntry, Plugin, PluginStatus, Project, Stage, Task, TimerState, ViewId, Workspace } from "../types";

export const DAY_RATE_GBP = CONFIG.dayRate;
export const JOB_FLOW: JobStage[] = ["Enquiry", "Quoted", "Booked", "Done", "Reviewed"];
export type NewJob = Pick<Job, "customer"> & Partial<Omit<Job, "id" | "customer" | "createdAt" | "stageAt">>;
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

  /** Days marked as worked (YYYY-MM-DD, Europe/London). Shared by the weekend card and the Calendar. */
  earnings: Record<string, boolean>;
  toggleEarning: (ymd: string) => void;
  setWorked: (ymd: string, worked: boolean) => void;
  /** Default pay for a worked day (GBP). */
  dayRate: number;
  setDayRate: (gbp: number) => void;
  /** Per-day pay overrides (overtime, half days). Missing = dayRate. */
  earningAmounts: Record<string, number>;
  setEarningAmount: (ymd: string, gbp: number | null) => void;
  /** Income for a day: 0 if not worked, else its override or the day rate. */
  incomeFor: (ymd: string) => number;

  jobs: Job[];
  addJob: (j: NewJob) => Job;
  updateJob: (id: string, patch: Partial<Job>) => void;
  setJobStage: (id: string, stage: JobStage) => void;
  deleteJob: (id: string) => void;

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
  const [dayRate, setDayRateRaw] = useLocalStorage<number>("dayRate", DAY_RATE_GBP);
  const [earningAmounts, setEarningAmounts] = useLocalStorage<Record<string, number>>("earningAmounts", {});
  const [jobs, setJobs] = useLocalStorage<Job[]>("jobs", []);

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

  const setWorked = useCallback(
    (ymd: string, worked: boolean) =>
      setEarnings((prev) => {
        const next = { ...prev };
        if (worked) next[ymd] = true;
        else delete next[ymd];
        return next;
      }),
    [setEarnings],
  );

  const setDayRate = useCallback(
    (gbp: number) => setDayRateRaw(Number.isFinite(gbp) && gbp >= 0 ? Math.round(gbp * 100) / 100 : DAY_RATE_GBP),
    [setDayRateRaw],
  );

  const setEarningAmount = useCallback(
    (ymd: string, gbp: number | null) =>
      setEarningAmounts((prev) => {
        const next = { ...prev };
        if (gbp === null || !Number.isFinite(gbp) || gbp < 0) delete next[ymd];
        else next[ymd] = Math.round(gbp * 100) / 100;
        return next;
      }),
    [setEarningAmounts],
  );

  const incomeFor = useCallback(
    (ymd: string) => (earnings[ymd] ? earningAmounts[ymd] ?? dayRate : 0),
    [earnings, earningAmounts, dayRate],
  );

  /* ---------- jobs ---------- */
  const addJob = useCallback(
    (j: NewJob): Job => {
      const today = londonISODate(new Date());
      const job: Job = {
        id: uid("job"),
        customer: j.customer.trim() || "Customer",
        service: j.service ?? "Other",
        source: j.source ?? "Other",
        stage: j.stage ?? "Enquiry",
        value: j.value ?? null,
        date: j.date ?? null,
        followUp: j.followUp ?? null,
        notes: j.notes ?? "",
        createdAt: new Date().toISOString(),
        stageAt: today,
      };
      setJobs((prev) => [job, ...prev]);
      return job;
    },
    [setJobs],
  );

  const updateJob = useCallback(
    (id: string, patch: Partial<Job>) => setJobs((prev) => prev.map((j) => (j.id === id ? { ...j, ...patch } : j))),
    [setJobs],
  );

  const setJobStage = useCallback(
    (id: string, stage: JobStage) =>
      setJobs((prev) =>
        prev.map((j) =>
          j.id === id
            ? {
                ...j,
                stage,
                stageAt: londonISODate(new Date()),
                // a chase date only matters while a job is still open
                followUp: stage === "Enquiry" || stage === "Quoted" ? j.followUp : null,
              }
            : j,
        ),
      ),
    [setJobs],
  );

  const deleteJob = useCallback((id: string) => setJobs((prev) => prev.filter((j) => j.id !== id)), [setJobs]);

  /* ---------- export / reset ---------- */
  const exportJSON = useCallback(() => {
    // Every hubbygc.v1.* key, so nothing a view stores on its own (online money, goal ticks,
    // approvals, usage log, accent) is lost if Kiz exports and then resets.
    const storage: Record<string, unknown> = {};
    for (let i = 0; i < window.localStorage.length; i++) {
      const k = window.localStorage.key(i);
      if (!k || !k.startsWith(STORAGE_PREFIX)) continue;
      const raw = window.localStorage.getItem(k);
      try {
        storage[k.slice(STORAGE_PREFIX.length)] = raw === null ? null : JSON.parse(raw);
      } catch {
        storage[k.slice(STORAGE_PREFIX.length)] = raw;
      }
    }
    const data = {
      app: CONFIG.appName,
      exportedAt: new Date().toISOString(),
      storagePrefix: STORAGE_PREFIX,
      tasks,
      projects,
      memories: memories.filter((m) => m.custom),
      pluginStatus,
      earnings,
      earningAmounts,
      dayRate,
      jobs,
      timer,
      storage,
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "hub-by-gc-export-" + londonISODate(new Date()) + ".json";
    a.click();
    URL.revokeObjectURL(url);
    notify("Exported JSON");
  }, [tasks, projects, memories, pluginStatus, earnings, earningAmounts, dayRate, jobs, timer, notify]);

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
      earnings, toggleEarning, setWorked, dayRate, setDayRate, earningAmounts, setEarningAmount, incomeFor,
      jobs, addJob, updateJob, setJobStage, deleteJob,
      toast, notify, exportJSON, resetAll,
    }),
    [
      view, workspaceFilter, stageFilter, tasks, addTask, updateTask, deleteTask, setStage, cycleStage, resetTasks,
      timer, focusTask, toggleTimer, pauseTimer, resetTimer, elapsedFor, totalFocusSec,
      projects, addProject, deleteProject, memories, addMemory, deleteMemory,
      pluginStatus, setPluginStatus, earnings, toggleEarning, setWorked, dayRate, setDayRate, earningAmounts, setEarningAmount,
      incomeFor, jobs, addJob, updateJob, setJobStage, deleteJob, toast, notify, exportJSON, resetAll,
    ],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function activeAgentCount(): { active: number; total: number; names: string[] } {
  const workers = AGENTS.filter((a) => a.id !== "hub");
  const live = workers.filter((a) => a.status === "Active" || a.status === "Scheduled");
  return { active: live.length, total: workers.length, names: live.map((a) => a.name) };
}
