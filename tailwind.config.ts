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
        ink: "#14161a",
        graphite: "#2f343c",
        fog: "#f4f6f8",
        line: "#d9dee7",
        signal: "#008f6b",
        mint: "#dff8ec",
        coral: "#d84f3f",
        amber: "#c98517",
        sky: "#1f7fbf",
        violet: "#6e5aa8"
      },
      boxShadow: {
        panel: "0 18px 60px rgba(20, 22, 26, 0.10)"
      }
    }
  },
  plugins: []
};

export default config;
