import { useEffect, useMemo, useState } from "react";
import { BriefcaseBusiness, CalendarDays, Check, ChevronLeft, ChevronRight, PoundSterling } from "lucide-react";
import { Glass, PageHeader, SectionTitle, Toggle, cx } from "../components/ui";
import { londonISODate, useNow } from "../lib/time";
import { useHub } from "../state/HubContext";

/* All dates are "YYYY-MM-DD" in Europe/London, the same keys the weekend card uses,
 * so marking a day here and on the Command Center stay in sync. */

/* Pay weeks run Sunday to Saturday (how Kiz's job pays), so the grid and weekly totals start on Sunday. */
const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

function toDate(ymd: string): Date {
  const [y, m, d] = ymd.split("-").map((x) => parseInt(x, 10));
  return new Date(Date.UTC(y, m - 1, d, 12));
}

function toYmd(d: Date): string {
  return d.toISOString().slice(0, 10);
}

function addDays(ymd: string, n: number): string {
  const d = toDate(ymd);
  d.setUTCDate(d.getUTCDate() + n);
  return toYmd(d);
}

/** Position in the pay week: 0 = Sunday ... 6 = Saturday. */
function weekIndex(ymd: string): number {
  return toDate(ymd).getUTCDay();
}

/** The Sunday-to-Saturday pay week containing ymd. */
function weekOf(ymd: string): string[] {
  const start = addDays(ymd, -weekIndex(ymd));
  return Array.from({ length: 7 }, (_, i) => addDays(start, i));
}

function monthKey(ymd: string): string {
  return ymd.slice(0, 7);
}

function monthDays(key: string): string[] {
  const [y, m] = key.split("-").map((x) => parseInt(x, 10));
  const count = new Date(Date.UTC(y, m, 0)).getUTCDate();
  return Array.from({ length: count }, (_, i) => key + "-" + String(i + 1).padStart(2, "0"));
}

function shiftMonth(key: string, n: number): string {
  const [y, m] = key.split("-").map((x) => parseInt(x, 10));
  const d = new Date(Date.UTC(y, m - 1 + n, 1, 12));
  return toYmd(d).slice(0, 7);
}

function monthLabel(key: string): string {
  const [y, m] = key.split("-").map((x) => parseInt(x, 10));
  return MONTHS[m - 1] + " " + y;
}

