import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          green: "#10B981",
          cyan: "#22D3EE",
          cloud: "#F8FAFC",
          ink: "#0F172A",
          slate: "#334155",
          line: "#E2E8F0",
          mint: "#ECFDF5",
          sky: "#ECFEFF",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-poppins)", "var(--font-inter)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 20px 50px -24px rgba(15, 23, 42, 0.18)",
        soft: "0 16px 36px -28px rgba(14, 165, 233, 0.45)",
      },
      backgroundImage: {
        "hero-fade":
          "radial-gradient(circle at top left, rgba(34,211,238,0.18), transparent 38%), radial-gradient(circle at bottom right, rgba(16,185,129,0.18), transparent 32%)",
      },
    },
  },
  plugins: [],
};

export default config;
