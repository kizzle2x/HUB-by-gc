import { useEffect } from "react";
import type { ReactNode } from "react";
import { X } from "lucide-react";

export function cx(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(" ");
}

export function Glass({
  children,
  className,
  hover,
  strong,
  onClick,
}: {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  strong?: boolean;
  onClick?: () => void;
}) {
  return (
    <div
      onClick={onClick}
      className={cx(strong ? "glass-strong" : "glass", hover && "glass-hover", onClick && "cursor-pointer", className)}
    >
      {children}
    </div>
  );
}

export function SectionTitle({ icon, title, hint, right }: { icon?: ReactNode; title: string; hint?: string; right?: ReactNode }) {
  return (
    <div className="mb-3 flex flex-wrap items-end justify-between gap-2">
      <div>
        <h2 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-white/80">
          {icon}
          {title}
        </h2>
        {hint && <p className="mt-0.5 text-xs text-white/45">{hint}</p>}
      </div>
      {right}
    </div>
  );
}

export function PageHeader({ title, subtitle, right }: { title: string; subtitle: string; right?: ReactNode }) {
  return (
    <header className="mb-6 flex flex-wrap items-end justify-between gap-3 animate-rise">
      <div>
        {/* iOS large title: solid, bold, tight. */}
        <h1 className="text-[34px] font-bold leading-[1.1] tracking-[-0.03em] text-white md:text-[40px]">{title}</h1>
        <p className="mt-1.5 max-w-[60ch] text-[15px] leading-snug text-white/60">{subtitle}</p>
      </div>
      {right}
    </header>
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
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-sm" onClick={onClose}>
      <div className="glass-strong w-full max-w-lg animate-rise p-6" onClick={(e) => e.stopPropagation()}>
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

/** iOS-style switch. */
export function Toggle({ on, onChange, label, small }: { on: boolean; onChange: (next: boolean) => void; label: string; small?: boolean }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-label={label}
      onClick={() => onChange(!on)}
      className={cx(
        "relative shrink-0 rounded-full transition-colors duration-200",
        small ? "h-5 w-9" : "h-[26px] w-[44px]",
        on ? "bg-accent shadow-[0_0_14px_var(--accent-glow)]" : "bg-white/[0.16]",
      )}
    >
      <span
        className={cx(
          "absolute top-[2px] rounded-full bg-white shadow-md transition-all duration-200",
          small ? "h-4 w-4" : "h-[22px] w-[22px]",
          on ? (small ? "left-[18px]" : "left-[20px]") : "left-[2px]",
        )}
      />
    </button>
  );
}

export interface SegOption<T extends string> {
  id: T;
  label: string;
  count?: number;
  activeClass?: string;
}

/** iOS-style segmented control (pill track, raised selected segment). */
export function Segmented<T extends string>({
  options,
  value,
  onChange,
  full,
}: {
  options: Array<SegOption<T>>;
  value: T;
  onChange: (v: T) => void;
  full?: boolean;
}) {
  return (
    <div
      role="tablist"
      className={cx(
        "no-scrollbar inline-flex max-w-full gap-0.5 overflow-x-auto rounded-full border border-white/[0.08] bg-black/45 p-1 shadow-[inset_0_1px_2px_rgba(0,0,0,0.6)]",
        full && "flex w-full",
      )}
    >
      {options.map((o) => {
        const active = o.id === value;
        return (
          <button
            key={o.id}
            role="tab"
            aria-selected={active}
            onClick={() => onChange(o.id)}
            className={cx(
              "flex shrink-0 items-center justify-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition duration-200",
              full && "flex-1",
              active
                ? o.activeClass ?? "bg-white/[0.16] text-white shadow-[0_1px_6px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.18)]"
                : "text-white/55 hover:text-white/85",
            )}
          >
            {o.label}
            {o.count !== undefined && <span className={cx("tabular-nums", active ? "text-white/70" : "text-white/35")}>{o.count}</span>}
          </button>
        );
      })}
    </div>
  );
}
