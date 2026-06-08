/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          'system-ui',
          '-apple-system',
          'BlinkMacSystemFont',
          'Segoe UI',
          'Roboto',
          'Helvetica Neue',
          'Arial',
          'sans-serif',
          'Apple Color Emoji',
          'Segoe UI Emoji',
          'Segoe UI Symbol',
        ],
      },
      colors: {
        primary: {
          DEFAULT: '#7EC4DB',
          light: '#A8D8E8',
          dark: '#0E7C8C',
        },
        accent: {
          DEFAULT: '#D97706', // Orange - WCAG AA Large Text (3.19:1) - näher am Logo
          light: '#F59E0B',   // Heller für Backgrounds
          dark: '#B85800',    // Dunklerer Hover (4.74:1)
        },
        navy: {
          DEFAULT: '#1e3a8a',
          medium: '#2563eb',
          light: '#3b82f6',
          dark: '#1e40af',
          apobank: '#10243d', // Warm-Palette: Deep Navy (war #003d6b), synchron mit --navy
        },
      },
    },
  },
  plugins: [],
}
