import { Droplets, HardHat, TreePine, Zap, Home } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { AccentId, Brand, TradeType } from "../types";

export const ACCENTS: Array<{ id: AccentId; label: string; color: string }> = [
  { id: "pink", label: "Neon Pink", color: "#FF2D78" },
  { id: "green", label: "Tactical Green", color: "#00E676" },
  { id: "ice", label: "Stealth Ice", color: "#38BDF8" },
  { id: "amber", label: "Construction Amber", color: "#FFB020" },
];

export const TRADE_ICON: Record<TradeType, LucideIcon> = {
  Builders: HardHat,
  Roofers: Home,
  Electricians: Zap,
  Landscapers: TreePine,
  Plumbers: Droplets,
};

export const DEFAULT_BRAND: Brand = {
  company: "Northgate Building Co",
  trade: "Builders",
  owner: "Dave Mitchell",
  accent: "pink",
};

export function isAccent(v: unknown): v is AccentId {
  return v === "pink" || v === "green" || v === "ice" || v === "amber";
}

export function sanitizeBrand(raw: Partial<Brand> | null): Brand {
  const b = raw ?? {};
  const trades: TradeType[] = ["Builders", "Roofers", "Electricians", "Landscapers", "Plumbers"];
  return {
    company: typeof b.company === "string" && b.company.trim() ? b.company : DEFAULT_BRAND.company,
    trade: trades.includes(b.trade as TradeType) ? (b.trade as TradeType) : DEFAULT_BRAND.trade,
    owner: typeof b.owner === "string" && b.owner.trim() ? b.owner : DEFAULT_BRAND.owner,
    accent: isAccent(b.accent) ? b.accent : DEFAULT_BRAND.accent,
  };
}

export function applyAccent(a: AccentId): void {
  document.documentElement.dataset.accent = a;
}
