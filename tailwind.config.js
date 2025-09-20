/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
    fontFamily: {
       'lora': ['Lora', 'serif'],
    },
    screens: {
        'tablet': '640px',
        // => @media (min-width: 640px) { ... }
  
        '1000<': '1000px',
        '900<': '900px',
  
        'desktop': '1280px',
        // => @media (min-width: 1280px) { ... }
      },
  },
  plugins: [],
}
