/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#1a1a2e',
          light: '#2d2d4a',
          dark: '#111122',
        },
        gold: {
          DEFAULT: '#c9a96e',
          light: '#d4bb8a',
          dark: '#b08d4f',
        },
      },
      fontFamily: {
        sans: ['Noto Sans KR', 'sans-serif'],
        serif: ['Noto Serif KR', 'serif'],
      },
    },
  },
  plugins: [],
}
