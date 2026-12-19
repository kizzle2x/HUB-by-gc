import { useState } from "react";
import type { FormEvent } from "react";
import { Bot, Brain, GitCommitHorizontal, Pin, Plus, Search, Sparkles, Trash2 } from "lucide-react";
import { Glass, Modal, PageHeader, SectionTitle, cx } from "../components/ui";
import { useHub } from "../state/HubContext";
import type { MemoryEntry, MemoryKind } from "../types";

type Filter = "all" | "fact" | "decision" | "grok" | "claude";
const FILTERS: Array<{ id: Filter; label: string }> = [
  { id: "all", label: "All" },
  { id: "fact", label: "Facts" },
  { id: "decision", label: "Decisions" },
  { id: "grok", label: "Grok" },
  { id: "claude", label: "Claude" },
];

function AddMemory({ onClose }: { onClose: () => void }) {
  const { addMemory, notify } = useHub();
  const [kind, setKind] = useState<MemoryKind>("fact");
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    addMemory({ kind, title, body });
    notify("Memory captured");
    onClose();
  };
  return (
    <Modal title="Add memory" onClose={onClose}>
      <form onSubmit={submit} className="space-y-3">
        <div>
          <label className="label" htmlFor="mm-kind">Type</label>
          <select id="mm-kind" className="input" value={kind} onChange={(e) => setKind(e.target.value as MemoryKind)}>
            <option value="fact">Fact</option>
            <option value="decision">Decision</option>
            <option value="grok">Grok Bot handoff</option>
            <option value="claude">Claude handoff</option>
          </select>
        </div>
        <div>
          <label className="label" htmlFor="mm-title">Title</label>
          <input id="mm-title" className="input" autoFocus value={title} onChange={(e) => setTitle(e.target.value)} />
        </div>
        <div>
          <label className="label" htmlFor="mm-body">Details</label>
          <textarea id="mm-body" className="input min-h-[100px]" value={body} onChange={(e) => setBody(e.target.value)} />
        </div>
        <p className="text-[11px] text-white/45">Saved in this browser only. To share it with Grok Bot and Claude, also add it to the matching file in memory/ and commit. Never store secrets here.</p>
        <div className="flex justify-end gap-2">
          <button type="button" className="btn" onClick={onClose}>Cancel</button>
          <button type="submit" className="btn btn-primary" disabled={!title.trim()}>Save memory</button>
        </div>
      </form>
    </Modal>
  );
}

function Delete({ entry }: { entry: MemoryEntry }) {
  const { deleteMemory } = useHub();
  if (!entry.custom) return null;
  return (
    <button className="btn btn-danger ml-auto !px-2 !py-0.5" onClick={() => deleteMemory(entry.id)} aria-label="Delete memory">
      <Trash2 size={11} />
    </button>
  );
}

function FeedColumn({ title, tone, entries, icon }: { title: string; tone: string; entries: MemoryEntry[]; icon: JSX.Element }) {
  return (
    <div>
      <div className={cx("mb-3 flex items-center gap-2 text-sm font-semibold", tone)}>{icon} {title}</div>
      <div className="space-y-3">
        {entries.length === 0 && <Glass className="p-4 text-sm text-white/50">Nothing matches.</Glass>}
        {entries.map((e) => (
          <Glass key={e.id} hover className="p-4">
            <div className="flex items-center gap-2 text-[11px] text-white/45">
              <GitCommitHorizontal size={12} /> {e.date} - {e.source}
              <Delete entry={e} />
            </div>
            <div className="mt-1 text-sm font-semibold leading-snug">{e.title}</div>
            <p className="mt-1.5 text-[13px] leading-relaxed text-white/65">{e.body}</p>
          </Glass>
        ))}
      </div>
    </div>
  );
}

