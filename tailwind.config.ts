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
        miraath: {
          parchment: "#F5EDE4",
          "parchment-dark": "#E8DED2",
          espresso: "#2B1810",
          "espresso-light": "#3D2820",
          terracotta: "#B8543D",
          "terracotta-light": "#D4715A",
          sage: "#5C6B5E",
          "sage-light": "#7A8B7C",
          amber: "#C4963A",
          "amber-light": "#E0B85C",
        },
      },
      fontFamily: {
        display: ["var(--font-cormorant)", "Georgia", "serif"],
        arabic: ["var(--font-amiri)", "serif"],
        sans: ["var(--font-dm-sans)", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "gradient-warm": "linear-gradient(135deg, #2B1810 0%, #3D2820 50%, #2B1810 100%)",
        "gradient-parchment": "linear-gradient(180deg, #F5EDE4 0%, #E8DED2 100%)",
        "geometric-pattern": "url(\"data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cpath d='M50 50c0-5.523 4.477-10 10-10s10 4.477 10 10-4.477 10-10 10-10-4.477-10-10zm0-50c0-5.523 4.477-10 10-10s10 4.477 10 10-4.477 10-10 10-10-4.477-10-10zM10 50c0-5.523 4.477-10 10-10s10 4.477 10 10-4.477 10-10 10-10-4.477-10-10zm0-50C10-5.523 14.477-10 20-10s10 4.477 10 10S24.477 20 20 20 10 15.523 10 10z' fill='%23B8543D' fill-opacity='0.04'/%3E%3C/g%3E%3C/svg%3E\")",
      },
      boxShadow: {
        "warm": "0 4px 24px -4px rgba(43, 24, 16, 0.15)",
        "warm-lg": "0 10px 40px -10px rgba(43, 24, 16, 0.2)",
      },
      borderRadius: {
        "miraath": "0.75rem",
        "miraath-lg": "1rem",
      },
      animation: {
        "fade-in": "fadeIn 0.5s ease-out forwards",
        "slide-up": "slideUp 0.5s ease-out forwards",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
