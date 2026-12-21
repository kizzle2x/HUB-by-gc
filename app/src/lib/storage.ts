import { useEffect, useState } from "react";
import type { Dispatch, SetStateAction } from "react";
import { CONFIG } from "../config/templateConfig";

export const STORAGE_PREFIX = CONFIG.storagePrefix;

/**
 * Cheap guard against stale or hand-edited storage: a list must still be a list, an object
 * an object, a number a number. Anything else falls back to the default instead of crashing
 * the app on .map/.filter (one bad key used to white-screen the whole hub).
 */
function sameShape(value: unknown, initial: unknown): boolean {
  if (Array.isArray(initial)) return Array.isArray(value);
  if (initial !== null && typeof initial === "object") return value !== null && typeof value === "object" && !Array.isArray(value);
  if (initial === null || initial === undefined) return true;
  return typeof value === typeof initial;
}

export function useLocalStorage<T>(key: string, initial: T): [T, Dispatch<SetStateAction<T>>] {
  const fullKey = STORAGE_PREFIX + key;
  const [value, setValue] = useState<T>(() => {
    try {
      const raw = window.localStorage.getItem(fullKey);
      if (raw !== null) {
        const parsed: unknown = JSON.parse(raw);
        if (sameShape(parsed, initial)) return parsed as T;
      }
    } catch {
      /* ignore corrupt storage */
    }
    return initial;
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(fullKey, JSON.stringify(value));
    } catch {
      /* storage full or blocked */
    }
  }, [fullKey, value]);

  return [value, setValue];
}

export function clearHubStorage(): void {
  const keys: string[] = [];
  for (let i = 0; i < window.localStorage.length; i++) {
    const k = window.localStorage.key(i);
    if (k && k.startsWith(STORAGE_PREFIX)) keys.push(k);
  }
  keys.forEach((k) => window.localStorage.removeItem(k));
}
