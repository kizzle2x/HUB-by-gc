/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: { 950: "#05060f", 900: "#0a0c1c", 800: "#10132b" },
      },
      fontFamily: {
        sans: ["Inter", "SF Pro Display", "ui-sans-serif", "system-ui", "-apple-system", "Segoe UI", "Roboto", "sans-serif"],
        mono: ["JetBrains Mono", "ui-monospace", "SFMono-Regular", "Menlo", "Consolas", "monospace"],
      },
      boxShadow: {
        glass: "0 8px 32px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.22), inset 0 -1px 0 rgba(255,255,255,0.04)",
        lift: "0 18px 48px rgba(0,0,0,0.45), 0 0 0 1px rgba(167,139,250,0.12), inset 0 1px 0 rgba(255,255,255,0.3)",
        glow: "0 0 24px rgba(167,139,250,0.35)",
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
