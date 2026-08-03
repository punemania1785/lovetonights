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
        background: "var(--background)",
        foreground: "var(--foreground)",
        gold: {
          DEFAULT: "#D4A853",
          light: "#E8C878",
          dark: "#B8923F",
        },
        pink: {
          accent: "#E8A0BF",
          soft: "#F2C4D8",
          deep: "#C45B8A",
        },
        dark: {
          950: "#0A0A0F",
          900: "#111118",
          800: "#1A1A24",
          700: "#242430",
          600: "#2E2E3C",
        },
      },
      fontFamily: {
        sans: ["var(--font-nunito)", "system-ui", "sans-serif"],
        display: ["var(--font-playfair)", "Georgia", "serif"],
      },
      backgroundImage: {
        "hero-gradient":
          "radial-gradient(ellipse 80% 60% at 50% -20%, rgba(212,168,83,0.18), transparent), radial-gradient(ellipse 60% 40% at 100% 50%, rgba(196,91,138,0.12), transparent), radial-gradient(ellipse 50% 30% at 0% 80%, rgba(212,168,83,0.08), transparent)",
        "card-gradient":
          "linear-gradient(145deg, rgba(36,36,48,0.9), rgba(26,26,36,0.95))",
        "gold-shine":
          "linear-gradient(135deg, #D4A853 0%, #E8C878 50%, #D4A853 100%)",
      },
      boxShadow: {
        gold: "0 0 20px rgba(212,168,83,0.25)",
        "gold-lg": "0 0 40px rgba(212,168,83,0.35)",
        card: "0 8px 32px rgba(0,0,0,0.4)",
      },
      animation: {
        "fade-up": "fadeUp 0.6s ease-out forwards",
        "pulse-soft": "pulseSoft 2.5s ease-in-out infinite",
        float: "float 3s ease-in-out infinite",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        pulseSoft: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.7" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-6px)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
