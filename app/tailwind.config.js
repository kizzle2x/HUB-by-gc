/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: { 950: "#030305", 900: "#06070A", 800: "#0d0e13" },
        accent: "rgb(var(--accent-rgb) / <alpha-value>)",
      },
      fontFamily: {
        sans: ["-apple-system", "BlinkMacSystemFont", "SF Pro Display", "SF Pro Text", "system-ui", "Inter", "Segoe UI", "sans-serif"],
        mono: ["JetBrains Mono", "ui-monospace", "SFMono-Regular", "Menlo", "Consolas", "monospace"],
      },
      boxShadow: {
        glass: "inset 0 1px 0 rgba(255,255,255,0.14), 0 24px 60px -18px rgba(0,0,0,0.8), 0 4px 14px rgba(0,0,0,0.35)",
        lift: "inset 0 1px 0 rgba(255,255,255,0.18), 0 30px 70px -18px rgba(0,0,0,0.9), 0 6px 18px rgba(0,0,0,0.45)",
        glow: "inset 0 1px 0 rgba(255,255,255,0.18), 0 0 26px var(--accent-glow)",
      },
      keyframes: {
        floaty: {
          "0%, 100%": { transform: "translate3d(0,0,0) scale(1)" },
          "50%": { transform: "translate3d(30px,-40px,0) scale(1.08)" },
        },
        dash: { to: { strokeDashoffset: "-24" } },
        pulseGlow: {
          "0%, 100%": { boxShadow: "0 0 14px rgba(250,204,21,0.25)" },
          "50%": { boxShadow: "0 0 30px rgba(250,204,21,0.55)" },
        },
        rise: {
          from: { opacity: "0", transform: "translateY(8px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        floaty: "floaty 18s ease-in-out infinite",
        "floaty-slow": "floaty 26s ease-in-out infinite reverse",
        dash: "dash 1.2s linear infinite",
        "pulse-glow": "pulseGlow 3s ease-in-out infinite",
        rise: "rise 0.35s ease-out both",
      },
    },
  },
  plugins: [],
};
