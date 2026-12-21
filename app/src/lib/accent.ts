import { useEffect } from "react";
import { STORAGE_PREFIX, useLocalStorage } from "./storage";
import { CONFIG } from "../config/templateConfig";

export type Accent = "pink" | "green" | "ice";

export const ACCENTS: Array<{ id: Accent; label: string; color: string }> = [
  { id: "pink", label: "Neon Pink", color: "#FF2D78" },
  { id: "green", label: "Tactical Green", color: "#00E676" },
  { id: "ice", label: "Stealth Ice", color: "#38BDF8" },
];

function isAccent(v: unknown): v is Accent {
  return v === "pink" || v === "green" || v === "ice";
}

export function applyAccent(a: Accent): void {
  document.documentElement.dataset.accent = a;
}

/** Call once before first render so there is no colour flash. */
export function initAccent(): void {
  try {
    const raw = window.localStorage.getItem(STORAGE_PREFIX + "accent");
    const v: unknown = raw ? JSON.parse(raw) : CONFIG.defaultAccent;
    applyAccent(isAccent(v) ? v : CONFIG.defaultAccent);
  } catch {
    applyAccent(CONFIG.defaultAccent);
  }
}

export function useAccent(): [Accent, (a: Accent) => void] {
  const [accent, setAccent] = useLocalStorage<Accent>("accent", CONFIG.defaultAccent);
  const safe: Accent = isAccent(accent) ? accent : CONFIG.defaultAccent;
  useEffect(() => applyAccent(safe), [safe]);
  return [safe, setAccent];
}
