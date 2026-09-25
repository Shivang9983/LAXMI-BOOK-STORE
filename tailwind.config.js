/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'laxmi-maroon': '#800000',
        'laxmi-red': '#cc0000',
        'laxmi-saffron': '#ff9933',
        'laxmi-cream': '#fffdd0',
        'laxmi-beige': '#f5f5dc',
        'laxmi-gold': '#ffd700',
        'laxmi-dark': '#3b2f2f',
      },
      fontFamily: {
        'sans': ['Inter', 'Noto Sans Devanagari', 'sans-serif'],
        'serif': ['Merriweather', 'serif'],
      },
      boxShadow: {
        'premium': '0 10px 40px -10px rgba(128,0,0,0.1)',
      }
    },
  },
  plugins: [],
}
