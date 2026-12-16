/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brandPistachio: '#E2F0BD',
        brandSage: '#8DB654',
        brandYellow: '#FBE577',
        brandAmber: '#FFBA18',
        brandTerracotta: '#DB5B23',
        darkText: '#1E293B',
        lightBg: '#F8FAFC'
      },
      fontFamily: {
        rubik: ['Rubik', 'sans-serif']
      }
    },
  },
  plugins: [],
}
