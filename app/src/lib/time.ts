import { useEffect, useState } from "react";

const TZ = "Europe/London";

function parts(d: Date): Record<string, string> {
  const fmt = new Intl.DateTimeFormat("en-GB", {
    timeZone: TZ,
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  });
  const out: Record<string, string> = {};
  fmt.formatToParts(d).forEach((p) => {
    out[p.type] = p.value;
  });
  return out;
}

export function greeting(d: Date): string {
  const h = parseInt(parts(d).hour, 10) % 24;
  if (h < 5) return "Burning the midnight oil";
  if (h < 12) return "Good morning";
  if (h < 18) return "Good afternoon";
  return "Good evening";
}

export function formatClock(d: Date): string {
  const p = parts(d);
  return p.hour + ":" + p.minute + ":" + p.second;
}

export function formatDateLong(d: Date): string {
  const p = parts(d);
  return p.weekday + ", " + p.day + " " + p.month + " " + p.year;
}

export function londonISODate(d: Date): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: TZ }).format(d);
}

export function formatElapsed(totalSec: number): string {
  const s = Math.max(0, Math.floor(totalSec));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = s % 60;
  return h + "h " + String(m).padStart(2, "0") + "m " + String(sec).padStart(2, "0") + "s";
}

export function formatShort(totalSec: number): string {
  const s = Math.max(0, Math.floor(totalSec));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  return h + "h " + String(m).padStart(2, "0") + "m";
}

function addDays(ymd: string, n: number): string {
  const [y, m, d] = ymd.split("-").map((x) => parseInt(x, 10));
  const dt = new Date(Date.UTC(y, m - 1, d, 12));
  dt.setUTCDate(dt.getUTCDate() + n);
  return dt.toISOString().slice(0, 10);
}

/** Shift a YYYY-MM-DD date by n days. */
export function shiftYmd(ymd: string, n: number): string {
  return addDays(ymd, n);
}

/** Kiz's pay week: Sunday to Saturday. Returns the 7 YYYY-MM-DD dates containing ymd. */
export function payWeek(ymd: string): string[] {
  const [y, m, d] = ymd.split("-").map((x) => parseInt(x, 10));
  const dow = new Date(Date.UTC(y, m - 1, d, 12)).getUTCDay();
  const start = addDays(ymd, -dow);
  return Array.from({ length: 7 }, (_, i) => addDays(start, i));
}

export interface Weekend {
  sat: string;
  sun: string;
  current: boolean;
}

/** The current (Sat/Sun) or next Saturday-Sunday pair in Europe/London. */
export function weekendDates(d: Date): Weekend {
  const ymd = londonISODate(d);
  const [y, m, day] = ymd.split("-").map((x) => parseInt(x, 10));
  const dow = new Date(Date.UTC(y, m - 1, day, 12)).getUTCDay();
  if (dow === 6) return { sat: ymd, sun: addDays(ymd, 1), current: true };
  if (dow === 0) return { sat: addDays(ymd, -1), sun: ymd, current: true };
  const sat = addDays(ymd, 6 - dow);
  return { sat, sun: addDays(sat, 1), current: false };
}

export function useNow(intervalMs = 1000): Date {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), intervalMs);
    return () => window.clearInterval(id);
  }, [intervalMs]);
  return now;
}
