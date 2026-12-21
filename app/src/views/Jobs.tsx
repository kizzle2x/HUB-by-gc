import { TEMPLATE_MODE } from "../config/templateConfig";
import { useMemo, useState } from "react";
import type { FormEvent } from "react";
import { BellRing, CalendarClock, ChevronLeft, ChevronRight, Copy, Inbox, Pencil, Plus, PoundSterling, Trash2, Trophy, Truck, X } from "lucide-react";
import { Glass, Modal, PageHeader, SectionTitle, Segmented, cx } from "../components/ui";
import { JOB_SERVICES, JOB_SOURCES, gbp, jobStats, messageFor } from "../lib/jobs";
import { londonISODate, shiftYmd, useNow } from "../lib/time";
import { JOB_FLOW, useHub } from "../state/HubContext";
import type { Job, JobService, JobSource, JobStage } from "../types";

const STAGE_HINT: Record<JobStage, string> = {
  Enquiry: "Reply within the hour",
  Quoted: "Chase the next day",
  Booked: "Deposit taken, date set",
  Done: "Ask for the review today",
  Reviewed: "Happy customer",
  Lost: "Note why, learn from it",
};

const STAGE_TONE: Record<JobStage, string> = {
  Enquiry: "bg-sky-300",
  Quoted: "bg-amber-300",
  Booked: "bg-accent",
  Done: "bg-emerald-300",
  Reviewed: "bg-violet-300",
  Lost: "bg-white/30",
};

function shortDate(ymd: string): string {
  return new Intl.DateTimeFormat("en-GB", { weekday: "short", day: "numeric", month: "short", timeZone: "UTC" }).format(new Date(ymd + "T12:00:00Z"));
}

function Kpi({ icon, label, value, sub, alert }: { icon: React.ReactNode; label: string; value: string; sub: string; alert?: boolean }) {
  return (
    <Glass className={cx("p-4", alert && "!border-amber-300/40")}>
      <div className={cx("kpi-label flex items-center gap-1.5", alert && "text-amber-200")}>{icon} {label}</div>
      <div className="mt-2 text-3xl font-semibold tabular-nums tracking-tight">{value}</div>
      <div className="mt-1.5 text-xs text-white/50">{sub}</div>
    </Glass>
  );
}

interface Draft {
  customer: string;
  service: JobService;
  source: JobSource;
  stage: JobStage;
  value: string;
  date: string;
  followUp: string;
  notes: string;
}

function toDraft(j?: Job): Draft {
  return {
    customer: j?.customer ?? "",
    service: j?.service ?? "Removal",
    source: j?.source ?? "Instagram",
    stage: j?.stage ?? "Enquiry",
    value: j?.value != null ? String(j.value) : "",
    date: j?.date ?? "",
    followUp: j?.followUp ?? "",
    notes: j?.notes ?? "",
  };
}

