/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        void: {
          DEFAULT: "#050508",
          soft: "#0a0a10",
          deep: "#020203",
        },
        graphite: {
          DEFAULT: "#1b1b22",
          light: "#2a2a34",
          dark: "#111116",
        },
        violet: {
          DEFAULT: "#8b6bff",
          deep: "#5a3ce0",
          glow: "#a98bff",
        },
        mist: {
          blue: "#5ea8ff",
        },
        paper: "#f3f1f7",
        haze: "#8b8b98",
      },
      fontFamily: {
        display: ["'Space Grotesk'", "sans-serif"],
        body: ["'Inter'", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      letterSpacing: {
        tightest: "-0.06em",
        wide2: "0.2em",
        wide3: "0.35em",
      },
      backdropBlur: {
        xs: "2px",
      },
      boxShadow: {
        glow: "0 0 60px -10px rgba(139, 107, 255, 0.55)",
        "glow-sm": "0 0 25px -5px rgba(139, 107, 255, 0.45)",
        "glow-blue": "0 0 60px -10px rgba(94, 168, 255, 0.4)",
      },
      transitionTimingFunction: {
        cinematic: "cubic-bezier(0.16, 1, 0.3, 1)",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-14px)" },
        },
        pulseGlow: {
          "0%, 100%": { opacity: 0.5 },
          "50%": { opacity: 1 },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        pulseGlow: "pulseGlow 3s ease-in-out infinite",
        shimmer: "shimmer 3s linear infinite",
      },
    },
  },
  plugins: [],
};
