import { Brain, CalendarDays, Flag, FolderKanban, LayoutDashboard, ListChecks, Network, Puzzle, ShieldCheck, Sparkles, Target, Truck } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { WORKSPACES } from "../lib/styles";
import { useApprovals } from "../state/ApprovalsContext";
import { useHub } from "../state/HubContext";
import type { ViewId } from "../types";
import { cx } from "./ui";
import { CONFIG, isEnabled } from "../config/templateConfig";

export interface NavItem {
  id: ViewId;
  label: string;
  icon: LucideIcon;
  aliases: string[];
}

const ALL_NAV: NavItem[] = [
  { id: "command", label: "Command Center", icon: LayoutDashboard, aliases: ["home", "command", "center", "dashboard"] },
  { id: "jobs", label: "Jobs", icon: Truck, aliases: ["jobs", "job", "van", "bookings", "booking", "enquiry", "enquiries", "pipeline", "crm", "quotes"] },
  { id: "todo", label: "To-Do Hub", icon: ListChecks, aliases: ["todo", "to-do", "tasks", "task"] },
  { id: "calendar", label: "Calendar", icon: CalendarDays, aliases: ["calendar", "cal", "work", "income", "pay", "earnings", "money"] },
  { id: "projects", label: "Projects", icon: FolderKanban, aliases: ["project", "launcher", "repos"] },
  { id: "memory", label: "Memory Vault", icon: Brain, aliases: ["memory", "vault", "facts", "decisions"] },
  { id: "plugins", label: "Plugin Radar", icon: Puzzle, aliases: ["plugin", "plugins", "radar", "mcp"] },
  { id: "agents", label: "Agent Map", icon: Network, aliases: ["agent", "agents", "map", "graph"] },
  { id: "approvals", label: "Approvals", icon: ShieldCheck, aliases: ["approval", "approvals", "verify", "verification", "approve"] },
  { id: "goals", label: "2027 Goals", icon: Flag, aliases: ["goal", "goals", "2027", "timeline", "milestone", "tradeos"] },
];

export function Sidebar() {
  const { view, setView, tasks, workspaceFilter, setWorkspaceFilter, setStageFilter } = useHub();
  const { pending } = useApprovals();

  return (
    <aside className="sticky top-4 m-4 hidden h-[calc(100vh-2rem)] w-64 shrink-0 flex-col md:flex">
      <div className="glass flex h-full flex-col !rounded-[28px] p-4">
        <div className="mb-6 flex items-center gap-3 px-1">
          <div className="flex h-10 w-10 items-center justify-center rounded-[14px] bg-accent text-[#05060a] shadow-glow">
            <Sparkles size={18} />
          </div>
          <div>
            <div className="text-[17px] font-semibold leading-tight tracking-[-0.02em]">{CONFIG.appName}</div>
            <div className="text-[12px] text-white/50">{CONFIG.tagline}</div>
          </div>
        </div>

        <nav className="space-y-1">
          {NAV.map((n) => {
            const Icon = n.icon;
            const active = view === n.id;
            return (
              <button
                key={n.id}
                onClick={() => setView(n.id)}
                className={cx(
                  "flex w-full items-center gap-3 rounded-2xl border px-3 py-2.5 text-sm font-medium tracking-[-0.01em] transition",
                  active
                    ? "border-white/[0.08] bg-white/[0.09] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]"
                    : "border-transparent text-white/65 hover:bg-white/[0.07] hover:text-white",
                )}
              >
                <Icon size={17} className={active ? "text-accent" : ""} />
                {n.label}
                {n.id === "approvals" && pending.length > 0 && (
                  <span className="ml-auto rounded-full bg-accent px-2 py-0.5 text-[11px] font-bold text-[#05060a] shadow-glow">{pending.length}</span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="mb-2 mt-6 px-1 text-[11px] font-semibold uppercase tracking-wider text-white/40">Workspaces</div>
        <div className="space-y-1">
          {WORKSPACES.map((w) => {
            const open = tasks.filter((t) => t.workspace === w && t.stage !== "Done").length;
            const active = view === "todo" && workspaceFilter === w;
            return (
              <button
                key={w}
                onClick={() => {
                  setWorkspaceFilter(w);
                  setStageFilter("All");
                  setView("todo");
                }}
                className={cx(
                  "flex w-full items-center justify-between rounded-xl px-3 py-2 text-sm transition",
                  active ? "bg-white/[0.12] text-white" : "text-white/60 hover:bg-white/[0.07] hover:text-white",
                )}
              >
                <span>{w}</span>
                <span className="rounded-full bg-white/10 px-2 py-0.5 text-[11px] text-white/70">{open}</span>
              </button>
            );
          })}
        </div>

        <div className="mt-auto rounded-2xl border border-amber-300/25 bg-amber-300/10 p-3 text-xs text-amber-100/90">
          <div className="mb-1 flex items-center gap-1.5 font-semibold">
            <Target size={13} /> North Star
          </div>
          Making money. Every task, plugin and project is ranked by revenue impact.
        </div>
      </div>
    </aside>
  );
}

/** The phone tab bar only fits ~5 items; the rest stay one command-bar search away. */
const MOBILE_IDS: ViewId[] = ["command", "jobs", "calendar", "todo", "approvals"];

export function MobileNav() {
  const { view, setView } = useHub();
  const { pending } = useApprovals();
  return (
    <nav className="glass-strong fixed inset-x-4 bottom-4 z-30 flex justify-around !rounded-full p-1.5 md:hidden">
      {NAV.filter((n) => MOBILE_IDS.includes(n.id)).slice(0, 5).map((n) => {
        const Icon = n.icon;
        return (
          <button
            key={n.id}
            aria-label={n.label}
            onClick={() => setView(n.id)}
            className={cx(
              "flex min-w-0 flex-1 flex-col items-center gap-0.5 rounded-full px-0.5 py-2 text-[9px] font-medium transition",
              view === n.id ? "bg-white/[0.14] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.16)]" : "text-white/50",
            )}
          >
            <span className="relative">
              <Icon size={18} className={view === n.id ? "text-accent" : ""} />
              {n.id === "approvals" && pending.length > 0 && (
                <span className="absolute -right-2.5 -top-1.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-accent px-1 text-[9px] font-bold text-[#05060a]">{pending.length}</span>
              )}
            </span>
            {n.label.split(" ")[0]}
          </button>
        );
      })}
    </nav>
  );
}

/** Only the modules switched on in config/templateConfig.ts (the template build hides Kiz-only views). */
export const NAV: NavItem[] = ALL_NAV.filter((n) => isEnabled(n.id));