function JobForm({ job, onClose }: { job?: Job; onClose: () => void }) {
  const { addJob, updateJob, setJobStage, deleteJob, notify } = useHub();
  const [d, setD] = useState<Draft>(() => toDraft(job));
  const [err, setErr] = useState("");
  const set = <K extends keyof Draft>(k: K, v: Draft[K]) => setD((p) => ({ ...p, [k]: v }));

  const save = (e: FormEvent) => {
    e.preventDefault();
    if (!d.customer.trim()) return setErr("Add the customer's first name.");
    const value = d.value.trim() ? Number(d.value.replace("£", "")) : null;
    if (value !== null && (!Number.isFinite(value) || value < 0)) return setErr("Price must be a number.");
    const patch = {
      customer: d.customer.trim(),
      service: d.service,
      source: d.source,
      value,
      date: d.date || null,
      followUp: d.followUp || null,
      notes: d.notes.trim(),
    };
    if (job) {
      updateJob(job.id, patch);
      if (d.stage !== job.stage) setJobStage(job.id, d.stage);
      notify("Job updated");
    } else {
      addJob({ ...patch, stage: d.stage });
      notify("Enquiry added: " + patch.customer);
    }
    onClose();
  };

  return (
    <Modal title={job ? "Edit job" : "New enquiry"} onClose={onClose}>
      <form onSubmit={save} className="grid grid-cols-2 gap-3">
        <div className="col-span-2">
          <label className="label" htmlFor="jf-customer">Customer first name</label>
          <input id="jf-customer" className="input" autoFocus value={d.customer} onChange={(e) => set("customer", e.target.value)} placeholder="e.g. Sarah" />
        </div>
        <div>
          <label className="label" htmlFor="jf-service">Service</label>
          <select id="jf-service" className="input" value={d.service} onChange={(e) => set("service", e.target.value as JobService)}>
            {JOB_SERVICES.map((s) => <option key={s}>{s}</option>)}
          </select>
        </div>
        <div>
          <label className="label" htmlFor="jf-source">Where they found you</label>
          <select id="jf-source" className="input" value={d.source} onChange={(e) => set("source", e.target.value as JobSource)}>
            {JOB_SOURCES.map((s) => <option key={s}>{s}</option>)}
          </select>
        </div>
        <div>
          <label className="label" htmlFor="jf-value">Price (£)</label>
          <input id="jf-value" className="input" inputMode="decimal" value={d.value} onChange={(e) => set("value", e.target.value)} placeholder="Quoted price" />
        </div>
        <div>
          <label className="label" htmlFor="jf-stage">Stage</label>
          <select id="jf-stage" className="input" value={d.stage} onChange={(e) => set("stage", e.target.value as JobStage)}>
            {[...JOB_FLOW, "Lost" as JobStage].map((s) => <option key={s}>{s}</option>)}
          </select>
        </div>
        <div>
          <label className="label" htmlFor="jf-date">Job date</label>
          <input id="jf-date" type="date" className="input" value={d.date} onChange={(e) => set("date", e.target.value)} />
        </div>
        <div>
          <label className="label" htmlFor="jf-follow">Chase on</label>
          <input id="jf-follow" type="date" className="input" value={d.followUp} onChange={(e) => set("followUp", e.target.value)} />
        </div>
        <div className="col-span-2">
          <label className="label" htmlFor="jf-notes">Notes</label>
          <textarea id="jf-notes" className="input min-h-[72px]" value={d.notes} onChange={(e) => set("notes", e.target.value)} placeholder="Items, floors, what to build. No addresses or phone numbers." />
        </div>
        {err && <div className="col-span-2 text-xs text-rose-300">{err}</div>}
        <div className="col-span-2 flex flex-wrap gap-2">
          <button type="submit" className="btn btn-primary flex-1 !py-2">{job ? "Save" : "Add enquiry"}</button>
          {job && (
            <button
              type="button"
              className="btn btn-danger"
              onClick={() => {
                deleteJob(job.id);
                notify("Job deleted");
                onClose();
              }}
            >
              <Trash2 size={13} /> Delete
            </button>
          )}
        </div>
      </form>
    </Modal>
  );
}

