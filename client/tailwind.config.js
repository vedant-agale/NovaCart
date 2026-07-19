/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class', // Yeh Theme engine ke liye bohot zaroori hai
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        heading: ['Plus Jakarta Sans', 'sans-serif'],
      },
      colors: {
        darkBg: '#0a0a0a',
        darkCard: '#141414',
        purpleAccent: '#8b5cf6',
        blueAccent: '#3b82f6',
      },
    },
  },
  plugins: [],
}