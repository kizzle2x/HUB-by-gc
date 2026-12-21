import { useMemo, useState } from "react";
import { Boxes, CalendarClock, Check, Hammer, RotateCcw, Rocket, Sparkles, Target } from "lucide-react";
import { Glass, PageHeader, SectionTitle, cx } from "../components/ui";
import { QUARTERS, TARGET_DATE, TARGET_LABEL, WEEKS } from "../data/goals";
import { useLocalStorage } from "../lib/storage";
import { useHub } from "../state/HubContext";

function londonToday(): string {
  return new Date().toLocaleDateString("en-CA", { timeZone: "Europe/London" });
}

function daysBetween(fromIso: string, toIso: string): number {
  const a = Date.UTC(+fromIso.slice(0, 4), +fromIso.slice(5, 7) - 1, +fromIso.slice(8, 10));
  const b = Date.UTC(+toIso.slice(0, 4), +toIso.slice(5, 7) - 1, +toIso.slice(8, 10));
  return Math.round((b - a) / 86400000);
}

export function GoalsTimelineView() {
  const { notify } = useHub();
  const [checks, setChecks] = useLocalStorage<Record<string, boolean>>("goals.checks", {});
  const [open, setOpen] = useState<string | null>(null);
  const today = londonToday();
  const daysLeft = daysBetween(today, TARGET_DATE);
  const total = WEEKS.reduce((n, w) => n + w.tasks.length, 0);
  const done = WEEKS.reduce((n, w) => n + w.tasks.filter((t) => checks[t.id]).length, 0);
  const pct = Math.round((done / total) * 100);
  const currentId = useMemo(() => {
    const cur = WEEKS.find((w) => today >= w.start && today <= w.end);
    if (cur) return cur.id;
    return today < WEEKS[0].start ? WEEKS[0].id : WEEKS[WEEKS.length - 1].id;
  }, [today]);

  const countdown = daysLeft > 0 ? daysLeft + " days left" : daysLeft === 0 ? "Today is the day" : "Target date passed";

  return (
    <div className="space-y-6">
      <PageHeader
        title="2027 Goals"
        subtitle="One main business, two quiet background streams, one date that matters. Full reasoning: docs/2027-goals-analysis.md"
        right={
          <button
            className="btn btn-danger"
            onClick={() => {
              setChecks({});
              notify("Goals checklist reset");
            }}
          >
            <RotateCcw size={13} /> Reset ticks
          </button>
        }
      />

      {/* Spotlight */}
      <div
        className="glass-strong relative overflow-hidden p-6 md:p-8"
        style={{ borderColor: "var(--accent-border)", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.16), 0 0 46px -10px var(--accent-glow), 0 30px 70px -18px rgba(0,0,0,0.9)" }}
        data-testid="goals-spotlight"
      >
        <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-accent/20 blur-[80px]" aria-hidden="true" />
        <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="min-w-0">
            <div className="mb-2 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-accent">
              <Target size={14} /> Critical target
            </div>
            <h2 className="text-2xl font-semibold leading-tight md:text-3xl">
              {TARGET_LABEL} Critical Target: <span className="text-accent">First Paying Client</span> (£750-£1,000+)
            </h2>
            <p className="mt-2 max-w-xl text-sm text-white/60">A real UK trade business paying for TradeOS. About 400 trades contacted, 5 demos, 1-2 closes. Contact volume drives the date.</p>
          </div>
          <div className="flex shrink-0 items-center gap-5">
            <div className="text-center">
              <div className="text-5xl font-semibold tabular-nums text-accent" style={{ textShadow: "0 0 26px var(--accent-glow)" }} data-testid="goals-countdown">
                {Math.max(daysLeft, 0)}
              </div>
              <div className="mt-1 text-xs text-white/55">{countdown}</div>
            </div>
            <div className="w-40">
              <div className="mb-1.5 flex justify-between text-xs text-white/55">
                <span>Sprint checklist</span>
                <span className="tabular-nums">
                  {done}/{total}
                </span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-white/10">
                <div className="h-full rounded-full bg-accent shadow-[0_0_10px_var(--accent-glow)] transition-all duration-500" style={{ width: pct + "%" }} />
              </div>
              <div className="mt-1 text-right text-[11px] text-white/40">{pct}% done</div>
            </div>
          </div>
        </div>
      </div>

      {/* Weekly sprint timeline (vertical) */}
      <section>
        <SectionTitle icon={<CalendarClock size={15} className="text-accent" />} title="Sprint: Dec 20, 2026 to Jan 31, 2027" hint="Tick each Mon-Fri action. Sat-Sun stays your £185/day work." />
        <ol className="relative space-y-4 pl-8 md:pl-10">
          <div className="absolute bottom-3 left-[11px] top-3 w-px bg-gradient-to-b from-accent/60 via-white/15 to-white/5 md:left-[15px]" aria-hidden="true" />
          {WEEKS.map((w, i) => {
            const wDone = w.tasks.filter((t) => checks[t.id]).length;
            const complete = wDone === w.tasks.length;
            const isCurrent = w.id === currentId;
            const expanded = open === w.id || (open === null && isCurrent);
            return (
              <li key={w.id} className="relative">
                <span
                  className={cx(
                    "absolute -left-8 top-4 flex h-6 w-6 items-center justify-center rounded-full border text-[11px] font-bold md:-left-10 md:h-8 md:w-8",
                    complete ? "border-transparent bg-accent text-[#05060a] shadow-glow" : isCurrent ? "border-accent bg-black text-accent shadow-[0_0_14px_var(--accent-glow)]" : "border-white/20 bg-black/70 text-white/60",
                  )}
                >
                  {complete ? <Check size={13} /> : i + 1}
                </span>
                <Glass className={cx("overflow-hidden !rounded-[22px]", isCurrent && "!border-[var(--accent-border)]")}>
                  <button className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left" onClick={() => setOpen(expanded ? "" : w.id)} aria-expanded={expanded}>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-sm font-semibold">Week {i + 1}: {w.title}</span>
                        {isCurrent && <span className="pill pill-active !py-0.5 text-[10px]">This week</span>}
                      </div>
                      <div className="text-xs text-white/45">{w.range} - {w.goal}</div>
                    </div>
                    <span className="shrink-0 rounded-full bg-white/10 px-2.5 py-0.5 text-xs tabular-nums text-white/70">{wDone}/{w.tasks.length}</span>
                  </button>
                  {expanded && (
                    <ul className="divide-y divide-white/[0.05] border-t border-white/[0.06]">
                      {w.tasks.map((t) => (
                        <li key={t.id}>
                          <label className="flex cursor-pointer items-start gap-3 px-4 py-2.5 text-sm transition hover:bg-white/[0.04]">
                            <input
                              type="checkbox"
                              className="peer sr-only"
                              checked={!!checks[t.id]}
                              onChange={() => setChecks((c) => ({ ...c, [t.id]: !c[t.id] }))}
                            />
                            <span
                              className={cx(
                                "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition peer-focus-visible:ring-2 peer-focus-visible:ring-accent/50",
                                checks[t.id] ? "border-transparent bg-accent text-[#05060a]" : "border-white/25 bg-black/30",
                              )}
                            >
                              {checks[t.id] && <Check size={12} />}
                            </span>
                            <span className={checks[t.id] ? "text-white/40 line-through" : "text-white/80"}>{t.text}</span>
                          </label>
                        </li>
                      ))}
                    </ul>
                  )}
                </Glass>
              </li>
            );
          })}
        </ol>
      </section>

      {/* Main vs background */}
      <section>
        <SectionTitle icon={<Sparkles size={15} className="text-accent" />} title="One main business, two background streams" />
        <div className="grid gap-4 lg:grid-cols-3">
          <div className="glass relative p-5 lg:col-span-1" style={{ borderColor: "var(--accent-border)", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.14), 0 0 34px -10px var(--accent-glow)" }}>
            <div className="mb-2 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-accent"><Hammer size={13} /> Main business</div>
            <h3 className="text-xl font-semibold">TradeOS</h3>
            <p className="mt-1 text-sm text-white/60">White-label CRM + website + auto follow-ups for UK builders, roofers, electricians, landscapers and plumbers.</p>
            <div className="mt-3 text-sm font-medium">£750-£1,500 setup + £150-£300/mo</div>
            <div className="mt-1 text-xs text-white/45">Target: 25 clients, MRR £4-5k by Q4</div>
          </div>
          <Glass className="p-5">
            <div className="mb-2 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-white/50"><Boxes size={13} /> Background 1</div>
            <h3 className="text-lg font-semibold">HUB-by-gc template</h3>
            <p className="mt-1 text-sm text-white/60">Sell the white-label Personal OS (tag template/hub-v1-base) as a one-off digital product via Gumroad/Payhip or a Stripe link.</p>
            <div className="mt-3 text-sm font-medium">£29-£49 one-off</div>
            <div className="mt-1 text-xs text-white/45">Realistic: £100-£300/mo by Q3</div>
          </Glass>
          <Glass className="p-5">
            <div className="mb-2 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-white/50"><Rocket size={13} /> Background 2 (from your reports)</div>
            <h3 className="text-lg font-semibold">UK MTD tax + bookkeeping pack</h3>
            <p className="mt-1 text-sm text-white/60">Top idea in the micro-SaaS report: sole-trader pack for the April 2027 MTD deadline. Same buyers as TradeOS; also a client gift/upsell.</p>
            <div className="mt-3 text-sm font-medium">£14.99-£24.99 on Etsy UK</div>
            <div className="mt-1 text-xs text-white/45">Realistic: £150-£500/mo in Q2-Q3</div>
          </Glass>
        </div>
      </section>

      {/* Quarter nodes (horizontal on desktop) */}
      <section>
        <SectionTitle icon={<Target size={15} className="text-accent" />} title="2027 milestones" hint="Targets, not forecasts. Honest baseline today: £0 online income." />
        <div className="relative">
          <div className="absolute left-0 right-0 top-[15px] hidden h-px bg-gradient-to-r from-accent/70 via-white/20 to-white/5 lg:block" aria-hidden="true" />
          <div className="grid gap-4 lg:grid-cols-4">
            {QUARTERS.map((q, i) => (
              <div key={q.id} className="relative">
                <div className="mb-3 flex items-center gap-3">
                  <span className={cx("relative z-10 flex h-8 w-8 items-center justify-center rounded-full border text-xs font-bold", i === 0 ? "border-accent bg-black text-accent shadow-[0_0_14px_var(--accent-glow)]" : "border-white/20 bg-black text-white/70")}>{q.label}</span>
                  <span className="text-xs font-semibold uppercase tracking-wider text-white/45">{q.months}</span>
                </div>
                <Glass className="h-[calc(100%-2.75rem)] p-4" hover>
                  <h3 className="text-base font-semibold">{q.headline}</h3>
                  <ul className="mt-2 space-y-1.5 text-sm text-white/65">
                    {q.points.map((p) => (
                      <li key={p} className="flex gap-2"><span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />{p}</li>
                    ))}
                  </ul>
                  <div className="mt-3 inline-flex rounded-full border border-accent/40 bg-accent/15 px-2.5 py-0.5 text-[11px] font-semibold text-accent">{q.exit}</div>
                </Glass>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
