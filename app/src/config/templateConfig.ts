import type { ViewId } from "../types";

/**
 * Every personal setting of the hub in one place (Grok's brief, prompts/for-claude.md §2C).
 *
 * Kiz's own hub:      npm run dev            (TEMPLATE_MODE = false)
 * Buyer-ready copy:   npm run build:template (TEMPLATE_MODE = true)
 *
 * In template mode the build uses generic demo data (data/templateSeed.ts), hides the views
 * that only make sense for Kiz, and never bundles memory/*.json. Vite replaces
 * import.meta.env.MODE ("vite build --mode template") at build time, so the personal branches are dropped
 * from the template bundle entirely (checked by grepping dist/ after the build).
 */
// One switch only: the build mode. vite.config.ts uses the same check to swap the data files,
// so the screens and the bundled data can never disagree.
export const TEMPLATE_MODE = import.meta.env.MODE === "template";

export type AccentId = "pink" | "green" | "ice";

export interface TemplateConfig {
  appName: string;
  tagline: string;
  ownerName: string;
  northStar: string;
  defaultAccent: AccentId;
  enabledModules: ViewId[];
  currency: string;
  timezone: string;
  /** Default pay for one worked day in the Calendar (the owner can change it in the app). */
  dayRate: number;
  /** localStorage namespace, so a template copy never reads the owner's saved data. */
  storagePrefix: string;
}

const KIZ: TemplateConfig = {
  appName: "Kiz AI",
  tagline: "HQ",
  ownerName: "Kiz",
  northStar: "Making money",
  defaultAccent: "pink",
  enabledModules: ["command", "jobs", "todo", "calendar", "approvals", "goals", "projects", "memory", "plugins", "agents"],
  currency: "GBP",
  timezone: "Europe/London",
  dayRate: 185,
  storagePrefix: "hubbygc.v1.",
};

const TEMPLATE: TemplateConfig = {
  appName: "HQ",
  tagline: "Your business, one screen",
  ownerName: "You",
  northStar: "Grow the business",
  defaultAccent: "ice",
  enabledModules: ["command", "jobs", "todo", "calendar", "projects"],
  currency: "GBP",
  timezone: "Europe/London",
  dayRate: 150,
  storagePrefix: "hq.template.v1.",
};

export const CONFIG: TemplateConfig = TEMPLATE_MODE ? TEMPLATE : KIZ;

export const isEnabled = (id: ViewId): boolean => CONFIG.enabledModules.includes(id);
