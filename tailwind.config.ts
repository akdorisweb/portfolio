import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        cream: "#F7F3EF",
        sand: "#E9DDD2",
        bronze: "#B88A6A",
        ink: "#1A1A1A"
      },
      boxShadow: {
        soft: "0 20px 60px rgba(26, 26, 26, 0.08)",
        glow: "0 20px 50px rgba(184, 138, 106, 0.18)"
      },
      backgroundImage: {
        "hero-gradient":
          "radial-gradient(circle at top left, rgba(184, 138, 106, 0.14), transparent 42%), radial-gradient(circle at bottom right, rgba(233, 221, 210, 0.8), transparent 48%)"
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        body: ["var(--font-body)", "sans-serif"]
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" }
        }
      },
      animation: {
        float: "float 7s ease-in-out infinite"
      }
    }
  },
  plugins: []
};

export default config;
