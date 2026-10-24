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
        // Ivory Slate Academic Color Palette
        "ivory-base": "#FDFBF7",
        "ivory-surface": "#F5F6F5",
        "deep-forest": "#2C3E35",
        "teal-slate": "#253538",
        "primary-slate": "#606B70",
        "sage-accent": "#8DA891",
        "alert-rose": "#D97777",
        "sage-light": "rgba(141, 168, 145, 0.15)",
        "rose-light": "rgba(217, 119, 119, 0.15)",
        "slate-border": "rgba(96, 107, 112, 0.20)",
        "slate-light": "rgba(96, 107, 112, 0.08)",
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Playfair Display", "Merriweather", "serif"],
        sans: ["var(--font-sans)", "Inter", "Plus Jakarta Sans", "sans-serif"],
        mono: ["var(--font-mono)", "JetBrains Mono", "monospace"],
      },
      boxShadow: {
        "book-dual": "0 24px 48px -12px rgba(37, 53, 56, 0.14), 0 0 1px rgba(96, 107, 112, 0.25)",
        "book-page": "0 10px 25px -5px rgba(37, 53, 56, 0.10)",
        "card-subtle": "0 1px 3px rgba(37, 53, 56, 0.04), 0 1px 2px rgba(37, 53, 56, 0.03)",
        "modal-elevated": "0 25px 60px -15px rgba(37, 53, 56, 0.25)",
      },
    },
  },
  plugins: [],
};

export default config;
