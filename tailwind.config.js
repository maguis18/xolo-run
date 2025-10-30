/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'mictlan-purple': '#1a0d2e',
        'aztec-gold': '#d4af37',
        'cempasuchil': '#ff8c42',
        'bone-white': '#f5f5dc',
      },
      fontFamily: {
        'xolo': ['Georgia', 'serif'],
      },
    },
  },
  plugins: [],
}