function JobCard({ job, today, onEdit }: { job: Job; today: string; onEdit: () => void }) {
  const { setJobStage, updateJob, notify } = useHub();
  const idx = JOB_FLOW.indexOf(job.stage);
  const due = (job.stage === "Enquiry" || job.stage === "Quoted") && job.followUp !== null && job.followUp <= today;
  const msg = messageFor(job, job.stage);

  const move = (to: JobStage) => {
    setJobStage(job.id, to);
    // Quoting starts the chase clock: follow up tomorrow unless a date is already set.
    if (to === "Quoted" && !job.followUp) updateJob(job.id, { followUp: shiftYmd(today, 1) });
    notify(job.customer + " → " + to);
  };

  const copy = async () => {
    if (!msg) return;
    try {
      await navigator.clipboard.writeText(msg.text);
      notify("Copied: paste it into WhatsApp");
    } catch {
      notify("Couldn't copy. Open the job to see the text.");
    }
  };

  return (
    <div className={cx("rounded-2xl border bg-black/35 p-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]", due ? "border-amber-300/50" : "border-white/[0.08]")}>
      <button className="flex w-full items-start justify-between gap-2 text-left" onClick={onEdit} aria-label={"Edit " + job.customer}>
        <div className="min-w-0">
          <div className="truncate text-sm font-semibold">{job.customer}</div>
          <div className="truncate text-xs text-white/55">{job.service}</div>
        </div>
        <div className="shrink-0 text-right">
          <div className="text-sm font-semibold tabular-nums">{job.value != null ? gbp(job.value) : <span className="text-white/35">no £</span>}</div>
          <Pencil size={11} className="ml-auto mt-1 text-white/30" />
        </div>
      </button>
      <div className="mt-2 flex flex-wrap gap-1">
        <span className="pill !py-0 text-[10px]">{job.source}</span>
        {job.date && <span className="pill !py-0 text-[10px]"><CalendarClock size={10} /> {shortDate(job.date)}</span>}
        {due && <span className="pill !py-0 text-[10px] !border-amber-300/50 text-amber-200"><BellRing size={10} /> chase today</span>}
      </div>
      <div className="mt-2.5 flex items-center gap-1">
        <button className="btn !px-1.5 !py-1" disabled={idx <= 0} onClick={() => move(JOB_FLOW[idx - 1])} aria-label="Move back">
          <ChevronLeft size={13} />
        </button>
        {idx < JOB_FLOW.length - 1 && (
          <button className="btn btn-primary flex-1 !py-1 text-[11px]" onClick={() => move(JOB_FLOW[idx + 1])}>
            {JOB_FLOW[idx + 1]} <ChevronRight size={12} />
          </button>
        )}
        {msg && (
          <button className="btn !px-1.5 !py-1" onClick={copy} title={msg.label} aria-label={msg.label}>
            <Copy size={13} />
          </button>
        )}
        {(job.stage === "Enquiry" || job.stage === "Quoted") && (
          <button className="btn !px-1.5 !py-1" onClick={() => move("Lost")} title="Mark lost" aria-label="Mark lost">
            <X size={13} />
          </button>
        )}
      </div>
    </div>
  );
}

