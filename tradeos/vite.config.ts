import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Port 5174 so TradeOS never clashes with the HUB app (5173). host: true = reachable from a phone on the same Wi-Fi.
export default defineConfig({
  plugins: [react()],
  server: { host: true, port: 5174, open: false },
  preview: { host: true, port: 5174 },
});
