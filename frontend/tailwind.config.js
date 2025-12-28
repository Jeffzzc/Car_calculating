/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        ev: {
          primary: '#00d4ff',
          secondary: '#007acc',
          dark: '#0f172a',
          light: '#f8fafc',
          accent: '#10b981'
        }
      }
    },
  },
  plugins: [],
}
