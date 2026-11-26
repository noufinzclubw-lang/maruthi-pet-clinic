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
        background: "#FFFFFF",
        surface: "#F7F7F5",
        "surface-subtle": "#FAFAF9",
        border: "#E8E8E6",
        "border-subtle": "#F0F0EE",
        text: {
          main: "#111111",
          body: "#555555",
          muted: "#767676",
          subtle: "#999999",
        },
        sage: {
          50: "#F4F7F5",
          100: "#E6ECE9",
          200: "#CAD7D0",
          300: "#9DB6AA",
          400: "#6C8F80",
          500: "#447062",
          DEFAULT: "#2F5D50", // Brand Deep Sage Green
          600: "#2F5D50",
          700: "#24493F",
          800: "#1A362E",
          900: "#10231E",
        },
      },
      fontFamily: {
        serif: ["var(--font-heading)", "Playfair Display", "Cormorant Garamond", "serif"],
        sans: ["var(--font-body)", "Inter", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "sans-serif"],
      },
      borderRadius: {
        card: "14px",
        btn: "10px",
      },
      boxShadow: {
        subtle: "0 1px 3px rgba(0,0,0,0.03), 0 4px 16px rgba(0,0,0,0.03)",
        card: "0 2px 8px rgba(0,0,0,0.02), 0 8px 24px rgba(0,0,0,0.04)",
        dropdown: "0 10px 30px rgba(0,0,0,0.08)",
      },
    },
  },
  plugins: [],
};

export default config;
