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
        cream: {
          DEFAULT: "#FDFBF7",
          50: "#FFFFFF",
          100: "#FDFBF7",
        },
        charcoal: {
          DEFAULT: "#1A1A1A",
          50: "#404040",
          100: "#2A2A2A",
        },
        gold: {
          DEFAULT: "#C9A96E",
          50: "#F5EBD7",
          100: "#E8D5B4",
          200: "#DABF91",
          300: "#C9A96E",
          400: "#B8934B",
        },
        bronze: {
          DEFAULT: "#8B7355",
          50: "#D4C4B4",
          100: "#BFA99A",
          200: "#A58E7F",
          300: "#8B7355",
        },
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-geist-mono)", "monospace"],
        signature: ["Pacifico", "cursive"],
      },
    },
  },
  plugins: [],
};

export default config;
