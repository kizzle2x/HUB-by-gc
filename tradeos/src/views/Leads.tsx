import { ArrowRightCircle, Flame, Globe, Instagram, MapPin, Search, Send, Users } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Chip, Glass, PageHeader, Stat } from "../components/ui";
import type { Tone } from "../components/ui";
import { gbp, timeAgo } from "../lib/format";
import { useStore } from "../state/Store";
import type { LeadSource, Urgency } from "../types";

const SOURCE_ICON: Record<LeadSource, LucideIcon> = { "Instagram DM": Instagram, "Website Form": Globe, Google: Search, Referral: Users };
const URGENCY_TONE: Record<Urgency, Tone> = { Hot: "bad", Warm: "warn", Cold: "info" };

export function Leads() {
  const { data, stats, sendQuote, moveStage } = useStore();
  return (
    <div className="space-y-5">
      <PageHeader title="New Leads" subtitle="Every enquiry in one place. Quote the hot ones first." />
      <div className="grid grid-cols-3 gap-3">
        <Stat label="New today" value={String(stats.newLeads)} sub="waiting for a reply" />
        <Stat label="Pipeline" value={gbp(stats.pipeline)} sub={data.leads.length + " open leads"} tone="accent" />
        <Stat label="Hot leads" value={String(stats.hotLeads)} sub="reply within the hour" tone="bad" />
      </div>
      {data.leads.length === 0 && <Glass className="p-8 text-center text-sm text-white/55">No open leads - everything has been quoted. Nice work.</Glass>}
      <div className="grid gap-3 lg:grid-cols-2">
        {data.leads.map((l) => {
          const SrcIcon = SOURCE_ICON[l.source];
          const canMove = l.stage !== "Site Visit";
          return (
            <Glass key={l.id} className="p-5" hover>
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="truncate text-base font-semibold">{l.client}</div>
                  <div className="mt-0.5 text-sm text-white/65">{l.job}</div>
                </div>
                <div className="shrink-0 text-right">
                  <div className="text-xl font-semibold tabular-nums">{gbp(l.value)}</div>
                  <div className="text-[11px] text-white/40">est. value</div>
                </div>
              </div>
              <div className="mt-3 flex flex-wrap items-center gap-1.5">
                <Chip tone={URGENCY_TONE[l.urgency]}>{l.urgency === "Hot" && <Flame size={11} />}{l.urgency}</Chip>
                <Chip><SrcIcon size={11} /> {l.source}</Chip>
                <Chip><MapPin size={11} /> {l.postcode}</Chip>
                <Chip tone="accent">{l.stage}</Chip>
                <span className="ml-auto text-[11px] text-white/40">{timeAgo(l.received)}</span>
              </div>
              <div className="mt-4 flex gap-2">
                <button className="btn btn-primary flex-1 !py-2" onClick={() => sendQuote(l.id)}><Send size={13} /> Send Quote</button>
                <button className="btn flex-1 !py-2" onClick={() => moveStage(l.id)} disabled={!canMove}>
                  <ArrowRightCircle size={13} /> {canMove ? "Move Stage" : "Ready to quote"}
                </button>
              </div>
            </Glass>
          );
        })}
      </div>
    </div>
  );
}
