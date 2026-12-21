import { useMemo, useState } from "react";
import {
  Bot, Brain, CheckCheck, Clock, FolderKanban, Pause, Play, Plus, PoundSterling, Puzzle, RotateCcw, Search, Sparkle, Sparkles, Target, Timer, Truck, Zap,
} from "lucide-react";
import { gbp, jobStats } from "../lib/jobs";
import { UsageCard } from "../components/UsageCard";
import { CONFIG, TEMPLATE_MODE } from "../config/templateConfig";
import { useLocalStorage } from "../lib/storage";
import { Glass, SectionTitle, Toggle, cx } from "../components/ui";
import { PRIORITY_STYLE, PRIORITY_WEIGHT, STAGE_STYLE, STAGE_WEIGHT } from "../lib/styles";
import { formatClock, formatDateLong, formatElapsed, formatShort, greeting, londonISODate, payWeek, shiftYmd, useNow, weekendDates } from "../lib/time";
import { activeAgentCount, useHub } from "../state/HubContext";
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
                <stop offset="0" style={{ stopColor: "var(--accent)" }} />
                <stop offset="1" style={{ stopColor: "var(--accent)", stopOpacity: 0.35 }} />
              </linearGradient>
            </defs>
            <circle cx="64" cy="64" r={R} fill="none" stroke="rgba(255,255,255,0.09)" strokeWidth="8" />
            <circle
              cx="64" cy="64" r={R} fill="none" stroke="url(#ringGrad)" strokeWidth="8" strokeLinecap="round"
              strokeDasharray={C} strokeDashoffset={C * (1 - progress)}
              style={{ transition: "stroke-dashoffset 0.9s linear", filter: "drop-shadow(0 0 6px var(--accent-glow))" }}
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

interface OnlineEntry {
  amount: number;
  at: string;
}

/**
 * Merged earnings pair (Grok's "This week / Online money" + Claude's Calendar model):
 * pay week runs Sun-Sat, uses the editable day rate and per-day overrides from the Calendar,
 * and "Last week" is worked out from the calendar instead of typed in.
 */
