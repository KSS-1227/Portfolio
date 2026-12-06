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
        // Warm Off Black & Deep Charcoal Palette (Shopify Editions / Lusion / Apple)
        background: "#0F0F10",
        surface: "#161618",
        surfaceLight: "#1D1D20",
        surfaceElevated: "#25252A",
        surfaceBorder: "rgba(232, 230, 223, 0.08)",
        surfaceBorderHover: "rgba(232, 230, 223, 0.16)",

        // Warm Editorial Typography
        textMain: "#F5F5F7",
        textSecondary: "#E8E6DF",
        textMuted: "#8E8D8A",
        textSubtle: "#5A5956",

        // Restrained Luxury Accent Palette (Chocolate / Copper, Sand, Sage)
        accent: "#C87D55",
        secondary: "#D6C7B2",
        copper: {
          DEFAULT: "#C87D55",
          light: "#D8936E",
          dark: "#A35E38",
          subtle: "rgba(200, 125, 85, 0.15)",
        },
        sage: {
          DEFAULT: "#7D9D8B",
          light: "#97B4A4",
          dark: "#5A7767",
          subtle: "rgba(125, 157, 139, 0.15)",
        },
        forest: {
          DEFAULT: "#1E2B24",
          light: "#2A3A31",
        },
        sand: {
          DEFAULT: "#D6C7B2",
          light: "#E5D9C7",
          subtle: "rgba(214, 199, 178, 0.15)",
        },
        silver: {
          DEFAULT: "#B0B0B0",
          light: "#D0D0D0",
        },
      },
      fontFamily: {
        sans: [
          "-apple-system",
          "BlinkMacSystemFont",
          "SF Pro Display",
          "SF Pro Text",
          "Inter",
          "system-ui",
          "sans-serif",
        ],
        serif: ["Editorial New", "Georgia", "Cambria", "Times New Roman", "serif"],
        mono: [
          "SF Mono",
          "JetBrains Mono",
          "Menlo",
          "Monaco",
          "Consolas",
          "monospace",
        ],
      },
      boxShadow: {
        editorial: "0 20px 40px -15px rgba(0, 0, 0, 0.7)",
        tactile: "0 10px 30px -10px rgba(0, 0, 0, 0.5), 0 1px 3px 0 rgba(255, 255, 255, 0.05) inset",
        copperGlow: "0 15px 35px -10px rgba(200, 125, 85, 0.25)",
        subtleGlow: "0 20px 50px -15px rgba(214, 199, 178, 0.1)",
        "glow-cyan": "0 0 24px rgba(0, 229, 255, 0.45)",
      },
      animation: {
        "float-gentle": "floatGentle 7s ease-in-out infinite",
        "breathe": "breathe 8s ease-in-out infinite",
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
      },
      keyframes: {
        floatGentle: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-6px)" },
        },
        breathe: {
          "0%, 100%": { opacity: "0.85", transform: "scale(1)" },
          "50%": { opacity: "1", transform: "scale(1.015)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
