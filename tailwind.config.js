/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#D81B60', // Pink/Magenta from the design
        darkBg: '#2A2333', // Dark footer background
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'], // Assuming modern sans-serif
      }
    },
  },
  plugins: [],
}
