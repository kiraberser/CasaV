import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Casa Vázquez (matriz) — heredada (sucursales aún la usan)
        cv: {
          obsidian: "#0A0E13",
          steel: "#1F2937",
          concrete: "#3A4452",
          mortar: "#8B939F",
          paper: "#F4F1EB",
          ember: "#E5572B",
          rust: "#B84118",
        },
        // Grupo Casa Vázquez (GCV) — branding actual de la home
        gcv: {
          green: "#1B7A3D",
          greenDeep: "#145A2C",
          greenLight: "#DCEEDF",
          cream: "#F0F0EE",
          paper: "#FFFFFF",
          charcoal: "#1A1A1A",
          graphite: "#4A4A4A",
          line: "#E5E5E5",
        },
        // Grupo Heyna — industrial naranja
        heyna: {
          orange: "#FF3D00",
          "orange-dark": "#D63400",
          "orange-light": "#FF6B35",
          cream: "#FFF8F5",
          white: "#FFFFFF",
          slate: "#0F172A",
          gray: "#64748B",
          "gray-light": "#F1F5F9",
          steel: "#334155",
        },
        // Pinturas Prisa — corporativo tricolor
        prisa: {
          navy: "#15366B",
          navyDeep: "#0E2451",
          white: "#FFFFFF",
          red: "#E30613",
          coral: "#F25C3D",
          orange: "#F39200",
          yellow: "#FFB81C",
        },
        // Disensa — retail rojo + amarillo
        disensa: {
          red: "#E63946",
          redDeep: "#C2293A",
          white: "#FFFFFF",
          yellow: "#FFD500",
          yellowDeep: "#F9C80E",
          shadow: "#2A1518",
        },
      },
      fontFamily: {
        display: ["var(--font-space-mono)", "monospace"],
        sans: ["var(--font-inter-tight)", "system-ui", "sans-serif"],
        serif: ["var(--font-fraunces)", "Georgia", "serif"],
        // Heyna
        "heyna-display": ["var(--font-oswald)", "Impact", "sans-serif"],
        "heyna-body": ["var(--font-inter-tight)", "system-ui", "sans-serif"],
        // Prisa
        "prisa-display": ["var(--font-saira)", "system-ui", "sans-serif"],
        "prisa-body": ["var(--font-saira)", "system-ui", "sans-serif"],
        // Disensa
        "disensa-display": ["var(--font-nunito)", "system-ui", "sans-serif"],
        "disensa-body": [
          "var(--font-barlow-condensed)",
          "system-ui",
          "sans-serif",
        ],
      },
      letterSpacing: {
        tightest: "-0.04em",
        ultrawide: "0.4em",
      },
      animation: {
        "fade-up": "fadeUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        "fade-in": "fadeIn 0.8s ease-out forwards",
        "slide-marquee": "slideMarquee 40s linear infinite",
        "gear-spin": "gearSpin 20s linear infinite",
        "gear-spin-reverse": "gearSpin 25s linear infinite reverse",
        "road-dash": "roadDash 3s linear infinite",
        "float-gentle": "floatGentle 6s ease-in-out infinite",
        "float-slow": "floatGentle 8s ease-in-out infinite",
        "pulse-orange": "pulseOrange 3s ease-in-out infinite",
        "hazard-scroll": "hazardScroll 1.5s linear infinite",
        "dust-1": "dustRise 8s linear infinite",
        "dust-2": "dustRise 12s linear 2s infinite",
        "dust-3": "dustRise 10s linear 4s infinite",
        "conveyor-slide": "conveyorSlide 30s linear infinite",
        // Prisa paint animations
        "paint-drip": "paintDrip 2s ease-out forwards",
        "color-pulse": "colorPulse 4s ease-in-out infinite",
        "color-pulse-slow": "colorPulse 6s ease-in-out 1s infinite",
        "brush-swipe": "brushSwipe 1s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        // Disensa construction animations
        "brick-stack": "brickStack 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        "tool-spin": "toolSpin 15s linear infinite",
        "tool-spin-reverse": "toolSpin 20s linear infinite reverse",
        "measure-slide": "measureSlide 2s linear infinite",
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
        gearSpin: {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
        roadDash: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-200px)" },
        },
        floatGentle: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-12px)" },
        },
        pulseOrange: {
          "0%, 100%": { boxShadow: "0 0 0 0 rgba(255, 61, 0, 0.4)" },
          "50%": { boxShadow: "0 0 24px 6px rgba(255, 61, 0, 0.15)" },
        },
        hazardScroll: {
          "0%": { backgroundPosition: "0 0" },
          "100%": { backgroundPosition: "40px 0" },
        },
        dustRise: {
          "0%": { transform: "translateY(0) scale(1)", opacity: "0.5" },
          "100%": { transform: "translateY(-100vh) scale(0)", opacity: "0" },
        },
        conveyorSlide: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        paintDrip: {
          "0%": { transform: "scaleY(0)", opacity: "0" },
          "20%": { opacity: "0.6" },
          "100%": { transform: "scaleY(1)", opacity: "0.3" },
        },
        colorPulse: {
          "0%, 100%": { opacity: "0.15", transform: "scale(1)" },
          "50%": { opacity: "0.3", transform: "scale(1.1)" },
        },
        brushSwipe: {
          "0%": { transform: "translateX(-100%) rotate(-3deg)", opacity: "0" },
          "100%": { transform: "translateX(0) rotate(0deg)", opacity: "1" },
        },
        brickStack: {
          "0%": { transform: "translateY(20px)", opacity: "0" },
          "60%": { transform: "translateY(-3px)", opacity: "1" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
        toolSpin: {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
        measureSlide: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-40px)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
