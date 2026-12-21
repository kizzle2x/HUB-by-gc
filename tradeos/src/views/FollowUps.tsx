import { useState } from "react";
import { Mail, MessageCircle, MessageSquare, Pencil, Radio } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Chip, Glass, PageHeader, Toggle } from "../components/ui";
import type { Tone } from "../components/ui";
import { timeAgo } from "../lib/format";
import { useStore } from "../state/Store";
import type { Channel } from "../types";

const CH_ICON: Record<Channel, LucideIcon> = { SMS: MessageSquare, WhatsApp: MessageCircle, Email: Mail };
const CH_TONE: Record<Channel, Tone> = { SMS: "info", WhatsApp: "good", Email: "warn" };

export function FollowUps() {
  const { data, toggleAutomation, setTemplate, renderTemplate } = useStore();
  const [editing, setEditing] = useState<string | null>(null);
  return (
    <div className="space-y-5">
      <PageHeader title="Auto Follow-Ups" subtitle="Never lose a job to a slow reply again. These run on their own." />
      <div className="grid gap-5 lg:grid-cols-5">
        <div className="space-y-3 lg:col-span-3">
          {data.automations.map((a) => {
            const Icon = CH_ICON[a.channel];
            const preview = renderTemplate(a.template, { client: "Sam", job: "kitchen refit", amount: "£6,800" });
            return (
              <Glass key={a.id} className="p-5" hover>
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="text-base font-semibold">{a.name}</div>
                    <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-white/50">
                      <Chip tone={CH_TONE[a.channel]}><Icon size={11} /> {a.channel}</Chip>
                      <span>{a.trigger}</span>
                    </div>
                  </div>
                  <Toggle on={a.enabled} onChange={() => toggleAutomation(a.id)} label={"Toggle " + a.name} />
                </div>
                <div className={a.enabled ? "mt-4" : "mt-4 opacity-45"}>
                  {editing === a.id ? (
                    <textarea className="input min-h-[96px]" value={a.template} onChange={(e) => setTemplate(a.id, e.target.value)} aria-label={"Edit template for " + a.name} />
                  ) : (
                    <div className="max-w-[92%] rounded-2xl rounded-bl-md border border-white/[0.08] bg-white/[0.07] px-3.5 py-2.5 text-sm leading-relaxed text-white/85">{preview}</div>
                  )}
                </div>
                <div className="mt-3 flex items-center justify-between text-[11px] text-white/40">
                  <span>{editing === a.id ? "Use {{client}} {{owner}} {{company}} {{job}} {{amount}}" : "Preview with sample client"}</span>
                  <button className="btn !py-1" onClick={() => setEditing(editing === a.id ? null : a.id)}><Pencil size={11} /> {editing === a.id ? "Done" : "Edit message"}</button>
                </div>
              </Glass>
            );
          })}
        </div>
        <section className="lg:col-span-2">
          <h2 className="mb-3 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-white/80"><Radio size={15} className="text-accent" /> Live activity</h2>
          <Glass className="divide-y divide-white/[0.06] overflow-hidden !rounded-[22px]">
            {data.log.map((e) => {
              const Icon = CH_ICON[e.channel];
              return (
                <div key={e.id} className="flex items-start gap-3 px-4 py-3">
                  <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-accent/15 text-accent"><Icon size={13} /></span>
                  <div className="min-w-0 flex-1">
                    <div className="text-sm leading-snug">{e.text}</div>
                    <div className="mt-0.5 text-[11px] text-white/40">{e.channel} - {e.auto ? "automatic" : "manual"} - {timeAgo(e.at)}</div>
                  </div>
                </div>
              );
            })}
          </Glass>
        </section>
      </div>
    </div>
  );
}
