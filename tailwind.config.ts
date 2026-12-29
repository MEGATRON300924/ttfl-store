import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      // TTFL Store brand: black ink (the logo), danfo yellow, plain white.
      // "ember" keeps its old name so existing pages pick up the new ink without edits.
      colors: {
        ink: "#141414",
        danfo: { DEFAULT: "#FFC400", 600: "#E5AF00", 100: "#FFF3C4" },
        graphite: { 950: "#141414", 900: "#1C1C1B", 800: "#2A2A28", 700: "#403F3C", 600: "#5C5B57", 500: "#6F6D68", 400: "#8C8A84", 300: "#C4C2BB", 200: "#E2E1DC", 100: "#EEEDE9" },
        cloud: { 100: "#F2F2EF", 50: "#FFFFFF" },
        ember: { 950: "#000000", 700: "#000000", 600: "#141414", 500: "#333331", 300: "#C4C2BB", 200: "#E2E1DC", 100: "#F2F2EF", 50: "#F8F8F6" },
        verified: { 700: "#0F5F39", 600: "#12794A", 100: "#E1F1E8" },
        gold: { 600: "#A87A0C", 100: "#FFF3C4" },
        sale: "#C62F1D",
      },
      fontFamily: {
        sans: ['"Hanken Grotesk Variable"', "system-ui", "sans-serif"],
        display: ['"Bricolage Grotesque Variable"', '"Hanken Grotesk Variable"', "sans-serif"],
        mono: ['"Hanken Grotesk Variable"', "system-ui", "sans-serif"],
      },
      borderRadius: { card: "8px", tag: "3px", xl: "8px", "2xl": "10px", "3xl": "12px" },
      boxShadow: { card: "none", "card-hover": "0 6px 18px rgba(20,20,20,0.10)" },
      maxWidth: {
        shell: "1280px",
      },
    },
  },
  plugins: [],
};
export default config;
