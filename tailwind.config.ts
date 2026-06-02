import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
    "./src/lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // NEXAR brand
        brand: {
          DEFAULT: "#FF3D2E",
          50: "#FFF1EF",
          100: "#FFE0DB",
          200: "#FFC2B8",
          300: "#FF9C8C",
          400: "#FF7A59",
          500: "#FF5A3D",
          600: "#FF3D2E",
          700: "#E62A1C",
          800: "#BD2014",
          900: "#971C12",
        },
        // Surfaces (dark premium)
        ink: {
          950: "#0A0A0A",
          900: "#0D0D0D",
          850: "#111111",
          800: "#161616",
          700: "#1C1C1C",
          600: "#242424",
          500: "#2E2E2E",
        },
        mist: {
          DEFAULT: "#B8B8B8",
          soft: "#8A8A8A",
          faint: "#5A5A5A",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "var(--font-inter)", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      fontSize: {
        "10xl": ["9.5rem", { lineHeight: "0.9", letterSpacing: "-0.04em" }],
      },
      letterSpacing: {
        tightest: "-0.045em",
      },
      borderRadius: {
        "4xl": "2rem",
        "5xl": "2.5rem",
      },
      backgroundImage: {
        "brand-gradient":
          "linear-gradient(135deg, #FF7A59 0%, #FF5A3D 45%, #FF3D2E 100%)",
        "brand-radial":
          "radial-gradient(circle at center, rgba(255,61,46,0.18) 0%, rgba(255,61,46,0) 70%)",
        "grid-pattern":
          "linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)",
        "noise":
          "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
      },
      boxShadow: {
        glow: "0 0 60px -10px rgba(255,61,46,0.45)",
        "glow-sm": "0 0 30px -8px rgba(255,61,46,0.4)",
        "glow-lg": "0 0 120px -20px rgba(255,61,46,0.55)",
        "inner-line": "inset 0 1px 0 0 rgba(255,255,255,0.06)",
        card: "0 1px 0 0 rgba(255,255,255,0.05) inset, 0 20px 40px -20px rgba(0,0,0,0.8)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-14px)" },
        },
        "float-slow": {
          "0%, 100%": { transform: "translateY(0) translateX(0)" },
          "50%": { transform: "translateY(-22px) translateX(10px)" },
        },
        "pulse-glow": {
          "0%, 100%": { opacity: "0.6", transform: "scale(1)" },
          "50%": { opacity: "1", transform: "scale(1.05)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        "border-spin": {
          "100%": { transform: "rotate(360deg)" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-100%)" },
        },
        "spotlight-pan": {
          "0%, 100%": { transform: "translate(-10%, -10%)" },
          "50%": { transform: "translate(10%, 10%)" },
        },
        "grid-fade": {
          "0%, 100%": { opacity: "0.4" },
          "50%": { opacity: "0.7" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.7s cubic-bezier(0.22,1,0.36,1) forwards",
        float: "float 6s ease-in-out infinite",
        "float-slow": "float-slow 9s ease-in-out infinite",
        "pulse-glow": "pulse-glow 5s ease-in-out infinite",
        shimmer: "shimmer 2.5s linear infinite",
        "border-spin": "border-spin 4s linear infinite",
        marquee: "marquee 40s linear infinite",
        "spotlight-pan": "spotlight-pan 14s ease-in-out infinite",
        "grid-fade": "grid-fade 8s ease-in-out infinite",
      },
      transitionTimingFunction: {
        premium: "cubic-bezier(0.22, 1, 0.36, 1)",
        "in-out-expo": "cubic-bezier(0.87, 0, 0.13, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
