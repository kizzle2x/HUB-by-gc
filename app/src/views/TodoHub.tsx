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
