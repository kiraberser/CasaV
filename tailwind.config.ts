import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Casa Vázquez (matriz)
        cv: {
          obsidian: "#0A0E13",       // negro casi puro, autoridad
          steel: "#1F2937",          // acero industrial
          concrete: "#3A4452",       // concreto
          mortar: "#8B939F",         // mortero
          paper: "#F4F1EB",          // papel/blueprint
          ember: "#E5572B",          // brasa, acento principal
          rust: "#B84118",           // óxido, acento profundo
        },
        // Pinturas Prisa
        prisa: {
          red: "#D32027",
          deep: "#8B1518",
          cream: "#FAF6F0",
        },
        // Grupo Heyna
        heyna: {
          graphite: "#2A2D33",
          carbon: "#16181C",
          chrome: "#E8EAED",
        },
        // Disensa
        disensa: {
          slate: "#2C3338",
          steel: "#4A5159",
          ice: "#F0F2F5",
        },
      },
      fontFamily: {
        display: ['"Space Mono"', "monospace"],
        sans: ['"Inter Tight"', "system-ui", "sans-serif"],
        serif: ['"Fraunces"', "Georgia", "serif"],
      },
      letterSpacing: {
        tightest: "-0.04em",
      },
      animation: {
        "fade-up": "fadeUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        "fade-in": "fadeIn 0.8s ease-out forwards",
        "slide-marquee": "slideMarquee 40s linear infinite",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideMarquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
