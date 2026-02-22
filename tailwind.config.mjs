/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  darkMode: ['class', '[data-theme="dark"]'],
  theme: {
    extend: {
      colors: {
        paper: 'rgb(var(--c-paper) / <alpha-value>)',
        accent: 'rgb(var(--c-accent) / <alpha-value>)',
        bg: 'rgb(var(--c-bg) / <alpha-value>)',
        text: 'rgb(var(--c-text) / <alpha-value>)',
        surface: 'rgb(var(--c-surface) / <alpha-value>)',
        dark: 'rgb(var(--c-dark) / <alpha-value>)',
        muted: 'rgb(var(--c-muted) / <alpha-value>)'
      },
      fontFamily: {
        sans: ['"Space Grotesk"', 'sans-serif'],
        serif: ['"DM Serif Display"', 'serif'],
        mono: ['"Space Mono"', 'monospace']
      },
      boxShadow: {
        brutal: '0 30px 80px rgba(17, 17, 17, 0.14)',
        glass: '0 24px 48px rgba(17, 17, 17, 0.12)'
      },
      backgroundImage: {
        'brutal-grid': 'linear-gradient(rgba(17,17,17,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(17,17,17,0.12) 1px, transparent 1px)'
      }
    }
  },
  plugins: []
};
