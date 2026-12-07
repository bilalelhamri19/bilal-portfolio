import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    screens: {
      xs: "400px",
      sm: "640px",
      md: "768px",
      lg: "1024px",
      xl: "1280px",
      "2xl": "1536px",
    },
    extend: {
      colors: {
        border: "rgb(var(--border-color) / <alpha-value>)",
        input: "rgb(var(--border-color) / <alpha-value>)",
        ring: "rgb(var(--primary-color) / <alpha-value>)",
        background: "rgb(var(--bg-color) / <alpha-value>)",
        foreground: "rgb(var(--fg-color) / <alpha-value>)",
        surface: {
          DEFAULT: "rgb(var(--surface-color) / <alpha-value>)",
          elevated: "rgb(var(--surface-elevated) / <alpha-value>)",
        },
        primary: {
          DEFAULT: "rgb(var(--primary-color) / <alpha-value>)",
          foreground: "#FFFFFF",
        },
        secondary: {
          DEFAULT: "rgb(var(--secondary-color) / <alpha-value>)",
          foreground: "#FFFFFF",
        },
        accent: {
          DEFAULT: "rgb(var(--accent-color) / <alpha-value>)",
          foreground: "#FFFFFF",
        },
        muted: {
          DEFAULT: "rgb(var(--muted-color) / <alpha-value>)",
          foreground: "rgb(var(--fg-color) / <alpha-value>)",
        },
        card: "rgb(var(--surface-color) / <alpha-value>)",
        bgdark: "rgb(var(--bg-color) / <alpha-value>)",
        destructive: {
          DEFAULT: "#EF4444",
          foreground: "#FFFFFF",
        },
        popover: {
          DEFAULT: "rgb(var(--surface-color) / <alpha-value>)",
          foreground: "rgb(var(--fg-color) / <alpha-value>)",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)"],
        display: ["var(--font-display)"],
        mono: ["var(--font-mono)"],
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      animation: {
        "gradient-x": "gradient-x 12s ease infinite",
        "shimmer": "shimmer 2.5s linear infinite",
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
      },
      keyframes: {
        "gradient-x": {
          "0%, 100%": {
            "background-position": "0% 50%",
          },
          "50%": {
            "background-position": "100% 50%",
          },
        },
        "shimmer": {
          "0%": { "background-position": "-1000px 0" },
          "100%": { "background-position": "1000px 0" },
        },
      },
      backgroundImage: {
        "grid-pattern":
          "linear-gradient(to right, rgb(var(--grid-color) / 0.06) 1px, transparent 1px), linear-gradient(to bottom, rgb(var(--grid-color) / 0.06) 1px, transparent 1px)",
        "shimmer-pattern":
          "linear-gradient(90deg, transparent, rgba(255,255,255,0.14), transparent)",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
