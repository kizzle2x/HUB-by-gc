import { Bot, Sparkles } from "lucide-react";
import { ACCENTS, useAccent } from "../lib/accent";
import { formatClock, useNow } from "../lib/time";
import { activeAgentCount, useHub } from "../state/HubContext";
import { cx } from "./ui";

function mmss(sec: number): string {
  const s = Math.max(0, Math.floor(sec));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const ss = s % 60;
  const pad = (n: number) => String(n).padStart(2, "0");
  return h > 0 ? h + ":" + pad(m) + ":" + pad(ss) : pad(m) + ":" + pad(ss);
}

/** Dynamic Island-style status pill: live focus timer, or active agents + London clock. */
function DynamicIsland() {
  const { tasks, timer, elapsedFor, setView } = useHub();
  const now = useNow(1000);
  const active = tasks.find((t) => t.id === timer.activeId) ?? null;
  const agents = activeAgentCount();

  return (
    <button
      onClick={() => setView("command")}
      aria-label="Status: open Command Center"
      className="pointer-events-auto flex h-10 min-w-0 max-w-full items-center justify-self-center gap-3 rounded-full bg-black px-4 text-xs font-medium text-white shadow-[0_0_0_1px_rgba(255,255,255,0.1),inset_0_1px_0_rgba(255,255,255,0.12),0_12px_32px_rgba(0,0,0,0.75)] transition-all duration-300 hover:scale-[1.03]"
    >
      {active ? (
        <>
          <span className={cx("h-2 w-2 shrink-0 rounded-full", timer.running ? "animate-pulse bg-accent shadow-[0_0_10px_var(--accent)]" : "bg-amber-300")} />
          <span className="min-w-0 max-w-[240px] truncate text-white/85">{active.title}</span>
          <span className="font-mono tabular-nums text-accent">{mmss(elapsedFor(active, now.getTime()))}</span>
        </>
      ) : (
        <>
          <Bot size={14} className="shrink-0 text-accent" />
          <span className="whitespace-nowrap text-white/85">{agents.active} agents active</span>
          <span className="hidden h-3 w-px bg-white/15 sm:block" />
          <span className="hidden font-mono tabular-nums text-white/55 sm:block">{formatClock(now).slice(0, 5)}</span>
        </>
      )}
    </button>
  );
}

function AccentSwitcher() {
  const [accent, setAccent] = useAccent();
  return (
    <div
      role="radiogroup"
      aria-label="Accent colour"
      className="pointer-events-auto inline-flex items-center gap-1 justify-self-end rounded-full border border-white/[0.08] bg-black/55 p-1 backdrop-blur-xl"
    >
      {ACCENTS.map((a) => (
        <button
          key={a.id}
          role="radio"
          aria-checked={accent === a.id}
          aria-label={"Accent: " + a.label}
          title={a.label}
          onClick={() => setAccent(a.id)}
          className={cx(
            "flex h-7 w-7 items-center justify-center rounded-full transition",
            accent === a.id ? "bg-white/[0.14] shadow-[inset_0_1px_0_rgba(255,255,255,0.18)]" : "hover:bg-white/[0.08]",
          )}
        >
          <span
            className={cx("h-3.5 w-3.5 rounded-full transition", accent === a.id && "scale-110")}
            style={{ background: a.color, boxShadow: accent === a.id ? "0 0 12px " + a.color : "none" }}
          />
        </button>
      ))}
    </div>
  );
}

export function TopBar() {
  return (
    <div className="pointer-events-none sticky top-3 z-30 mb-6 grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 md:grid-cols-[1fr_auto_1fr]">
      <div className="pointer-events-auto flex items-center gap-2 md:invisible">
        <div className="flex h-9 w-9 items-center justify-center rounded-[12px] bg-accent text-[#05060a] shadow-glow">
          <Sparkles size={16} />
        </div>
      </div>
      <DynamicIsland />
      <AccentSwitcher />
    </div>
  );
}
