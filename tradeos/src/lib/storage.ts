import { useEffect, useState } from "react";
import type { Dispatch, SetStateAction } from "react";

export const STORAGE_PREFIX = "tradeos.v1.";

export function readStored<T>(key: string): T | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_PREFIX + key);
    return raw !== null ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}

export function useLocalStorage<T>(key: string, initial: () => T): [T, Dispatch<SetStateAction<T>>] {
  const fullKey = STORAGE_PREFIX + key;
  const [value, setValue] = useState<T>(() => readStored<T>(key) ?? initial());

  useEffect(() => {
    try {
      window.localStorage.setItem(fullKey, JSON.stringify(value));
    } catch {
      /* storage full or blocked */
    }
  }, [fullKey, value]);

  return [value, setValue];
}

export function clearTradeosStorage(): void {
  const keys: string[] = [];
  for (let i = 0; i < window.localStorage.length; i++) {
    const k = window.localStorage.key(i);
    if (k && k.startsWith(STORAGE_PREFIX)) keys.push(k);
  }
  keys.forEach((k) => window.localStorage.removeItem(k));
}
