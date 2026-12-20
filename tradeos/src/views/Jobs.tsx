import { CalendarDays, CheckCircle2, Circle, MapPin, Plus, ReceiptText, Users } from "lucide-react";
import { Chip, Glass, PageHeader, ProgressBar, Stat } from "../components/ui";
import { gbp, shortDate } from "../lib/format";
import { useStore } from "../state/Store";

export function Jobs() {
  const { data, stats, bumpProgress, toggleMaterial, completeJob } = useStore();
  const active = data.jobs.filter((j) => j.status === "Active");
  const value = active.reduce((s, j) => s + j.amount, 0);
  return (
    <div className="space-y-5">
      <PageHeader title="Active Jobs" subtitle="Live board: who is on site, how far along, what materials are still needed." />
      <div className="grid grid-cols-3 gap-3">
        <Stat label="On site" value={String(stats.activeJobs)} sub="active jobs" />
        <Stat label="Work in hand" value={gbp(value)} tone="accent" />
        <Stat label="Avg progress" value={(active.length ? Math.round(active.reduce((s, j) => s + j.progress, 0) / active.length) : 0) + "%"} />
      </div>
      <div className="grid gap-3 lg:grid-cols-2">
        {data.jobs.map((j) => {
          const complete = j.status === "Complete";
          return (
            <Glass key={j.id} className="p-5" hover>
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="truncate text-base font-semibold">{j.job}</span>
                    {complete && <Chip tone="good">Complete</Chip>}
                  </div>
                  <div className="text-sm text-white/65">{j.client}</div>
                </div>
                <div className="text-xl font-semibold tabular-nums">{gbp(j.amount)}</div>
              </div>
              <div className="mt-3 space-y-1 text-xs text-white/55">
                <div className="flex items-center gap-1.5"><MapPin size={12} className="shrink-0" /> {j.address}</div>
                <div className="flex items-center gap-1.5"><Users size={12} className="shrink-0" /> {j.crew}</div>
                <div className="flex items-center gap-1.5"><CalendarDays size={12} className="shrink-0" /> {shortDate(j.start)} to {shortDate(j.target)}</div>
              </div>
              <div className="mt-4">
                <div className="mb-1.5 flex items-center justify-between text-xs">
                  <span className="text-white/55">Progress</span>
                  <span className="font-semibold tabular-nums">{j.progress}%</span>
                </div>
                <ProgressBar pct={j.progress} />
              </div>
              <div className="mt-4">
                <div className="label">Materials</div>
                <div className="grid gap-1 sm:grid-cols-2">
                  {j.materials.map((m, i) => (
                    <button key={m.name} onClick={() => toggleMaterial(j.id, i)} disabled={complete} className="flex items-center gap-2 rounded-xl px-2 py-1 text-left text-xs transition hover:bg-white/[0.06]">
                      {m.done ? <CheckCircle2 size={14} className="shrink-0 text-accent" /> : <Circle size={14} className="shrink-0 text-white/30" />}
                      <span className={m.done ? "text-white/45 line-through" : "text-white/80"}>{m.name}</span>
                    </button>
                  ))}
                </div>
              </div>
              <div className="mt-4 flex gap-2">
                {complete ? (
                  <button className="btn flex-1 !py-2" disabled><ReceiptText size={13} /> Invoiced {j.invoiceId}</button>
                ) : (
                  <>
                    <button className="btn !py-2" onClick={() => bumpProgress(j.id)}><Plus size={13} /> 10%</button>
                    <button className="btn btn-primary flex-1 !py-2" onClick={() => completeJob(j.id)}><ReceiptText size={13} /> Mark Complete & Invoice</button>
                  </>
                )}
              </div>
            </Glass>
          );
        })}
      </div>
    </div>
  );
}
