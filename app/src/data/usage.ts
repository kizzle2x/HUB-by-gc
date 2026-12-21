// "@memory/usage.json" is memory/usage.json, or an empty file in template builds (vite.config.ts).
import usageJson from "@memory/usage.json";

/* Single source of truth: memory/usage.json (shared with Claude and Grok Bot).
 * Vite bundles it at build time; in dev, vite.config.ts allows reading the repo root. */

export interface BotShare {
  name: string;
  sharePct: number;
}

export interface GrokUsage {
  plan: string;
  weeklyUsedPct: number;
  weeklyNote: string;
  grokBotShareOfLimitPct: number;
  resetsAt: string;
  onDemandCredits: string;
  updatedAt: string;
  botBreakdown: BotShare[];
}

export interface ClaudeUsage {
  status: string;
  plan: string;
  sessionUsedPct: number | null;
  /** When the 5-hour window resets (optional; older files lack it). */
  sessionResetsAt?: string | null;
  weeklyUsedPct: number | null;
  /** When the weekly limit resets. */
  resetsAt: string | null;
  updatedAt: string | null;
  source?: string;
  syncHint: string;
}

/** "2026-12-20 01:17 GMT" -> epoch ms (GMT/UTC/BST aware); 0 when unknown. */
export function snapshotMs(raw: string | null): number {
  if (!raw) return 0;
  const m = /^(\d{4})-(\d{2})-(\d{2}) (\d{2}):(\d{2}) ?(\w+)?$/.exec(raw);
  if (!m) return 0;
  const offsetH = m[6] === "BST" ? 1 : 0;
  return Date.UTC(+m[1], +m[2] - 1, +m[3], +m[4] - offsetH, +m[5]);
}

export interface UsageFile {
  schema: number;
  grok: GrokUsage;
  claude: ClaudeUsage;
}

export const USAGE = usageJson as UsageFile;

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** "2026-12-20 00:10 GMT" -> "Dec 20, 00:10 GMT" (falls back to the raw string). */
export function formatSnapshot(raw: string | null): string {
  if (!raw) return "never";
  const m = /^(\d{4})-(\d{2})-(\d{2}) (\d{2}:\d{2}) ?(\w+)?$/.exec(raw);
  if (!m) return raw;
  return MONTHS[parseInt(m[2], 10) - 1] + " " + parseInt(m[3], 10) + ", " + m[4] + (m[5] ? " " + m[5] : "");
}

/** "Tue, Dec 22 at 12:44 GMT" -> "Tue Dec 22, 12:44 GMT". */
export function formatReset(raw: string | null): string {
  if (!raw) return "unknown";
  const m = /^(\w+), (\w+ \d+) at (.+)$/.exec(raw);
  return m ? m[1] + " " + m[2] + ", " + m[3] : raw;
}

export function pct(n: number): string {
  return (Number.isInteger(n) ? String(n) : n.toFixed(1)) + "%";
}
