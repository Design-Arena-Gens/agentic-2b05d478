import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          900: "#0B1120",
          800: "#111C2F"
        }
      },
      fontFamily: {
        display: ["var(--font-space)", "system-ui"],
        body: ["var(--font-inter)", "system-ui"]
      },
      animation: {
        float: "float 12s ease-in-out infinite",
        pulseGlow: "pulseGlow 6s ease-in-out infinite"
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-20px)" }
        },
        pulseGlow: {
          "0%, 100%": { opacity: "0.4" },
          "50%": { opacity: "0.75" }
        }
      }
    }
  },
  plugins: []
};

export default config;
