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
        primary: {
          DEFAULT: "#4B6BFF",
          hover: "#3A55E0",
          light: "#EEF1FF",
          bg: "#F0F2FF",
        },
        page: "#F5F6FA",
        text: {
          DEFAULT: "#333333",
          muted: "#888888",
        },
      },
      boxShadow: {
        card: "0 2px 12px rgba(75, 107, 255, 0.08)",
      },
      borderRadius: {
        btn: "8px",
        card: "12px",
        badge: "4px",
      },
      animation: {
        shimmer: "shimmer 1.5s infinite",
      },
      keyframes: {
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
