/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'gallery-ivory': '#FAF9F6',
        'gallery-white': '#FFFFFF',
        'gallery-plinth': '#F2EFE9',
        'gallery-line': '#E6E2D8',
        'miro-ink': '#111111',
        'miro-charcoal': '#4A4843',
        'miro-muted': '#7A766E',
        'miro-red': '#D92B2B',
        'miro-blue': '#1848A0',
        'miro-yellow': '#F2B705',
      },
      fontFamily: {
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        gallery: '0 24px 60px -20px rgba(17, 17, 17, 0.12)',
        plaque: '0 8px 30px -10px rgba(17, 17, 17, 0.08)',
      },
    },
  },
  plugins: [],
};
