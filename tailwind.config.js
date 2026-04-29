/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        kepco: {
          navy: '#0B1B33',
          blue: '#0F63C6',
          sky: '#E6F4FF',
          yellow: '#F4C542',
          teal: '#1A9CA6',
          ink: '#172033',
          muted: '#5B677A',
          line: '#D8E2F0',
        },
      },
      boxShadow: {
        panel: '0 18px 55px rgba(11, 27, 51, 0.12)',
        soft: '0 10px 30px rgba(15, 99, 198, 0.12)',
      },
      backgroundImage: {
        'grid-soft':
          'linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px)',
      },
    },
  },
  plugins: [],
};
