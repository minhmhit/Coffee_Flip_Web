import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "espresso-dark": "#1b110b",
        "espresso-base": "#1c120c",
        "espresso-surface": "#261912",
        "espresso-container": "#281d17",
        "espresso-container-high": "#332721",
        "espresso-container-highest": "#3f322b",
        "espresso-border": "rgba(251, 191, 36, 0.15)",
        "cream-text": "#f3ded4",
        "cream-muted": "#d3c5ac",
        "gold-primary": "#fbbf24",
        "gold-light": "#ffe1a7",
        "cyan-neon": "#4cd7f6",
        "cyan-deep": "#03b5d3",
        "emerald-clean": "#71fdbf",
        "emerald-deep": "#50e0a5",
        "ruby-alert": "#f87171",
        "ruby-deep": "#ffb4ab",
      },
      fontFamily: {
        sans: ["var(--font-plus-jakarta)", "Plus Jakarta Sans", "sans-serif"],
        body: ["var(--font-inter)", "Inter", "sans-serif"],
        mono: ["var(--font-jetbrains-mono)", "JetBrains Mono", "monospace"],
      },
      boxShadow: {
        "book-dual": "0 32px 64px -12px rgba(0, 0, 0, 0.75), 0 0 40px rgba(245, 158, 11, 0.05)",
        "book-page": "0 15px 30px -5px rgba(0, 0, 0, 0.6), 0 0 20px rgba(251, 191, 36, 0.08)",
        "gold-glow": "0 0 25px rgba(251, 191, 36, 0.25)",
        "cyan-glow": "0 0 25px rgba(76, 215, 246, 0.25)",
        "emerald-glow": "0 0 25px rgba(113, 253, 191, 0.25)",
      },
      backgroundImage: {
        "radial-nebula": "radial-gradient(circle at 50% 20%, #2b1810 0%, #1b110b 60%, #0e0906 100%)",
        "gold-foil": "linear-gradient(135deg, #ffe1a7 0%, #fbbf24 50%, #f9bd22 100%)",
        "spine-gradient": "linear-gradient(to right, rgba(0,0,0,0.55), rgba(0,0,0,0.05) 8%, rgba(0,0,0,0.05) 92%, rgba(0,0,0,0.55))",
      },
    },
  },
  plugins: [],
};

export default config;
