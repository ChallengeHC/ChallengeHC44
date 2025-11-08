/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
       
        'hc-blue': '#0da1e5',
      
        'hc-blue-light': '#e3f3ff', 
      }
    },
  },
  plugins: [],
}
