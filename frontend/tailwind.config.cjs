/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Poppins', 'sans-serif'],
        serif: ['"Playfair Display"', 'serif'],
      },
      colors: {
        primary: '#D4AF37', // Gold/Orange from image
        secondary: '#4A342E', // Brown text
        'brand-cream': '#FFF5F0', // Light background
        'brand-gold': '#E69500', // Button
        'brand-brown': '#4A342E', // Footer/Text
        'brand-dark': '#2D1F1D', 
        dark: '#333333',
        light: '#FFFFFF',
      },
      backgroundImage: {
        'candy-gradient': 'linear-gradient(135deg, #FF9A9E 0%, #FECFEF 99%, #FECFEF 100%)',
        'lush-gradient': 'linear-gradient(120deg, #84fab0 0%, #8fd3f4 100%)',
      }
    },
  },
  plugins: [],
}
