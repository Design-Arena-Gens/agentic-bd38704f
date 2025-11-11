import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./lib/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: "#f3f9ff",
          100: "#e0f1ff",
          200: "#b9e0ff",
          300: "#86c8ff",
          400: "#4fa6ff",
          500: "#1a80ff",
          600: "#1064db",
          700: "#0f4db0",
          800: "#133f88",
          900: "#14366d"
        }
      }
    }
  },
  plugins: []
};

export default config;
