import { BellRing, BadgeCheck } from "lucide-react";
import { Chip, Glass, PageHeader, Stat } from "../components/ui";
import type { Tone } from "../components/ui";
import { gbp, shortDate } from "../lib/format";
import { useStore } from "../state/Store";
import type { InvoiceStatus } from "../types";

const TONE: Record<InvoiceStatus, Tone> = { Paid: "good", Sent: "info", Overdue: "bad" };

export function Invoices() {
  const { data, stats, markPaid, remindInvoice } = useStore();
  return (
    <div className="space-y-5">
      <PageHeader title="Invoices Paid" subtitle="Cash in, cash owed, cash late. Chase it in one tap." />
      <div className="grid grid-cols-3 gap-3">
        <Stat label="Paid this month" value={gbp(stats.paidThisMonth)} tone="good" />
        <Stat label="Outstanding" value={gbp(stats.outstanding)} sub="sent, not yet due" tone="warn" />
        <Stat label="Overdue" value={gbp(stats.overdue)} sub={stats.overdueCount + " invoice" + (stats.overdueCount === 1 ? "" : "s")} tone="bad" />
      </div>
      <Glass className="divide-y divide-white/[0.06] overflow-hidden !rounded-[22px]">
        {data.invoices.map((i) => (
          <div key={i.id} className="flex flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center">
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-semibold">{i.client}</span>
                <Chip tone={TONE[i.status]}>{i.status}</Chip>
              </div>
              <div className="mt-0.5 text-xs text-white/50">
                {i.id} - {i.job} - issued {shortDate(i.issued)} - {i.status === "Paid" && i.paid ? "paid " + shortDate(i.paid) : "due " + shortDate(i.due)}
              </div>
            </div>
            <div className="text-xl font-semibold tabular-nums">{gbp(i.amount)}</div>
            <div className="flex gap-2">
              <button className="btn btn-primary" onClick={() => markPaid(i.id)} disabled={i.status === "Paid"}><BadgeCheck size={13} /> Mark Paid</button>
              <button className="btn" onClick={() => remindInvoice(i.id)} disabled={i.status === "Paid"}><BellRing size={13} /> Send Reminder</button>
            </div>
          </div>
        ))}
      </Glass>
    </div>
  );
}
