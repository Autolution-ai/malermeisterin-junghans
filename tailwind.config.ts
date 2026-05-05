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
        cream: "oklch(97% 0.012 80 / <alpha-value>)",
        sand: "oklch(89% 0.025 75 / <alpha-value>)",
        slate: "oklch(28% 0.025 240 / <alpha-value>)",
        gold: "oklch(72% 0.12 78 / <alpha-value>)",
        "gold-light": "oklch(88% 0.07 78 / <alpha-value>)",
        muted: "oklch(55% 0.015 240 / <alpha-value>)",
      },
      fontFamily: {
        serif: ["var(--font-playfair)", "Georgia", "serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      container: {
        center: true,
        padding: {
          DEFAULT: "1.5rem",
          md: "2rem",
          lg: "3rem",
        },
      },
    },
  },
  plugins: [],
};

export default config;
