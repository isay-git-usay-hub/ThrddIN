/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        mint: '#B8E6D5',
        rose: '#F4C2C2',
        lavender: '#D4C5F9',
        cream: '#FFF8E7',
        yarn: {
          pink: '#FFB6C1',
          blue: '#ADD8E6',
          green: '#98D8C8'
        }
      },
      fontFamily: {
        sans: ['Poppins', 'system-ui', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
