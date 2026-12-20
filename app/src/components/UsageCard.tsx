import { useState } from "react";
import type { FormEvent } from "react";
import { Bot, Clock, Gauge, RotateCcw, Sparkles } from "lucide-react";
import { USAGE, formatReset, formatSnapshot, pct, snapshotMs } from "../data/usage";
import { useLocalStorage } from "../lib/storage";
import { useHub } from "../state/HubContext";
import { Glass, SectionTitle, cx } from "./ui";

interface ClaudeLog {
  sessionUsedPct: number | null;
  weeklyUsedPct: number | null;
  resetsAt: string;
  updatedAt: string;
  /** When it was logged (epoch ms), so a newer memory/usage.json sync wins. */
  loggedAtMs?: number;
}

interface ClaudeView extends ClaudeLog {
  sessionResetsAt: string;
  fromLog: boolean;
}

function londonStamp(): string {
  const d = new Date();
  const date = new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/London", day: "numeric", month: "short" }).format(d);
  const time = new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/London", hour: "2-digit", minute: "2-digit", hour12: false, timeZoneName: "short" }).format(d);
  return date.split(" ").reverse().join(" ") + ", " + time.replace(",", "");
}

function Bar({ value, label }: { value: number; label?: string }) {
  const w = Math.min(100, Math.max(0, value));
  return (
    <div>
      {label && (
        <div className="mb-1.5 flex items-baseline justify-between text-xs text-white/60">
          <span>{label}</span>
          <span className="font-semibold tabular-nums text-white">{pct(value)}</span>
        </div>
      )}
      <div className="h-2.5 overflow-hidden rounded-full bg-white/[0.08] shadow-[inset_0_1px_2px_rgba(0,0,0,0.6)]">
        <div
          className="h-full rounded-full bg-accent shadow-[0_0_14px_var(--accent-glow),0_0_4px_var(--accent)] transition-all duration-700"
          style={{ width: w + "%" }}
        />
      </div>
    </div>
  );
}

function Panel({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cx("rounded-[20px] border border-white/[0.07] bg-black/30 p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]", className)}>{children}</div>;
}

function GrokPanel() {
  const g = USAGE.grok;
  return (
    <Panel>
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-sm font-semibold"><Sparkles size={15} className="text-accent" /> Grok Bot</div>
        <span className="pill !py-0.5 text-[10px]">{g.plan}</span>
      </div>
      <div className="mt-3 flex items-end justify-between">
        <div className="text-4xl font-semibold tabular-nums tracking-tight">{pct(g.weeklyUsedPct)}</div>
        <div className="pb-1 text-[11px] uppercase tracking-wider text-white/40">weekly limit used</div>
      </div>
      <div className="mt-2"><Bar value={g.weeklyUsedPct} /></div>
      <div className="mt-2 text-xs text-white/55">Grok Bot: {pct(g.grokBotShareOfLimitPct)} of limit - Shared {g.plan} plan</div>
      <div className="mt-3 flex flex-wrap gap-1.5">
        <span className="pill pill-active !py-0.5 text-[10px]"><Clock size={11} /> Resets {formatReset(g.resetsAt)}</span>
        <span className="pill !py-0.5 text-[10px]">On-demand credits {g.onDemandCredits}</span>
      </div>
      <div className="mt-3 flex flex-wrap gap-1.5">
        {g.botBreakdown.map((b) => (
          <span key={b.name} className={cx("pill !py-0.5 text-[10px]", b.sharePct < 5 && "text-white/45")}>
            {b.name} <b className="tabular-nums text-white/90">{pct(b.sharePct)}</b>
          </span>
        ))}
      </div>
      <div className="mt-3 text-[11px] text-white/40">Snapshot {formatSnapshot(g.updatedAt)}</div>
    </Panel>
  );
}

