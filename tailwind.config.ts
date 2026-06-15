import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg:      "#07071a",
        surface: "#0e0e24",
        card:    "#13132e",
        border:  "#1f1f45",
        hi:      "#2a2a5a",
        green:   "#00e5a0",
        amber:   "#f59e0b",
        danger:  "#ff4466",
        blue:    "#38bdf8",
        purple:  "#a78bfa",
        purpleD: "#7c3aed",
        muted:   "#64748b",
        dim:     "#2d3748",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
      backgroundImage: {
        "grad-purple": "linear-gradient(90deg, #7c3aed, #38bdf8)",
        "grad-green":  "linear-gradient(90deg, #00e5a0, #38bdf8)",
        "grad-card":   "linear-gradient(135deg, #13132e, #1a1a3e)",
        "grad-hero":   "linear-gradient(170deg, #0c0c26, #0a1220)",
      },
      animation: {
        "fade-in": "fadeIn 0.3s ease",
        "slide-up": "slideUp 0.3s ease",
        pulse2: "pulse 1.5s infinite",
      },
      keyframes: {
        fadeIn:  { from: { opacity: "0" }, to: { opacity: "1" } },
        slideUp: { from: { transform: "translateY(20px)", opacity: "0" }, to: { transform: "translateY(0)", opacity: "1" } },
      },
    },
  },
  plugins: [],
};

export default config;
