/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        display: ['Georgia', 'serif'],
        body: ['Georgia', 'serif'],
      },
      colors: {
        bg: 'rgb(var(--color-bg) / <alpha-value>)',
        ink: 'rgb(var(--color-ink) / <alpha-value>)',
        accent: '#2563eb',
      },
      boxShadow: {
        glow: '0 0 20px rgba(37, 99, 235, 0.4)',
      },
    },
  },
  plugins: [],
}
