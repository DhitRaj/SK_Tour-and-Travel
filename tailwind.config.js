/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: '#173B5E',
        gold: '#D4AF62',
        ivory: '#F7F4ED',
        graphite: '#252A32',
        brand: '#173B5E',
        accent: '#D4AF62',
        ink: '#173B5E',
        paper: '#EDE8DC',
        line: '#DDD5C3',
        cream: '#F7F4ED',
        card: '#FFFFFF',
      },
      fontFamily: {
        hero: ['"Montserrat"', '"Poppins"', 'sans-serif'],
        display: ['"Montserrat"', '"Poppins"', 'sans-serif'],
        body: ['"Poppins"', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        pill: '9999px',
        card: 'var(--r-card)',
      },
      boxShadow: {
        card: 'var(--shadow-card)',
      },
    },
  },
  plugins: [],
}