function dayLong(ymd: string): string {
  return new Intl.DateTimeFormat("en-GB", { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" }).format(toDate(ymd));
}

function dayShort(ymd: string): string {
  return new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", timeZone: "UTC" }).format(toDate(ymd));
}

function gbp(n: number): string {
  return "£" + (Number.isInteger(n) ? n.toLocaleString("en-GB") : n.toLocaleString("en-GB", { minimumFractionDigits: 2, maximumFractionDigits: 2 }));
}

function Stat({ label, value, sub, accent }: { label: string; value: string; sub: string; accent?: boolean }) {
  return (
    <Glass className="p-4">
      <div className="kpi-label flex items-center gap-1.5"><PoundSterling size={13} /> {label}</div>
      <div className={cx("mt-2 text-3xl font-semibold tabular-nums tracking-tight", accent && "text-accent")}>{value}</div>
      <div className="mt-1.5 text-xs text-white/50">{sub}</div>
    </Glass>
  );
}

export function Calendar() {
  const { earnings, setWorked, incomeFor, dayRate, setDayRate, earningAmounts, setEarningAmount, notify } = useHub();
  const now = useNow(60_000);
  const today = londonISODate(now);

  const [selected, setSelected] = useState(today);
  const [shown, setShown] = useState(monthKey(today));
  const [rateDraft, setRateDraft] = useState(String(dayRate));
  const [amountDraft, setAmountDraft] = useState("");

  useEffect(() => setRateDraft(String(dayRate)), [dayRate]);
  useEffect(() => {
    const v = earningAmounts[selected];
    setAmountDraft(v !== undefined ? String(v) : "");
  }, [selected, earningAmounts]);

  const days = useMemo(() => monthDays(shown), [shown]);
  const lead = weekIndex(days[0]);
  const week = useMemo(() => weekOf(selected), [selected]);

  const sum = (list: string[]) => list.reduce((s, d) => s + incomeFor(d), 0);
  const worked = (list: string[]) => list.filter((d) => earnings[d]).length;

  const dayTotal = incomeFor(selected);
  const weekTotal = sum(week);
  const monthTotal = sum(days);
  const monthWorked = worked(days);
  const yearKey = shown.slice(0, 4);
  const yearTotal = useMemo(
    () => Object.keys(earnings).filter((d) => d.startsWith(yearKey)).reduce((s, d) => s + incomeFor(d), 0),
    [earnings, yearKey, incomeFor],
  );

  const pick = (ymd: string) => {
    setSelected(ymd);
    if (monthKey(ymd) !== shown) setShown(monthKey(ymd));
  };

  const toggleDay = (ymd: string) => {
    const next = !earnings[ymd];
    setWorked(ymd, next);
    notify((next ? "Worked " : "Not worked ") + dayShort(ymd));
  };

  const saveRate = () => {
    const n = Number(rateDraft.replace("£", "").trim());
    if (!Number.isFinite(n) || n < 0) {
      setRateDraft(String(dayRate));
      return;
    }
    if (n !== dayRate) {
      setDayRate(n);
      notify("Day rate set to " + gbp(n));
    }
  };

  const saveAmount = () => {
    const t = amountDraft.replace("£", "").trim();
    if (!t) return setEarningAmount(selected, null);
    const n = Number(t);
    if (Number.isFinite(n) && n >= 0) setEarningAmount(selected, n);
    else setAmountDraft(earningAmounts[selected] !== undefined ? String(earningAmounts[selected]) : "");
  };

  const selWorked = !!earnings[selected];

  return (
    <div className="space-y-5">
      <PageHeader
        title="Calendar"
        subtitle="Mark the days you went to work. Income adds up by day, week and month."
        right={
          <label className="glass flex items-center gap-2 !rounded-full px-3 py-1.5 text-xs text-white/60">
            Day rate
            <span className="flex items-center text-white">
              £
              <input
                aria-label="Default pay per worked day in pounds"
                className="w-16 bg-transparent font-semibold tabular-nums text-white outline-none"
                inputMode="decimal"
                value={rateDraft}
                onChange={(e) => setRateDraft(e.target.value)}
                onBlur={saveRate}
                onKeyDown={(e) => e.key === "Enter" && (e.target as HTMLInputElement).blur()}
              />
            </span>
          </label>
        }
      />

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Stat label={selected === today ? "Today" : "Day"} value={gbp(dayTotal)} sub={dayShort(selected) + (selWorked ? " - worked" : " - not worked")} accent={dayTotal > 0} />
        <Stat label="Pay week" value={gbp(weekTotal)} sub={dayShort(week[0]) + " - " + dayShort(week[6]) + " - " + worked(week) + " day" + (worked(week) === 1 ? "" : "s")} />
        <Stat label="Month" value={gbp(monthTotal)} sub={monthLabel(shown) + " - " + monthWorked + " day" + (monthWorked === 1 ? "" : "s")} />
        <Stat label={"Year " + yearKey} value={gbp(yearTotal)} sub={"Avg " + gbp(monthWorked ? Math.round((monthTotal / monthWorked) * 100) / 100 : 0) + " per worked day this month"} />
      </div>

      <div className="grid gap-5 lg:grid-cols-[1fr_300px]">
        <Glass className="p-4 md:p-5">
          <div className="mb-4 flex items-center justify-between gap-2">
            <button className="btn !px-2" onClick={() => setShown(shiftMonth(shown, -1))} aria-label="Previous month">
              <ChevronLeft size={16} />
            </button>
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-semibold tracking-tight">{monthLabel(shown)}</h2>
              {(shown !== monthKey(today) || selected !== today) && (
                <button className="pill !py-0.5 text-[11px]" onClick={() => pick(today)}>Today</button>
              )}
            </div>
            <button className="btn !px-2" onClick={() => setShown(shiftMonth(shown, 1))} aria-label="Next month">
              <ChevronRight size={16} />
            </button>
          </div>

          <div className="grid grid-cols-7 gap-1.5 text-center text-[11px] font-semibold uppercase tracking-wider text-white/40">
            {WEEKDAYS.map((w) => <div key={w} className="pb-1">{w}</div>)}
          </div>

          <div className="grid grid-cols-7 gap-1.5">
            {Array.from({ length: lead }, (_, i) => <div key={"pad" + i} />)}
            {days.map((d) => {
              const isWorked = !!earnings[d];
              const isSel = d === selected;
              const isToday = d === today;
              const inWeek = week.includes(d);
              return (
                <div
                  key={d}
                  role="button"
                  tabIndex={0}
                  aria-pressed={isSel}
                  aria-label={dayLong(d) + (isWorked ? ", worked, " + gbp(incomeFor(d)) : ", not worked")}
                  onClick={() => pick(d)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") pick(d);
                    if (e.key === " ") {
                      e.preventDefault();
                      toggleDay(d);
                    }
                  }}
                  className={cx(
                    "group relative flex aspect-square min-h-[52px] cursor-pointer flex-col justify-between rounded-2xl border p-1.5 text-left transition md:p-2",
                    isWorked ? "border-[var(--accent-border)] bg-[var(--accent-soft)]" : "border-white/[0.06] bg-white/[0.03] hover:bg-white/[0.07]",
                    inWeek && !isSel && "ring-1 ring-white/[0.08]",
                    isSel && "ring-2 ring-accent",
                  )}
                >
                  <div className="flex items-start justify-between">
                    <span
                      className={cx(
                        "flex h-6 w-6 items-center justify-center rounded-full text-xs font-semibold tabular-nums",
                        isToday ? "bg-accent text-[#05060a]" : "text-white/80",
                      )}
                    >
                      {parseInt(d.slice(8), 10)}
                    </span>
                    <button
                      type="button"
                      aria-label={(isWorked ? "Unmark " : "Mark ") + dayShort(d) + " as worked"}
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleDay(d);
                      }}
                      className={cx(
                        "flex h-5 w-5 items-center justify-center rounded-full border transition",
                        isWorked
                          ? "border-transparent bg-accent text-[#05060a] shadow-[0_0_10px_var(--accent-glow)]"
                          : "border-white/20 text-transparent opacity-60 hover:opacity-100 group-hover:border-white/40",
                      )}
                    >
                      <Check size={12} strokeWidth={3} />
                    </button>
                  </div>
                  {isWorked && (
                    <span className="truncate text-[10px] font-semibold tabular-nums text-white/90 md:text-xs">{gbp(incomeFor(d))}</span>
                  )}
                </div>
              );
            })}
          </div>
          <p className="mt-3 text-[11px] text-white/40">Tick the circle (or press Space on a day) to mark it worked. Click a day to see its week.</p>
        </Glass>

        <div className="space-y-5">
          <Glass className="p-5">
            <SectionTitle icon={<CalendarDays size={15} />} title={selected === today ? "Today" : "Selected day"} hint={dayLong(selected)} />
            <div className="flex items-center justify-between rounded-2xl border border-white/[0.07] bg-black/30 px-4 py-3">
              <span className="flex items-center gap-2 text-sm font-medium"><BriefcaseBusiness size={15} className="text-accent" /> Went to work</span>
              <Toggle on={selWorked} onChange={() => toggleDay(selected)} label={"Went to work on " + dayLong(selected)} />
            </div>
            {selWorked && (
              <div className="mt-3 animate-rise">
                <label className="label" htmlFor="cal-amount">Pay for this day</label>
                <div className="flex gap-2">
                  <input
                    id="cal-amount"
                    className="input"
                    inputMode="decimal"
                    placeholder={"Day rate " + gbp(dayRate)}
                    value={amountDraft}
                    onChange={(e) => setAmountDraft(e.target.value)}
                    onBlur={saveAmount}
                    onKeyDown={(e) => e.key === "Enter" && (e.target as HTMLInputElement).blur()}
                  />
                  {earningAmounts[selected] !== undefined && (
                    <button className="btn whitespace-nowrap" onClick={() => setEarningAmount(selected, null)}>Use rate</button>
                  )}
                </div>
                <p className="mt-1.5 text-[11px] text-white/40">Leave empty to use your day rate. Set it for overtime or a half day.</p>
              </div>
            )}
          </Glass>

          <Glass className="p-5">
            <SectionTitle icon={<PoundSterling size={15} />} title="Pay week" hint={"Sun " + dayShort(week[0]) + " - Sat " + dayShort(week[6])} />
            <ul className="space-y-1">
              {week.map((d) => (
                <li key={d}>
                  <button
                    onClick={() => pick(d)}
                    className={cx(
                      "flex w-full items-center justify-between rounded-xl px-3 py-1.5 text-sm transition",
                      d === selected ? "bg-white/[0.10] text-white" : "text-white/65 hover:bg-white/[0.06]",
                    )}
                  >
                    <span>{WEEKDAYS[weekIndex(d)]} {parseInt(d.slice(8), 10)}</span>
                    <span className={cx("tabular-nums", earnings[d] ? "font-semibold text-white" : "text-white/30")}>
                      {earnings[d] ? gbp(incomeFor(d)) : "-"}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
            <div className="mt-3 flex items-center justify-between border-t border-white/[0.08] px-3 pt-3 text-sm">
              <span className="text-white/60">Total</span>
              <span className="font-semibold tabular-nums text-accent">{gbp(weekTotal)}</span>
            </div>
          </Glass>
        </div>
      </div>
    </div>
  );
}
