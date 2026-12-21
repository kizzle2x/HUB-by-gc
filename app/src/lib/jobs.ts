import type { Job, JobService, JobSource, JobStage } from "../types";
import { payWeek } from "./time";

export const JOB_SERVICES: JobService[] = ["Removal", "Single item", "Collection", "Flat-pack", "Carpentry", "Move + build", "Other"];
export const JOB_SOURCES: JobSource[] = ["Instagram", "Google", "Facebook", "WhatsApp", "Website", "Referral", "Partner", "Repeat", "Other"];

/** Stages that mean the customer said yes. */
export const WON: JobStage[] = ["Booked", "Done", "Reviewed"];

export function isWon(j: Job): boolean {
  return WON.includes(j.stage);
}

export function isOpen(j: Job): boolean {
  return j.stage === "Enquiry" || j.stage === "Quoted";
}

/** YYYY-MM-DD (Europe/London) the job was created. */
export function createdYmd(j: Job): string {
  const d = new Date(j.createdAt);
  if (Number.isNaN(d.getTime())) return ""; // bad/hand-edited data must not crash the Command Center
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/London" }).format(d);
}

export interface JobStats {
  week: string[];
  enquiries: number;
  bookedCount: number;
  bookedValue: number;
  doneValue: number;
  openValue: number;
  followUpsDue: number;
  winRate: number | null;
  bySource: Array<{ source: JobSource; count: number; won: number }>;
}

/** Numbers for the pay week (Sunday–Saturday) containing `today`. */
export function jobStats(jobs: Job[], today: string): JobStats {
  const week = payWeek(today);
  const inWeek = (d: string | null) => !!d && d >= week[0] && d <= week[6];

  const enquiries = jobs.filter((j) => inWeek(createdYmd(j))).length;
  // Booked this week = jobs that are won and happen (job date) this week; undated won jobs count by when they were booked.
  const wonThisWeek = jobs.filter((j) => isWon(j) && inWeek(j.date ?? j.stageAt));
  const bookedValue = wonThisWeek.reduce((s, j) => s + (j.value ?? 0), 0);
  const doneValue = wonThisWeek.filter((j) => j.stage !== "Booked").reduce((s, j) => s + (j.value ?? 0), 0);
  const openValue = jobs.filter(isOpen).reduce((s, j) => s + (j.value ?? 0), 0);
  const followUpsDue = jobs.filter((j) => isOpen(j) && j.followUp !== null && j.followUp <= today).length;

  const decided = jobs.filter((j) => isWon(j) || j.stage === "Lost");
  const winRate = decided.length ? Math.round((decided.filter(isWon).length / decided.length) * 100) : null;

  const map = new Map<JobSource, { count: number; won: number }>();
  jobs.forEach((j) => {
    const e = map.get(j.source) ?? { count: 0, won: 0 };
    e.count += 1;
    if (isWon(j)) e.won += 1;
    map.set(j.source, e);
  });
  const bySource = [...map.entries()].map(([source, v]) => ({ source, ...v })).sort((a, b) => b.won - a.won || b.count - a.count);

  return { week, enquiries, bookedCount: wonThisWeek.length, bookedValue, doneValue, openValue, followUpsDue, winRate, bySource };
}

export function gbp(n: number): string {
  return "£" + (Number.isInteger(n) ? n.toLocaleString("en-GB") : n.toLocaleString("en-GB", { minimumFractionDigits: 2, maximumFractionDigits: 2 }));
}

/* Ready-to-send messages (from the HVS Instagram plan). Kiz sends them himself. */
export function messageFor(j: Job, stage: JobStage): { label: string; text: string } | null {
  const name = j.customer || "there";
  const job = j.service === "Other" ? "the job" : j.service.toLowerCase();
  const when = j.date ? " on " + new Intl.DateTimeFormat("en-GB", { weekday: "short", day: "numeric", month: "short", timeZone: "UTC" }).format(new Date(j.date + "T12:00:00Z")) : "";
  switch (stage) {
    case "Enquiry":
      return {
        label: "Copy first reply",
        text: `Hi ${name}, thanks for getting in touch! Can you send me a few photos of the items or the job, plus the pickup and drop-off postcodes and the date you're after? I'll get you a price today.`,
      };
    case "Quoted":
      return {
        label: "Copy follow-up",
        text: `Hi ${name}, just checking you got my quote for the ${job}${when}${j.value ? " (£" + j.value + ")" : ""}. I've still got the slot free if you'd like it.`,
      };
    case "Done":
      return {
        label: "Copy review request",
        text: `Thanks again today, ${name}! If you were happy, a quick Google review would really help a small family business: [your Google review link]`,
      };
    default:
      return null;
  }
}
