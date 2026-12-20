import { useState } from "react";
import { Check, Download, History, Plus, RotateCcw, ShieldCheck, Trash2, Undo2, X } from "lucide-react";
import { Glass, PageHeader, SectionTitle, Toggle, cx } from "../components/ui";
import { useApprovals } from "../state/ApprovalsContext";
import { useHub } from "../state/HubContext";

export function ApprovalsView() {
  const { items, pending, log, policy, decide, undo, setRequires, addRule, removeRule, exportFile, reset } = useApprovals();
  const { notify } = useHub();
  const [newRule, setNewRule] = useState("");
  const [newRequires, setNewRequires] = useState(true);
  const decided = items.filter((i) => i.status !== "pending");
  const rules = [
    ...policy.requireApprovalFor.map((r) => ({ rule: r, requires: true })),
    ...policy.autoAllowed.map((r) => ({ rule: r, requires: false })),
  ];

  const download = () => {
    const blob = new Blob([exportFile()], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "approvals.json";
    a.click();
    URL.revokeObjectURL(url);
    notify("Exported approvals.json - commit it to memory/ to sync the agents");
  };

  return (
    <div className="space-y-5">
      <PageHeader
        title="Approvals"
        subtitle="Anything Grok Bot or Claude needs your sign-off on lands here. Tap Yes or No."
        right={
          <div className="flex flex-wrap gap-2">
            <button className="btn" onClick={download}>
              <Download size={13} /> Export approvals.json
            </button>
            <button
              className="btn btn-danger"
              onClick={() => {
                reset();
                notify("Approvals reset to memory/approvals.json");
              }}
            >
              <RotateCcw size={13} /> Reset
            </button>
          </div>
        }
      />

      <div className="grid gap-5 lg:grid-cols-3">
        <div className="space-y-5 lg:col-span-2">
          <section>
            <SectionTitle
              icon={<ShieldCheck size={15} className="text-accent" />}
              title="Pending verification"
              hint={pending.length === 0 ? "Nothing waiting. You're clear." : pending.length + " waiting for your decision"}
            />
            <div className="space-y-3">
              {pending.length === 0 && <Glass className="p-5 text-sm text-white/55">All clear - no pending approvals.</Glass>}
              {pending.map((it) => (
                <Glass key={it.id} className="p-5" hover>
                  <div className="mb-2 flex flex-wrap items-center gap-2">
                    <span className="pill pill-active">{it.category}</span>
                    {it.example && <span className="pill !border-amber-300/30 !bg-amber-300/10 !text-amber-100">Example</span>}
                    <span className="text-xs text-white/45">
                      from {it.requestedBy} - {it.createdAt}
                    </span>
                  </div>
                  <h3 className="text-base font-semibold">{it.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-white/60">{it.detail}</p>
                  <div className="mt-4 flex gap-2">
                    <button
                      className="btn btn-primary flex-1 !py-2.5 !text-sm"
                      onClick={() => {
                        decide(it.id, "approved");
                        notify("Approved: " + it.title);
                      }}
                    >
                      <Check size={15} /> Approve (Yes)
                    </button>
                    <button
                      className="btn btn-danger flex-1 !py-2.5 !text-sm"
                      onClick={() => {
                        decide(it.id, "rejected");
                        notify("Rejected: " + it.title);
                      }}
                    >
                      <X size={15} /> Reject (No)
                    </button>
                  </div>
                </Glass>
              ))}
            </div>
          </section>

          <section>
            <SectionTitle icon={<History size={15} className="text-accent" />} title="Decision log" hint={log.length + " decisions saved on this device"} />
            <Glass className="divide-y divide-white/[0.06] overflow-hidden !rounded-[22px]">
              {log.length === 0 && <div className="p-4 text-sm text-white/45">No decisions yet.</div>}
              {log.map((e) => (
                <div key={e.itemId + e.at} className="flex items-center gap-3 px-4 py-3">
                  <span
                    className={cx(
                      "flex h-7 w-7 shrink-0 items-center justify-center rounded-full",
                      e.decision === "approved" ? "bg-emerald-400/20 text-emerald-300" : "bg-rose-400/20 text-rose-300",
                    )}
                  >
                    {e.decision === "approved" ? <Check size={14} /> : <X size={14} />}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-sm font-medium">{e.title}</div>
                    <div className="text-xs text-white/45">
                      {e.decision === "approved" ? "Approved" : "Rejected"} - {e.at}
                    </div>
                  </div>
                  {decided.some((d) => d.id === e.itemId) && (
                    <button className="btn !px-2.5" onClick={() => undo(e.itemId)} aria-label="Undo decision">
                      <Undo2 size={12} /> Undo
                    </button>
                  )}
                </div>
              ))}
            </Glass>
          </section>
        </div>

        <section>
          <SectionTitle title="What needs verification" hint="Flip a switch: ON = ask me first, OFF = auto-allowed." />
          <Glass className="divide-y divide-white/[0.06] overflow-hidden !rounded-[22px]">
            {rules.map((r) => (
              <div key={r.rule} className="flex items-center gap-3 px-4 py-3">
                <div className="min-w-0 flex-1">
                  <div className="text-sm leading-snug">{r.rule}</div>
                  <div className={cx("text-[11px] font-semibold uppercase tracking-wider", r.requires ? "text-accent" : "text-emerald-300/80")}>
                    {r.requires ? "Needs my approval" : "Auto-allowed"}
                  </div>
                </div>
                <Toggle on={r.requires} onChange={(v) => setRequires(r.rule, v)} label={"Require approval: " + r.rule} />
                <button className="text-white/30 transition hover:text-rose-300" onClick={() => removeRule(r.rule)} aria-label="Remove rule">
                  <Trash2 size={14} />
                </button>
              </div>
            ))}
            <form
              className="space-y-2 p-4"
              onSubmit={(e) => {
                e.preventDefault();
                addRule(newRule, newRequires);
                setNewRule("");
              }}
            >
              <label className="label" htmlFor="new-rule">
                Add a rule
              </label>
              <input id="new-rule" className="input" placeholder="e.g. Posting to Instagram" value={newRule} onChange={(e) => setNewRule(e.target.value)} />
              <div className="flex items-center justify-between gap-2">
                <label className="flex items-center gap-2 text-xs text-white/60">
                  <Toggle small on={newRequires} onChange={setNewRequires} label="New rule needs approval" /> Needs approval
                </label>
                <button type="submit" className="btn btn-primary" disabled={!newRule.trim()}>
                  <Plus size={13} /> Add
                </button>
              </div>
            </form>
          </Glass>
        </section>
      </div>
    </div>
  );
}
