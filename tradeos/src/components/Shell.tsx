import { useState } from "react";
import { CheckCircle2, Download, FileText, MessageSquareText, Palette, PoundSterling, RotateCcw, UserPlus, Hammer } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { TRADE_ICON } from "../lib/brand";
import { gbp, greeting, firstName } from "../lib/format";
import { useStore } from "../state/Store";
import type { ViewId } from "../types";
import { CustomizeModal } from "./CustomizeModal";
import { cx } from "./ui";

interface NavItem {
  id: ViewId;
  label: string;
  short: string;
  icon: LucideIcon;
}

const NAV: NavItem[] = [
  { id: "leads", label: "New Leads", short: "Leads", icon: UserPlus },
  { id: "quotes", label: "Quotes Sent", short: "Quotes", icon: FileText },
  { id: "jobs", label: "Active Jobs", short: "Jobs", icon: Hammer },
  { id: "invoices", label: "Invoices Paid", short: "Paid", icon: PoundSterling },
  { id: "followups", label: "Auto Follow-Ups", short: "Auto", icon: MessageSquareText },
];

function useBadges(): Record<ViewId, number> {
  const { stats, data } = useStore();
  return {
    leads: stats.newLeads,
    quotes: stats.quotesOpen,
    jobs: stats.activeJobs,
    invoices: stats.overdueCount,
    followups: data.automations.filter((a) => a.enabled).length,
  };
}

export function Ambient() {
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden="true">
      <div className="absolute -left-32 -top-32 h-[520px] w-[520px] animate-floaty rounded-full bg-white/[0.05] blur-[130px]" />
      <div className="absolute right-[-120px] top-[18%] h-[460px] w-[460px] animate-floaty-slow rounded-full bg-white/[0.035] blur-[130px]" />
      <div className="absolute bottom-[-160px] left-[28%] h-[520px] w-[520px] animate-floaty rounded-full bg-accent/[0.06] blur-[150px]" />
    </div>
  );
}

export function Sidebar() {
  const { view, setView, brand } = useStore();
  const badges = useBadges();
  const Logo = TRADE_ICON[brand.trade];
  return (
    <aside className="sticky top-4 m-4 hidden h-[calc(100vh-2rem)] w-64 shrink-0 flex-col md:flex">
      <div className="glass flex h-full flex-col !rounded-[28px] p-4">
        <div className="mb-6 flex items-center gap-3 px-1">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[14px] bg-accent text-[#05060a] shadow-glow">
            <Logo size={18} />
          </div>
          <div className="min-w-0">
            <div className="truncate text-base font-semibold leading-tight" data-testid="brand-company">{brand.company}</div>
            <div className="text-[11px] uppercase tracking-wider text-white/45">{brand.trade} CRM</div>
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
                  active ? "border-white/[0.08] bg-white/[0.09] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]" : "border-transparent text-white/65 hover:bg-white/[0.07] hover:text-white",
                )}
              >
                <Icon size={17} className={active ? "text-accent" : ""} />
                {n.label}
                {badges[n.id] > 0 && (
                  <span className={cx("ml-auto rounded-full px-2 py-0.5 text-[11px] font-semibold", n.id === "invoices" ? "bg-rose-400/25 text-rose-200" : "bg-white/10 text-white/70")}>{badges[n.id]}</span>
                )}
              </button>
            );
          })}
        </nav>
        <div className="mt-auto rounded-2xl border border-white/[0.08] bg-white/[0.04] p-3 text-xs text-white/55">
          <div className="mb-1 font-semibold text-white/80">Demo workspace</div>
          Everything here is sample data. Click Brand to make it yours.
        </div>
      </div>
    </aside>
  );
}

export function MobileNav() {
  const { view, setView } = useStore();
  const badges = useBadges();
  return (
    <nav className="glass-strong fixed inset-x-4 z-30 flex justify-around !rounded-full p-1.5 md:hidden" style={{ bottom: "max(1rem, env(safe-area-inset-bottom))" }}>
      {NAV.map((n) => {
        const Icon = n.icon;
        return (
          <button
            key={n.id}
            aria-label={n.label}
            onClick={() => setView(n.id)}
            className={cx(
              "flex flex-1 flex-col items-center gap-0.5 rounded-full py-2 text-[10px] font-medium transition",
              view === n.id ? "bg-white/[0.14] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.16)]" : "text-white/50",
            )}
          >
            <span className="relative">
              <Icon size={18} className={view === n.id ? "text-accent" : ""} />
              {badges[n.id] > 0 && n.id !== "followups" && (
                <span className={cx("absolute -right-2.5 -top-1.5 flex h-4 min-w-[16px] items-center justify-center rounded-full px-1 text-[9px] font-bold text-[#05060a]", n.id === "invoices" ? "bg-rose-300" : "bg-accent")}>{badges[n.id]}</span>
              )}
            </span>
            {n.short}
          </button>
        );
      })}
    </nav>
  );
}

export function TopBar() {
  const { brand, stats, exportJSON, resetDemo } = useStore();
  const [open, setOpen] = useState(false);
  const Logo = TRADE_ICON[brand.trade];
  return (
    <div className="mb-5 flex items-center justify-between gap-2">
      <div className="hidden min-w-0 md:block">
        <div className="text-xs text-white/45">{greeting()}, {firstName(brand.owner)}</div>
        <div className="truncate text-sm font-medium text-white/80">{brand.company}</div>
      </div>
      <div className="glass-strong flex min-w-0 items-center gap-2 !rounded-full px-3.5 py-2 text-xs md:mx-auto" data-testid="island">
        <Logo size={14} className="shrink-0 text-accent" />
        <span className="truncate font-medium text-white/85">{brand.company}</span>
        <span className="hidden h-3 w-px bg-white/15 sm:block" />
        <span className="hidden whitespace-nowrap font-mono tabular-nums text-white/55 sm:block">{stats.newLeads} new - {gbp(stats.pipeline)} pipeline</span>
      </div>
      <div className="flex shrink-0 gap-1.5">
        <button className="btn btn-primary" onClick={() => setOpen(true)} aria-label="Customize Brand">
          <Palette size={13} /> <span className="hidden sm:inline">Customize Brand</span><span className="sm:hidden">Brand</span>
        </button>
        <button className="btn hidden sm:inline-flex" onClick={exportJSON}>
          <Download size={13} /> Export JSON
        </button>
        <button className="btn btn-danger hidden sm:inline-flex" onClick={resetDemo}>
          <RotateCcw size={13} /> Reset Demo
        </button>
      </div>
      {open && <CustomizeModal onClose={() => setOpen(false)} />}
    </div>
  );
}

export function Toast() {
  const { toast } = useStore();
  if (!toast) return null;
  return (
    <div className="glass-strong fixed right-4 top-4 z-[60] flex animate-rise items-center gap-2 px-4 py-2.5 text-sm">
      <CheckCircle2 size={16} className="text-emerald-300" />
      {toast}
    </div>
  );
}
