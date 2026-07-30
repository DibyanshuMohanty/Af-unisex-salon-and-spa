export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'luxury-black': '#111111',
        'luxury-gold': '#D4AF37',
        'luxury-gold-light': '#F0C040',
        'luxury-white': '#FFFFFF',
        'luxury-gray-light': '#F7F7F7',
        'luxury-gray-dark': '#1E1E1E',
        'luxury-orange': '#E8622A',
      },
      fontFamily: {
        'playfair': ['"Playfair Display"', 'serif'],
        'poppins': ['Poppins', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
