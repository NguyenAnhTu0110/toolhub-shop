// tailwind.config.js
/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}", // Quét tất cả file TypeScript và React
  ],
  theme: {
    extend: {
      colors: {
        primary: '#f97316', // Cam đậm
      }
    },
  },
  plugins: [],
}