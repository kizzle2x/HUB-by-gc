import { useState } from "react";
import { Check, Copy, ExternalLink, Radar } from "lucide-react";
import { Glass, PageHeader, SectionTitle, cx } from "../components/ui";
import { useHub } from "../state/HubContext";
import type { Plugin, PluginStatus } from "../types";

const STATUSES: PluginStatus[] = ["Recommended", "Installed", "Skip"];
const STATUS_ACTIVE: Record<PluginStatus, string> = {
  Recommended: "border-violet-300/50 bg-violet-400/30 text-white",
  Installed: "border-emerald-300/50 bg-emerald-400/30 text-white",
  Skip: "border-slate-300/40 bg-slate-400/25 text-white",
};

async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const ta = document.createElement("textarea");
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(ta);
    return ok;
  }
}

function PluginCard({ plugin, rank }: { plugin: Plugin; rank?: number }) {
  const { pluginStatus, setPluginStatus, notify } = useHub();
  const [copied, setCopied] = useState(false);
  const status = pluginStatus[plugin.id] ?? "Recommended";

  const copy = async () => {
    const ok = await copyText(plugin.install);
    setCopied(ok);
    notify(ok ? "Copied: " + plugin.install : "Copy failed, select the text manually");
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Glass hover className={cx("flex flex-col p-5", status === "Skip" && "opacity-55")}>
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          {rank !== undefined && (
            <div className="flex h-9 w-9 items-center justify-center rounded-2xl border border-amber-300/40 bg-amber-300/20 text-sm font-bold text-amber-100">{rank}</div>
          )}
          <div>
            <div className="text-lg font-semibold leading-tight">{plugin.name}</div>
            <div className="text-[11px] text-white/45">{plugin.by}{plugin.installs ? " - " + plugin.installs : ""}</div>
          </div>
        </div>
        <a href={plugin.link} target="_blank" rel="noreferrer" className="btn !px-2.5" aria-label={"Open " + plugin.name + " page"}>
          <ExternalLink size={12} />
        </a>
      </div>

      <div className="mt-3 text-[11px] font-semibold uppercase tracking-wider text-white/40">What it does</div>
      <p className="text-[13px] leading-relaxed text-white/70">{plugin.what}</p>
      <div className="mt-3 text-[11px] font-semibold uppercase tracking-wider text-amber-200/70">Revenue / speed ROI</div>
      <p className="text-[13px] leading-relaxed text-white/70">{plugin.roi}</p>

      <div className="mt-4 flex items-center gap-2 rounded-2xl border border-white/10 bg-black/30 p-2 pl-3">
        <code className="min-w-0 flex-1 overflow-x-auto whitespace-nowrap font-mono text-xs text-cyan-100">{plugin.install}</code>
        <button className="btn btn-primary shrink-0" onClick={copy}>
          {copied ? <><Check size={12} /> Copied</> : <><Copy size={12} /> Copy</>}
        </button>
      </div>

      <div className="mt-3 flex gap-1.5">
        {STATUSES.map((s) => (
          <button
            key={s}
            onClick={() => setPluginStatus(plugin.id, s)}
            className={cx("pill flex-1 justify-center", status === s && STATUS_ACTIVE[s])}
          >
            {s}
          </button>
        ))}
      </div>
    </Glass>
  );
}

export function PluginRadar() {
  const { plugins, pluginStatus } = useHub();
  const top = plugins.filter((p) => p.tier === "top5");
  const next = plugins.filter((p) => p.tier === "next");
  const count = (s: PluginStatus) => plugins.filter((p) => (pluginStatus[p.id] ?? "Recommended") === s).length;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Plugin Radar"
        subtitle="Best Claude Code plugins and MCP servers for making money. Baseline 2026-12-19, refreshed every 3 days (next ~22 Dec)."
        right={
          <a className="btn" href="https://github.com/kizzle2x/HUB-by-gc/blob/main/docs/plugin-research.md" target="_blank" rel="noreferrer">
            <ExternalLink size={12} /> Full report
          </a>
        }
      />

      <div className="flex flex-wrap gap-2">
        {STATUSES.map((s) => (
          <span key={s} className="pill">{s} <b className="text-white">{count(s)}</b></span>
        ))}
        <span className="pill"><Radar size={12} /> Run installs inside Claude Code on your PC</span>
      </div>

      <section>
        <SectionTitle title="Top 5: Install First" hint="Chosen for shipping the HUB UI and getting paid" />
        <div className="grid gap-4 lg:grid-cols-2">
          {top.map((p, i) => <PluginCard key={p.id} plugin={p} rank={i + 1} />)}
        </div>
      </section>

      <section>
        <SectionTitle title="Next Wave" hint="Right after the starter pack" />
        <div className="grid gap-4 lg:grid-cols-2 xl:grid-cols-3">
          {next.map((p) => <PluginCard key={p.id} plugin={p} />)}
        </div>
      </section>
    </div>
  );
}