function ClaudePanel() {
  const { notify } = useHub();
  const [log, setLog] = useLocalStorage<ClaudeLog | null>("claudeUsage", null);
  const [open, setOpen] = useState(false);
  const [session, setSession] = useState("");
  const [weekly, setWeekly] = useState("");
  const [reset, setReset] = useState("");
  const [err, setErr] = useState("");

  const c = USAGE.claude;
  const fromFile = c.sessionUsedPct !== null || c.weeklyUsedPct !== null;
  const fileView: ClaudeView | null = fromFile
    ? {
        sessionUsedPct: c.sessionUsedPct,
        weeklyUsedPct: c.weeklyUsedPct,
        resetsAt: c.resetsAt ? formatReset(c.resetsAt) : "",
        sessionResetsAt: c.sessionResetsAt ? formatReset(c.sessionResetsAt) : "",
        updatedAt: c.updatedAt ?? "",
        fromLog: false,
      }
    : null;
  // A manual log only wins if it is newer than the last sync written to memory/usage.json.
  const logWins = log !== null && (!fileView || (log.loggedAtMs ?? 0) > snapshotMs(c.updatedAt));
  const data: ClaudeView | null = logWins && log ? { ...log, sessionResetsAt: "", fromLog: true } : fileView;
  const synced = data !== null;

  const parse = (v: string): number | null | "bad" => {
    const t = v.trim();
    if (!t) return null;
    const n = Number(t.replace("%", ""));
    return Number.isFinite(n) && n >= 0 && n <= 100 ? n : "bad";
  };

  const startEdit = () => {
    setSession(data?.sessionUsedPct != null ? String(data.sessionUsedPct) : "");
    setWeekly(data?.weeklyUsedPct != null ? String(data.weeklyUsedPct) : "");
    setReset(data?.resetsAt ?? "");
    setErr("");
    setOpen(true);
  };

  const save = (e: FormEvent) => {
    e.preventDefault();
    const s = parse(session);
    const w = parse(weekly);
    if (s === "bad" || w === "bad") return setErr("Percentages must be numbers from 0 to 100.");
    if (s === null && w === null) return setErr("Enter at least one percentage.");
    setLog({ sessionUsedPct: s, weeklyUsedPct: w, resetsAt: reset.trim(), updatedAt: londonStamp(), loggedAtMs: Date.now() });
    setOpen(false);
    notify("Claude usage logged");
  };

  const clear = () => {
    setLog(null);
    setOpen(false);
    notify("Claude usage cleared");
  };

  return (
    <Panel>
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-sm font-semibold"><Bot size={15} className="text-accent" /> Claude</div>
        <span className="pill !py-0.5 text-[10px]">{c.plan}</span>
      </div>

      {!synced && (
        <div className="mt-3">
          <div className="text-2xl font-semibold tracking-tight text-white/85">{c.status}</div>
          <p className="mt-1 text-xs leading-relaxed text-white/50">{c.syncHint}</p>
          <div className="mt-3 h-2.5 rounded-full border border-dashed border-white/[0.12]" />
        </div>
      )}

      {synced && data && (
        <div className="mt-3 space-y-3">
          {data.sessionUsedPct !== null && <Bar value={data.sessionUsedPct} label="5h session" />}
          {data.weeklyUsedPct !== null && <Bar value={data.weeklyUsedPct} label="Weekly" />}
          <div className="flex flex-wrap gap-1.5">
            {data.sessionResetsAt && <span className="pill !py-0.5 text-[10px]"><Clock size={11} /> 5h resets {data.sessionResetsAt}</span>}
            {data.resetsAt && <span className="pill pill-active !py-0.5 text-[10px]"><Clock size={11} /> {data.sessionResetsAt ? "Weekly resets" : "Resets"} {data.resetsAt}</span>}
            <span className="pill !py-0.5 text-[10px]">{data.fromLog ? "Logged here (this browser)" : "Synced by Claude"}</span>
          </div>
          {data.updatedAt && <div className="text-[11px] text-white/40">{data.fromLog ? "Logged" : "Synced"} {formatSnapshot(data.updatedAt)}</div>}
        </div>
      )}

      <div className="mt-3 flex flex-wrap gap-2">
        <button className="btn btn-primary" onClick={open ? () => setOpen(false) : startEdit}>
          <Gauge size={12} /> {open ? "Close" : synced ? "Update Claude %" : "Log Claude %"}
        </button>
        {log && (
          <button className="btn btn-danger" onClick={clear}>
            <RotateCcw size={12} /> Reset
          </button>
        )}
      </div>

      {open && (
        <form onSubmit={save} className="mt-3 animate-rise space-y-2.5 rounded-2xl border border-white/[0.08] bg-black/40 p-3">
          <div className="grid grid-cols-2 gap-2.5">
            <div>
              <label className="label" htmlFor="cu-session">5h session %</label>
              <input id="cu-session" className="input" inputMode="decimal" placeholder="e.g. 42" value={session} onChange={(e) => setSession(e.target.value)} />
            </div>
            <div>
              <label className="label" htmlFor="cu-weekly">Weekly %</label>
              <input id="cu-weekly" className="input" inputMode="decimal" placeholder="e.g. 18" value={weekly} onChange={(e) => setWeekly(e.target.value)} />
            </div>
          </div>
          <div>
            <label className="label" htmlFor="cu-reset">Resets (as shown in /usage)</label>
            <input id="cu-reset" className="input" placeholder="e.g. Sun 14:00 GMT" value={reset} onChange={(e) => setReset(e.target.value)} />
          </div>
          {err && <div className="text-xs text-rose-300">{err}</div>}
          <button type="submit" className="btn btn-primary w-full !py-2">Save</button>
        </form>
      )}

      <p className="mt-3 text-[11px] leading-relaxed text-white/40">
        Say <b className="text-white/70">"update my Claude usage"</b> to Claude and it writes your real plan limits to{" "}
        <code className="rounded bg-white/10 px-1 font-mono text-white/70">memory/usage.json</code>. Snapshot, not live; never estimated.
      </p>
    </Panel>
  );
}

export function UsageCard() {
  return (
    <Glass className="p-5">
      <SectionTitle
        icon={<Gauge size={15} />}
        title="AI Usage"
        hint="Grok Bot + Claude. Source: memory/usage.json, snapshot, not live."
      />
      <div className="grid gap-4 md:grid-cols-2">
        <GrokPanel />
        <ClaudePanel />
      </div>
    </Glass>
  );
}
