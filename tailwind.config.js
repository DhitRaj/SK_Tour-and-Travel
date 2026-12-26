/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: '#172B42',
        'navy-deep': '#102033',
        gold: '#F47724',
        saffron: '#F47724',
        'saffron-dark': '#D96416',
        ivory: '#F8F1E9',
        beige: '#EDE0D1',
        graphite: '#77736D',
        brand: '#172B42',
        accent: '#F47724',
        ink: '#172B42',
        paper: '#EDE0D1',
        line: '#DDD0C0',
        cream: '#F8F1E9',
        card: '#FFFFFF',
      },
      fontFamily: {
        hero: ['"Playfair Display"', 'Georgia', 'serif'],
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        body: ['"Manrope"', 'system-ui', 'sans-serif'],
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
