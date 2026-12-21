import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Security: the dev server only serves app/ and memory/ (for usage.json + approvals.json),
// never the rest of the repo (.git, docs, other notes). It listens on this PC only;
// `npm run dev:phone` opts in to LAN access for the iPhone on the same Wi-Fi.
export default defineConfig({
  plugins: [react()],
  server: { port: 5173, open: false, fs: { allow: [".", "../memory"] } },
});
