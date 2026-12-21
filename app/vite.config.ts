import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { fileURLToPath } from "node:url";
import type { Plugin } from "vite";

const here = (p: string) => fileURLToPath(new URL(p, import.meta.url));

// Words that must never appear in the buyer-ready template. The template build fails if any do.
const PERSONAL = ["Kiz", "kizzle", "Handy Van", "HVS", "Grok", "HUB-by-gc", "TradeOS", "07449", "vovan", "OnlyFans"];

function leakGuard(): Plugin {
  return {
    name: "template-leak-guard",
    generateBundle(_opts, bundle) {
      for (const [file, out] of Object.entries(bundle)) {
        const text = out.type === "chunk" ? out.code : typeof out.source === "string" ? out.source : "";
        const hit = PERSONAL.find((w) => text.includes(w));
        if (hit) this.error(`Template build contains personal text "${hit}" in ${file}. Nothing was written.`);
      }
    },
  };
}

// Security: the dev server only serves app/ and memory/ (for usage.json + approvals.json),
// never the rest of the repo (.git, docs, other notes). It listens on this PC only;
// `npm run dev:phone` opts in to LAN access for the iPhone on the same Wi-Fi.
//
// Template mode (`npm run build:template`): the three personal data sources are swapped for
// generic demo files at resolve time, so Kiz's seed tasks, notes, approvals and usage are never
// even read into the buyer-ready bundle. tsconfig.json "paths" points tsc at the real files.
export default defineConfig(({ mode }) => {
  const template = mode === "template";
  return {
    plugins: [
      react(),
      ...(template ? [leakGuard()] : []),
      // index.html <title>: the owner's hub vs the buyer-ready template.
      { name: "app-title", transformIndexHtml: (html: string) => html.replace("%APP_TITLE%", template ? "HQ" : "Kiz AI HQ") },
    ],
    resolve: {
      alias: {
        "@seed": here(template ? "./src/data/templateSeed.ts" : "./src/data/seedData.ts"),
        "@memory/approvals.json": here(template ? "./src/data/template-approvals.json" : "../memory/approvals.json"),
        "@memory/usage.json": here(template ? "./src/data/template-usage.json" : "../memory/usage.json"),
      },
    },
    server: { port: 5173, open: false, fs: { allow: [".", "../memory"] } },
  };
});
