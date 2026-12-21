import { useState } from "react";
import { GitBranch, Network, Radio } from "lucide-react";
import { Glass, PageHeader, cx } from "../components/ui";
import { AGENTS } from "../state/HubContext";
import { AGENT_STATUS_STYLE } from "../lib/styles";

export function AgentMap() {
  const [selectedId, setSelectedId] = useState("hub");
  const hub = AGENTS.find((a) => a.id === "hub") ?? AGENTS[0];
  const selected = AGENTS.find((a) => a.id === selectedId) ?? hub;
  const spokes = AGENTS.filter((a) => a.id !== "hub");

  return (
    <div className="space-y-5">
      <PageHeader title="Agent Map" subtitle="How HUB-by-gc, Grok Bot, Claude and the helper bots connect. Click any node to inspect it." />

      <div className="grid gap-5 lg:grid-cols-3">
        <Glass className="relative h-[460px] overflow-hidden lg:col-span-2 lg:h-[540px]">
          <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            {spokes.map((a) => (
              <g key={a.id}>
                <line x1={hub.x} y1={hub.y} x2={a.x} y2={a.y} style={{ stroke: "var(--accent)" }} strokeOpacity="0.18" strokeWidth="1.6" vectorEffect="non-scaling-stroke" />
                <line
                  x1={hub.x} y1={hub.y} x2={a.x} y2={a.y}
                  strokeWidth="2" strokeLinecap="round" strokeDasharray="6 18"
                  vectorEffect="non-scaling-stroke" className="animate-dash"
                  style={{ stroke: "var(--accent)", filter: "drop-shadow(0 0 4px var(--accent))" }}
                  opacity={a.status === "Planned" ? 0.35 : 0.95}
                />
              </g>
            ))}
            <line x1="17" y1="22" x2="83" y2="22" stroke="#ffffff" strokeOpacity="0.14" strokeWidth="1.2" strokeDasharray="3 6" vectorEffect="non-scaling-stroke" />
          </svg>

          {AGENTS.map((a) => {
            const isHub = a.id === "hub";
            const active = a.id === selected.id;
            return (
              <button
                key={a.id}
                onClick={() => setSelectedId(a.id)}
                style={{ left: a.x + "%", top: a.y + "%" }}
                className={cx(
                  "absolute -translate-x-1/2 -translate-y-1/2 rounded-3xl border bg-ink-900/85 text-center backdrop-blur-xl transition duration-300 hover:scale-105",
                  isHub ? "w-36 px-3 py-4 sm:w-44" : "w-28 px-2 py-3 sm:w-36",
                  active
                    ? "scale-105 border-accent/70 bg-ink-800 shadow-[0_0_30px_var(--accent-glow)]"
                    : isHub
                      ? "border-accent/40 shadow-[0_0_24px_var(--accent-soft)]"
                      : "border-white/[0.14]",
                )}
                aria-label={"Inspect " + a.name}
              >
                <div className={cx("font-semibold leading-tight", isHub ? "text-base" : "text-sm")}>{a.name}</div>
                <div className="mt-1 text-[10px] uppercase tracking-wider text-white/50">{isHub ? "main + memory/" : a.status}</div>
              </button>
            );
          })}
        </Glass>

        <Glass strong className="animate-rise p-5" key={selected.id}>
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-lg font-semibold"><Network size={18} /> {selected.name}</div>
            <span className={cx("pill !py-0.5 text-[11px]", AGENT_STATUS_STYLE[selected.status])}>
              <Radio size={11} /> {selected.status}
            </span>
          </div>
          <div className="mt-4 text-[11px] font-semibold uppercase tracking-wider text-white/40">Role</div>
          <p className="text-sm leading-relaxed text-white/80">{selected.role}</p>
          <div className="mt-4 text-[11px] font-semibold uppercase tracking-wider text-white/40">Branch / schedule</div>
          <p className="flex items-center gap-1.5 text-sm text-cyan-100"><GitBranch size={13} /> {selected.branch}</p>
          <div className="mt-4 text-[11px] font-semibold uppercase tracking-wider text-white/40">Details</div>
          <p className="text-sm leading-relaxed text-white/65">{selected.detail}</p>
          <div className="mt-4 text-[11px] font-semibold uppercase tracking-wider text-white/40">Touches</div>
          <div className="mt-1.5 flex flex-wrap gap-1.5">
            {selected.touches.map((t) => <span key={t} className="pill !py-0.5 font-mono text-[10px]">{t}</span>)}
          </div>
        </Glass>
      </div>
    </div>
  );
}
