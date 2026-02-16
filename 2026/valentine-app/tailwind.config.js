/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'void-purple': '#4B0082',
        'void-black': '#000000',
        'void-dark': '#1a1a1a',
      }
    },
  },
  plugins: [],
}