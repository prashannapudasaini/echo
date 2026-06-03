import type { Config } from "tailwindcss";

const config: Config = {
  // 1. Foolproof content paths to scan EVERYTHING in the src folder
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        'void-charcoal': '#0B0D12',
        'machined-gray': '#161922',
        'electric-cobalt': '#005AE2',
        'plasma-cyan': '#00F0FF',
        'industrial-silver': '#F8FAFC',
        'metric-gray': '#8B949E',
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'sans-serif'],
        mono: ['var(--font-jetbrains-mono)', 'monospace'],
      },
      backgroundImage: {
        'grid-pattern': `linear-gradient(to right, #161922 1px, transparent 1px), linear-gradient(to bottom, #161922 1px, transparent 1px)`,
      },
      boxShadow: {
        'glow-cyan': '0 0 20px rgba(0, 240, 255, 0.15)',
      }
    },
  },
  plugins: [],
};
export default config;