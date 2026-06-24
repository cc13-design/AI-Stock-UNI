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
        graphite: "#08090b",
        obsidian: "#0d0f13",
        mercury: "#e8e8e8",
        smoke: "#a7a7a7",
        glass: "rgba(255,255,255,0.07)"
      },
      boxShadow: {
        glass: "0 28px 80px rgba(0,0,0,0.48), inset 0 1px 0 rgba(255,255,255,0.14)"
      }
    }
  },
  plugins: []
};

export default config;