function EarningsPair() {
  const { earnings, toggleEarning, incomeFor, dayRate, setView, notify } = useHub();
  const now = useNow(60_000);
  const today = londonISODate(now);
  const week = payWeek(today);
  const lastWeekDays = payWeek(shiftYmd(week[0], -1));
  const thisWeek = week.reduce((sum, d) => sum + incomeFor(d), 0);
  const lastWeek = lastWeekDays.reduce((sum, d) => sum + incomeFor(d), 0);
  const wk = weekendDates(now);
  const toggleDays = [wk.sat, wk.sun];

  const [entries, setEntries] = useLocalStorage<OnlineEntry[]>("online.entries", []);
  const [logDraft, setLogDraft] = useState("");
  const online = entries.reduce((sum, e) => sum + e.amount, 0);

  const logOnline = () => {
    const n = parseFloat(logDraft);
    if (!Number.isFinite(n) || n <= 0) return;
    setEntries((l) => [...l, { amount: n, at: new Date().toISOString() }]);
    setLogDraft("");
    notify("Logged " + gbp(n) + " online money");
  };

  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
      <Glass hover className="p-5">
        <div className="flex items-center justify-between">
          <div className="kpi-label flex items-center gap-1.5"><PoundSterling size={13} /> This pay week</div>
          <button className="text-[11px] text-white/45 transition hover:text-white/80" onClick={() => setView("calendar")}>
            Calendar
          </button>
        </div>
        <div className="mt-2 text-4xl font-semibold tabular-nums">{gbp(thisWeek)}</div>
        <div className="mt-1 text-[11px] text-white/40">
          {dayLabel(week[0])} – {dayLabel(week[6])} · £{dayRate}/day
        </div>
        <div className="mt-3 space-y-1.5">
          {toggleDays.map((d) => (
            <div key={d} className="flex items-center justify-between text-xs text-white/60">
              <span className="whitespace-nowrap">{dayLabel(d)}</span>
              <Toggle small on={!!earnings[d]} onChange={() => toggleEarning(d)} label={"Mark " + dayLabel(d) + " as worked"} />
            </div>
          ))}
        </div>
        <div className="mt-3 text-[11px] text-white/40">Last pay week: {gbp(lastWeek)}</div>
      </Glass>

      <div
        className="glass glass-hover relative p-5"
        style={{ borderColor: "var(--accent-border)", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.14), 0 0 34px -8px var(--accent-glow), 0 24px 60px -18px rgba(0,0,0,0.8)" }}
      >
        <div className="kpi-label flex items-center gap-1.5 !text-accent"><Sparkle size={13} /> Online money</div>
        <div className="mt-2 text-4xl font-semibold tabular-nums text-accent" style={{ textShadow: "0 0 22px var(--accent-glow)" }} data-testid="online-total">
          {gbp(online)}
        </div>
        <div className="mt-3 flex gap-1.5">
          <input
            aria-label="Log online money in pounds"
            className="input !w-full !rounded-full !px-3 !py-1.5 text-xs"
            inputMode="decimal"
            placeholder="£ amount"
            value={logDraft}
            onChange={(e) => setLogDraft(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && logOnline()}
          />
          <button className="btn btn-primary shrink-0" onClick={logOnline} disabled={!(parseFloat(logDraft) > 0)}>
            <Plus size={12} /> Log £
          </button>
        </div>
        <div className="mt-3 flex items-center justify-between text-[11px] text-white/40">
          <span>{TEMPLATE_MODE ? "Side income" : "Websites, TradeOS, templates"}</span>
          {entries.length > 0 && (
            <button className="transition hover:text-white/70" onClick={() => setEntries((l) => l.slice(0, -1))}>
              Undo last ({entries.length})
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function Kpis() {
  const { tasks, totalFocusSec, timer, jobs, setView } = useHub();
  const now = useNow(1000);
  const done = tasks.filter((t) => t.stage === "Done").length;
  const pct = tasks.length ? Math.round((done / tasks.length) * 100) : 0;
  const focusSec = totalFocusSec(now.getTime());
  const focusedTasks = tasks.filter((t) => t.elapsedSec > 0 || t.id === timer.activeId).length;
  const agents = activeAgentCount();
  const js = jobStats(jobs, londonISODate(now));

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Glass hover className="col-span-2 p-4 lg:col-span-1" onClick={() => setView("jobs")}>
          <div className="kpi-label flex items-center gap-1.5"><Truck size={13} /> Jobs this pay week</div>
          <div className="mt-2 text-3xl font-semibold tabular-nums">{gbp(js.bookedValue)}</div>
          <div className={cx("mt-3 text-xs", js.followUpsDue > 0 ? "text-amber-200" : "text-white/50")}>
            {js.enquiries} enquir{js.enquiries === 1 ? "y" : "ies"} · {js.bookedCount} booked{js.followUpsDue > 0 ? " · " + js.followUpsDue + " to chase" : ""}
          </div>
        </Glass>
        <Glass hover className="p-4">
          <div className="kpi-label flex items-center gap-1.5"><CheckCheck size={13} /> Tasks Done</div>
          <div className="mt-2 text-3xl font-semibold tabular-nums">{done} <span className="text-lg font-normal text-white/50">of {tasks.length}</span></div>
          <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/10">
            <div className="h-full rounded-full bg-accent shadow-[0_0_10px_var(--accent-glow)] transition-all duration-500" style={{ width: pct + "%" }} />
          </div>
        </Glass>
        <Glass hover className="p-4">
          <div className="kpi-label flex items-center gap-1.5"><Clock size={13} /> Active Focus Time</div>
          <div className="mt-2 text-3xl font-semibold tabular-nums">{formatShort(focusSec)}</div>
          <div className="mt-3 text-xs text-white/50">{focusedTasks} task{focusedTasks === 1 ? "" : "s"} tracked{timer.running ? " - clock running" : ""}</div>
        </Glass>
        <Glass hover className="col-span-2 p-4 lg:col-span-1">
          <div className="kpi-label flex items-center gap-1.5"><Bot size={13} /> Active Agents</div>
          <div className="mt-2 text-3xl font-semibold tabular-nums">{agents.active} <span className="text-lg font-normal text-white/50">of {agents.total}</span></div>
          <div className="mt-3 truncate text-xs text-white/50">{agents.names.join(" - ")}</div>
        </Glass>
      </div>
      <EarningsPair />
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
      <Glass className="divide-y divide-white/[0.06] overflow-hidden">
        {queue.length === 0 && <div className="p-6 text-center text-sm text-white/55">All clear. Add a task with the command bar below.</div>}
        {queue.map((t) => (
          <div
            key={t.id}
            className={cx(
              "flex flex-col gap-3 px-4 py-3.5 transition hover:bg-white/[0.035] sm:flex-row sm:items-center",
              t.id === timer.activeId && "bg-accent/[0.08]",
            )}
          >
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
          </div>
        ))}
      </Glass>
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
          <Sparkles size={14} className="text-accent" />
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
          <h1 className="bg-gradient-to-r from-white to-white/60 bg-clip-text text-3xl font-semibold tracking-tight text-transparent md:text-4xl">
            {greeting(now)}, {CONFIG.ownerName}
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

      {!TEMPLATE_MODE && <UsageCard />}

      <div className="grid gap-6 lg:grid-cols-5">
        <FocusTimer />
        <UpNext />
      </div>
    </div>
  );
}
