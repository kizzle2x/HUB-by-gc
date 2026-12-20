export function gbp(n: number): string {
  return "£" + Math.round(n).toLocaleString("en-GB");
}

/** ISO date (YYYY-MM-DD) offset by n days from today (local time). */
export function isoOffset(days: number): string {
  const d = new Date();
  d.setDate(d.getDate() + days);
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return d.getFullYear() + "-" + m + "-" + day;
}

/** A date "n days ago" that never crosses into the previous month (keeps "paid this month" honest in the demo). */
export function recentThisMonth(daysAgo: number): string {
  const dom = new Date().getDate();
  return isoOffset(-Math.min(daysAgo, Math.max(0, dom - 1)));
}

export function thisMonthPrefix(): string {
  return isoOffset(0).slice(0, 7);
}

export function shortDate(iso: string): string {
  const d = new Date(iso.length === 10 ? iso + "T12:00:00" : iso);
  return d.toLocaleDateString("en-GB", { day: "numeric", month: "short" });
}

export function timeAgo(iso: string): string {
  const mins = Math.max(0, Math.round((Date.now() - new Date(iso).getTime()) / 60000));
  if (mins < 1) return "just now";
  if (mins < 60) return mins + " min ago";
  const hrs = Math.round(mins / 60);
  if (hrs < 24) return hrs + "h ago";
  return Math.round(hrs / 24) + "d ago";
}

export function greeting(): string {
  const h = new Date().getHours();
  return h < 12 ? "Good morning" : h < 18 ? "Good afternoon" : "Good evening";
}

export function firstName(full: string): string {
  return full.trim().split(/\s+/)[0] || "there";
}

export function fill(template: string, vars: Record<string, string>): string {
  return template.replace(/\{\{(\w+)\}\}/g, (_m, k: string) => vars[k] ?? "");
}
