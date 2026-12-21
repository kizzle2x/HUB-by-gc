import { useEffect } from "react";
import type { ReactNode } from "react";
import { X } from "lucide-react";

export function cx(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(" ");
}

export function Glass({ children, className, hover }: { children: ReactNode; className?: string; hover?: boolean }) {
  return <div className={cx("glass", hover && "glass-hover", className)}>{children}</div>;
}

export function PageHeader({ title, subtitle, right }: { title: string; subtitle: string; right?: ReactNode }) {
  return (
    <header className="mb-5 flex flex-wrap items-end justify-between gap-3 animate-rise">
      <div>
        <h1 className="bg-gradient-to-r from-white to-white/60 bg-clip-text text-3xl font-semibold tracking-tight text-transparent md:text-4xl">{title}</h1>
        <p className="mt-1 text-sm text-white/55">{subtitle}</p>
      </div>
      {right}
    </header>
  );
}

export function Stat({ label, value, sub, tone }: { label: string; value: string; sub?: string; tone?: "accent" | "good" | "warn" | "bad" }) {
  const color = tone === "accent" ? "text-accent" : tone === "good" ? "text-emerald-300" : tone === "warn" ? "text-amber-300" : tone === "bad" ? "text-rose-300" : "text-white";
  return (
    <Glass className="p-4" hover>
      <div className="kpi-label">{label}</div>
      <div className={cx("mt-1.5 text-2xl font-semibold tabular-nums sm:text-3xl", color)}>{value}</div>
      {sub && <div className="mt-1 text-xs text-white/45">{sub}</div>}
    </Glass>
  );
}

export type Tone = "accent" | "good" | "warn" | "bad" | "info" | "muted";
const TONE: Record<Tone, string> = {
  accent: "border-accent/40 bg-accent/15 text-accent",
  good: "border-emerald-300/30 bg-emerald-400/15 text-emerald-200",
  warn: "border-amber-300/30 bg-amber-400/15 text-amber-200",
  bad: "border-rose-300/30 bg-rose-400/15 text-rose-200",
  info: "border-sky-300/30 bg-sky-400/15 text-sky-200",
  muted: "border-white/10 bg-white/[0.06] text-white/65",
};

export function Chip({ tone = "muted", children }: { tone?: Tone; children: ReactNode }) {
  return <span className={cx("inline-flex items-center gap-1 whitespace-nowrap rounded-full border px-2.5 py-0.5 text-[11px] font-semibold", TONE[tone])}>{children}</span>;
}

export function ProgressBar({ pct }: { pct: number }) {
  return (
    <div className="h-2 overflow-hidden rounded-full bg-white/10" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
      <div className="h-full rounded-full bg-accent shadow-[0_0_10px_var(--accent-glow)] transition-all duration-500" style={{ width: pct + "%" }} />
    </div>
  );
}

export function Toggle({ on, onChange, label }: { on: boolean; onChange: (next: boolean) => void; label: string }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-label={label}
      onClick={() => onChange(!on)}
      className={cx("relative h-[26px] w-[44px] shrink-0 rounded-full transition-colors duration-200", on ? "bg-accent shadow-[0_0_14px_var(--accent-glow)]" : "bg-white/[0.16]")}
    >
      <span className={cx("absolute top-[2px] h-[22px] w-[22px] rounded-full bg-white shadow-md transition-all duration-200", on ? "left-[20px]" : "left-[2px]")} />
    </button>
  );
}

export function Modal({ title, onClose, children }: { title: string; onClose: () => void; children: ReactNode }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/55 p-3 backdrop-blur-sm sm:items-center sm:p-4" onClick={onClose}>
      <div className="glass-strong max-h-[92vh] w-full max-w-lg animate-rise overflow-y-auto p-5 sm:p-6" onClick={(e) => e.stopPropagation()} role="dialog" aria-label={title}>
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-lg font-semibold">{title}</h3>
          <button className="btn !px-2" onClick={onClose} aria-label="Close">
            <X size={14} />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