export function MemoryVault() {
  const { memories } = useHub();
  const [filter, setFilter] = useState<Filter>("all");
  const [query, setQuery] = useState("");
  const [adding, setAdding] = useState(false);
  const [openPin, setOpenPin] = useState<string | null>("f-north");

  const q = query.trim().toLowerCase();
  const matches = (m: MemoryEntry) => !q || m.title.toLowerCase().includes(q) || m.body.toLowerCase().includes(q);
  const all = memories.filter(matches);
  const pinned = all.filter((m) => m.pinned);
  const facts = all.filter((m) => m.kind === "fact");
  const decisions = all.filter((m) => m.kind === "decision").sort((a, b) => b.date.localeCompare(a.date));
  const grok = all.filter((m) => m.kind === "grok");
  const claude = all.filter((m) => m.kind === "claude");

  const showPinned = filter === "all" || filter === "fact";
  const showFacts = filter === "fact";
  const showDecisions = filter === "all" || filter === "decision";
  const showGrok = filter === "all" || filter === "grok";
  const showClaude = filter === "all" || filter === "claude";
  const openEntry = pinned.find((p) => p.id === openPin);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Memory Vault"
        subtitle="What Grok Bot and Claude both remember. Snapshot of memory/*.md from 2026-12-19, plus anything you add here."
        right={
          <button className="btn btn-primary !px-4 !py-2" onClick={() => setAdding(true)}>
            <Plus size={14} /> Add Memory
          </button>
        }
      />

      <div className="flex flex-wrap items-center gap-3">
        <div className="relative min-w-[220px] flex-1">
          <Search size={15} className="pointer-events-none absolute left-4 top-1/2 z-10 -translate-y-1/2 text-white/45" />
          <input className="input !rounded-full pl-10" placeholder="Search memory..." value={query} onChange={(e) => setQuery(e.target.value)} aria-label="Search memory" />
        </div>
        <div className="flex flex-wrap gap-2">
          {FILTERS.map((f) => (
            <button key={f.id} onClick={() => setFilter(f.id)} className={cx("pill", filter === f.id && "pill-active")}>
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {showPinned && pinned.length > 0 && (
        <section>
          <SectionTitle icon={<Pin size={14} />} title="Pinned North Star & Core Facts" />
          <div className="flex flex-wrap gap-2.5">
            {pinned.map((p) => {
              const star = p.id === "f-north";
              return (
                <button
                  key={p.id}
                  onClick={() => setOpenPin(openPin === p.id ? null : p.id)}
                  className={cx(
                    "inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium backdrop-blur-xl transition hover:-translate-y-0.5",
                    star
                      ? "animate-pulse-glow border-amber-300/50 bg-amber-300/20 text-amber-50"
                      : "border-violet-300/30 bg-violet-400/15 text-white shadow-[0_0_20px_rgba(167,139,250,0.25)]",
                    openPin === p.id && "ring-2 ring-white/30",
                  )}
                >
                  {star ? <Sparkles size={14} /> : <Brain size={14} />} {p.title}
                </button>
              );
            })}
          </div>
          {openEntry && (
            <Glass strong className="mt-3 animate-rise p-4 text-sm leading-relaxed text-white/75">
              {openEntry.body}
              <div className="mt-2 text-[11px] text-white/40">{openEntry.source} - {openEntry.date}</div>
            </Glass>
          )}
        </section>
      )}

      {showFacts && (
        <section>
          <SectionTitle icon={<Brain size={14} />} title="All Facts" hint="memory/FACTS.md" />
          <div className="grid gap-3 md:grid-cols-2">
            {facts.map((f) => (
              <Glass key={f.id} hover className="p-4">
                <div className="flex items-center gap-2 text-[11px] text-white/45">{f.pinned && <Pin size={11} />} {f.date} - {f.source}<Delete entry={f} /></div>
                <div className="mt-1 text-sm font-semibold">{f.title}</div>
                <p className="mt-1.5 text-[13px] leading-relaxed text-white/65">{f.body}</p>
              </Glass>
            ))}
            {facts.length === 0 && <Glass className="p-4 text-sm text-white/50">Nothing matches.</Glass>}
          </div>
        </section>
      )}

      {showDecisions && (
        <section>
          <SectionTitle icon={<GitCommitHorizontal size={14} />} title="Decisions Timeline" hint="Locked in. Neither agent undoes these without Kiz. memory/DECISIONS.md" />
          <div className="relative ml-3 border-l border-white/15 pl-6">
            {decisions.length === 0 && <div className="text-sm text-white/50">Nothing matches.</div>}
            {decisions.map((d) => (
              <div key={d.id} className="relative mb-4 animate-rise">
                <span className="absolute -left-[31px] top-5 h-3 w-3 rounded-full border border-violet-200/60 bg-violet-400 shadow-[0_0_12px_rgba(167,139,250,0.9)]" />
                <Glass hover className="p-4">
                  <div className="flex flex-wrap items-center gap-2 text-[11px] text-white/45">
                    <span className="pill !py-0.5 text-[10px]">{d.date}</span>
                    {d.owner && <span>Owner: {d.owner}</span>}
                    <Delete entry={d} />
                  </div>
                  <div className="mt-1.5 text-sm font-semibold leading-snug">{d.title}</div>
                  <p className="mt-1 text-[13px] leading-relaxed text-white/65">Why: {d.body}</p>
                </Glass>
              </div>
            ))}
          </div>
        </section>
      )}

      {(showGrok || showClaude) && (
        <section>
          <SectionTitle icon={<Bot size={14} />} title="Live Handoff Feed" hint="Grok Bot and Claude write to separate logs so there are never merge conflicts" />
          <div className={cx("grid gap-5", showGrok && showClaude && "lg:grid-cols-2")}>
            {showGrok && <FeedColumn title="Grok Bot - log-grok.md" tone="text-cyan-200" entries={grok} icon={<Bot size={15} />} />}
            {showClaude && <FeedColumn title="Claude - log-claude.md" tone="text-pink-200" entries={claude} icon={<Sparkles size={15} />} />}
          </div>
        </section>
      )}

      {adding && <AddMemory onClose={() => setAdding(false)} />}
    </div>
  );
}