export function Jobs() {
  const { jobs, setJobStage, updateJob, notify } = useHub();
  const now = useNow(60_000);
  const today = londonISODate(now);
  const stats = useMemo(() => jobStats(jobs, today), [jobs, today]);
  const [editing, setEditing] = useState<Job | "new" | null>(null);
  const [show, setShow] = useState<"board" | "lost">("board");

  const lost = jobs.filter((j) => j.stage === "Lost");
  const columns = JOB_FLOW.map((stage) => ({
    stage,
    items: jobs
      .filter((j) => j.stage === stage)
      .sort((a, b) => (a.followUp ?? "9").localeCompare(b.followUp ?? "9") || (a.date ?? "9").localeCompare(b.date ?? "9")),
  }));

  return (
    <div className="space-y-5">
      <PageHeader
        title="Jobs"
        subtitle={(TEMPLATE_MODE ? "" : "Handy Van Services: ") + "every enquiry from first message to review."}
        right={
          <button className="btn btn-primary" onClick={() => setEditing("new")}>
            <Plus size={14} /> New enquiry
          </button>
        }
      />

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Kpi icon={<Inbox size={13} />} label="Enquiries" value={String(stats.enquiries)} sub={"Pay week " + shortDate(stats.week[0]) + " – " + shortDate(stats.week[6])} />
        <Kpi icon={<PoundSterling size={13} />} label="Booked this week" value={gbp(stats.bookedValue)} sub={stats.bookedCount + " job" + (stats.bookedCount === 1 ? "" : "s") + " · " + gbp(stats.doneValue) + " done"} />
        <Kpi icon={<BellRing size={13} />} label="Chase today" value={String(stats.followUpsDue)} sub={gbp(stats.openValue) + " in open quotes"} alert={stats.followUpsDue > 0} />
        <Kpi icon={<Trophy size={13} />} label="Win rate" value={stats.winRate === null ? "–" : stats.winRate + "%"} sub="Booked ÷ (booked + lost), all time" />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <Segmented
          options={[
            { id: "board", label: "Pipeline", count: jobs.length - lost.length },
            { id: "lost", label: "Lost", count: lost.length },
          ]}
          value={show}
          onChange={setShow}
        />
        <p className="text-xs text-white/45">Tip: type <code className="rounded bg-white/10 px-1 font-mono">job Sarah sofa</code> in the command bar to log an enquiry in one go.</p>
      </div>

      {jobs.length === 0 && (
        <Glass className="p-6 text-center">
          <Truck size={28} className="mx-auto text-accent" />
          <h3 className="mt-2 text-lg font-semibold">No jobs yet</h3>
          <p className="mx-auto mt-1 max-w-md text-sm text-white/55">
            Log every enquiry the moment it comes in: Instagram, WhatsApp, Google or a phone call. In a few weeks this shows which channel actually books work.
          </p>
          <button className="btn btn-primary mt-4" onClick={() => setEditing("new")}><Plus size={14} /> Log the first enquiry</button>
        </Glass>
      )}

      {jobs.length > 0 && show === "board" && (
        <div className="-mx-4 flex snap-x gap-3 overflow-x-auto px-4 pb-3 md:mx-0 md:px-0 2xl:grid 2xl:grid-cols-5 2xl:overflow-visible">
          {columns.map(({ stage, items }) => (
            <section key={stage} className="w-[78vw] max-w-[260px] shrink-0 snap-start md:w-[240px] 2xl:w-auto 2xl:max-w-none" aria-label={stage}>
              <div className="mb-2 flex items-center justify-between px-1">
                <h2 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-white/75">
                  <span className={cx("h-2 w-2 rounded-full", STAGE_TONE[stage])} /> {stage}
                </h2>
                <span className="text-[11px] tabular-nums text-white/45">{items.length}{items.some((j) => j.value) ? " · " + gbp(items.reduce((s, j) => s + (j.value ?? 0), 0)) : ""}</span>
              </div>
              <div className="min-h-[120px] space-y-2 rounded-[20px] border border-dashed border-white/[0.07] p-2">
                {items.map((j) => <JobCard key={j.id} job={j} today={today} onEdit={() => setEditing(j)} />)}
                {items.length === 0 && <p className="px-1 py-6 text-center text-[11px] text-white/35">{STAGE_HINT[stage]}</p>}
              </div>
            </section>
          ))}
        </div>
      )}

      {show === "lost" && (
        <Glass className="p-4">
          {lost.length === 0 && <p className="text-sm text-white/50">Nothing lost yet.</p>}
          <ul className="divide-y divide-white/[0.06]">
            {lost.map((j) => (
              <li key={j.id} className="flex items-center justify-between gap-3 py-2 text-sm">
                <button className="min-w-0 text-left" onClick={() => setEditing(j)}>
                  <span className="font-medium">{j.customer}</span> <span className="text-white/50">· {j.service} · {j.source}</span>
                  {j.notes && <span className="block truncate text-xs text-white/40">{j.notes}</span>}
                </button>
                <button
                  className="btn !py-1 text-[11px]"
                  onClick={() => {
                    setJobStage(j.id, "Quoted");
                    // Lost cleared the chase date; give the reopened quote one so it shows in "Chase today".
                    updateJob(j.id, { followUp: shiftYmd(today, 1) });
                    notify(j.customer + " back in Quoted, chase tomorrow");
                  }}
                >
                  Reopen
                </button>
              </li>
            ))}
          </ul>
        </Glass>
      )}

      {stats.bySource.length > 0 && (
        <Glass className="p-5">
          <SectionTitle icon={<Trophy size={15} />} title="Where bookings come from" hint="All time. Put more effort into whatever books, not whatever gets likes." />
          <div className="flex flex-wrap gap-2">
            {stats.bySource.map((s) => (
              <span key={s.source} className="pill text-xs">
                {s.source} <b className="tabular-nums text-white">{s.won}</b>
                <span className="text-white/45">/ {s.count}</span>
              </span>
            ))}
          </div>
        </Glass>
      )}

      {editing && <JobForm job={editing === "new" ? undefined : editing} onClose={() => setEditing(null)} />}
    </div>
  );
}
