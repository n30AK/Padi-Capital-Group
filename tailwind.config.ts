import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./data/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        forest: {
          DEFAULT: "#12372b",
          deep: "#09251d",
          soft: "#1c4939",
        },
        moss: "#55755f",

        rice: "#f5f1e8",
        cream: "#fbfaf6",
        gold: {
          DEFAULT: "#c5a56a",
          light: "#e2cea6",
          deep: "#86692f",
        },
        ink: "#18251f",
        mist: "#e8ece7",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["var(--font-manrope)", "Manrope", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      maxWidth: {
        container: "1280px",
        wide: "1440px",
      },
      boxShadow: {
        card: "0 24px 70px -32px rgba(9, 37, 29, 0.28)",
        float: "0 20px 50px -20px rgba(9, 37, 29, 0.24)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(18px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "soft-pulse": {
          "0%, 100%": { opacity: "0.45" },
          "50%": { opacity: "1" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.8s ease-out both",
        "soft-pulse": "soft-pulse 3s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
