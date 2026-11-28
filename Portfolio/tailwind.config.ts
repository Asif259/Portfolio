import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        black: "#0C0B0A",
        white: "#EDE8DD",
        background: "#0C0B0A",
        surface: {
          DEFAULT: "#14161D",
          hover: "#1A1D26",
          elevated: "#1E222D",
        },
        border: {
          DEFAULT: "#1E2028",
          highlight: "#2E3342",
        },
        primary: {
          50: "#fdf8ec",
          100: "#faefd0",
          200: "#f4dca0",
          300: "#eec870",
          400: "#e9b850",
          500: "#E3A832",
          600: "#c78a1e",
          700: "#9d6a17",
          800: "#78501a",
          900: "#5a3d17",
          DEFAULT: "#E3A832",
        },
        accent: {
          DEFAULT: "#E3A832",
          hover: "#EDB946",
          glow: "rgba(227, 168, 50, 0.25)",
          soft: "rgba(227, 168, 50, 0.12)",
        },
        orange: {
          50: "#fdf8ec",
          100: "#faefd0",
          200: "#f4dca0",
          300: "#eec870",
          400: "#e9b850",
          500: "#E3A832",
          600: "#c78a1e",
          700: "#9d6a17",
          800: "#78501a",
          900: "#5a3d17",
          DEFAULT: "#E3A832",
        },
        dark: {
          DEFAULT: "#0C0B0A",
          100: "#14161D",
          200: "#1A1D26",
          300: "#1E2028",
          400: "#252834",
          500: "#2E3342",
        },
        secondary: "#A8A295",
        divider: {
          22: "#252320",
          33: "#2B2824",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "-apple-system", "BlinkMacSystemFont", "sans-serif"],
        body: ["var(--font-body)", "Inter", "-apple-system", "BlinkMacSystemFont", "sans-serif"],
        utility: ["var(--font-body)", "Inter", "-apple-system", "BlinkMacSystemFont", "sans-serif"],
        sans: ["var(--font-body)", "Inter", "-apple-system", "BlinkMacSystemFont", "sans-serif"],
        mono: ["var(--font-mono)", "JetBrains Mono", "Fira Code", "monospace"],
      },
      animation: {
        "bounce-slow": "bounce 2s infinite",
        gradient: "gradient 8s linear infinite",
        float: "float 6s ease-in-out infinite",
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "glow-pulse": "glowPulse 3s ease-in-out infinite",
        "grid-shift": "gridShift 20s linear infinite",
        "scan-line": "scanLine 4s linear infinite",
      },
      backgroundImage: {
        "gradient-primary":
          "linear-gradient(135deg, #E3A832 0%, #EA580C 100%)",
        "gradient-hero":
          "linear-gradient(135deg, #0C0B0A 0%, #14161D 50%, #1A1D26 100%)",
        "gradient-card":
          "linear-gradient(135deg, rgba(227, 168, 50, 0.05) 0%, rgba(20, 22, 29, 0.8) 100%)",
        "grid-pattern":
          "linear-gradient(rgba(227, 168, 50, 0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(227, 168, 50, 0.04) 1px, transparent 1px)",
        "accent-glow":
          "radial-gradient(ellipse 80% 50% at 50% 0%, rgba(227, 168, 50, 0.15) 0%, transparent 70%)",
        "accent-radial":
          "radial-gradient(circle at center, rgba(227, 168, 50, 0.15) 0%, transparent 70%)",
      },
      backgroundSize: {
        "grid-sm": "30px 30px",
        "grid-md": "50px 50px",
        "grid-lg": "80px 80px",
      },
      boxShadow: {
        "accent-sm": "0 0 10px rgba(227, 168, 50, 0.3)",
        "accent-md": "0 0 20px rgba(227, 168, 50, 0.25), 0 0 40px rgba(227, 168, 50, 0.1)",
        "accent-lg": "0 0 30px rgba(227, 168, 50, 0.35), 0 0 60px rgba(227, 168, 50, 0.15)",
        "card-dark": "0 4px 24px rgba(0,0,0,0.5), 0 1px 4px rgba(0,0,0,0.3)",
        "card-hover": "0 8px 40px rgba(0,0,0,0.6), 0 0 20px rgba(227, 168, 50, 0.12)",
      },
      keyframes: {
        gradient: {
          "0%, 100%": {
            "background-size": "200% 200%",
            "background-position": "left center",
          },
          "50%": {
            "background-size": "200% 200%",
            "background-position": "right center",
          },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-20px)" },
        },
        glowPulse: {
          "0%, 100%": {
            boxShadow: "0 0 15px rgba(20,184,166,0.3), 0 0 30px rgba(20,184,166,0.1)",
          },
          "50%": {
            boxShadow: "0 0 25px rgba(20,184,166,0.5), 0 0 50px rgba(20,184,166,0.2)",
          },
        },
        gridShift: {
          "0%": { backgroundPosition: "0 0" },
          "100%": { backgroundPosition: "50px 50px" },
        },
        scanLine: {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100vh)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
