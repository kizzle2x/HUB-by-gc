import { BellRing, CheckCircle2 } from "lucide-react";
import { Chip, Glass, PageHeader, Stat } from "../components/ui";
import type { Tone } from "../components/ui";
import { gbp, shortDate } from "../lib/format";
import { useStore } from "../state/Store";
import type { QuoteStatus } from "../types";

const TONE: Record<QuoteStatus, Tone> = { Viewed: "info", "Awaiting Reply": "warn", Accepted: "good", Expired: "bad" };

export function Quotes() {
  const { data, stats, convertQuote, followUpQuote } = useStore();
  const accepted = data.quotes.filter((q) => q.status === "Accepted").reduce((s, q) => s + q.amount, 0);
  return (
    <div className="space-y-5">
      <PageHeader title="Quotes Sent" subtitle="Know who has opened your quote and chase the ones gone quiet." />
      <div className="grid grid-cols-3 gap-3">
        <Stat label="Open quotes" value={String(stats.quotesOpen)} sub="viewed or awaiting reply" />
        <Stat label="Open value" value={gbp(stats.quotesValue)} tone="accent" />
        <Stat label="Won" value={gbp(accepted)} sub="accepted quotes" tone="good" />
      </div>
      <div className="space-y-3">
        {data.quotes.map((q) => {
          const done = q.status === "Accepted";
          return (
            <Glass key={q.id} className="p-5" hover>
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-base font-semibold">{q.client}</span>
                    <Chip tone={TONE[q.status]}>{q.status}</Chip>
                  </div>
                  <div className="mt-0.5 text-sm text-white/65">{q.job} - {q.postcode}</div>
                  <div className="mt-2 text-xs text-white/45">Sent {shortDate(q.sent)} - {q.depositPct}% deposit ({gbp((q.amount * q.depositPct) / 100)})</div>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-semibold tabular-nums">{gbp(q.amount)}</div>
                  <div className="text-[11px] text-white/40">quote total</div>
                </div>
              </div>
              <div className="mt-4 flex flex-col gap-2 sm:flex-row">
                <button className="btn btn-primary flex-1 !py-2" onClick={() => convertQuote(q.id)} disabled={!!q.jobId}>
                  <CheckCircle2 size={13} /> {q.jobId ? "Converted to Job" : "Approve & Convert to Job"}
                </button>
                <button className="btn flex-1 !py-2" onClick={() => followUpQuote(q.id)} disabled={done}>
                  <BellRing size={13} /> Trigger Follow-Up
                </button>
              </div>
            </Glass>
          );
        })}
      </div>
    </div>
  );
}
