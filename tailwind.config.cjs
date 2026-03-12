/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif']
      },
      colors: {
        endo: {
          light: '#A78BFA',
          DEFAULT: '#7C3AED',
          dark: '#6D28D9',
          peach: '#FD9A8E',
          gold: '#FBBF24'
        }
      },
      boxShadow: {
        soft: '0 10px 25px rgba(0,0,0,0.06)'
      }
    }
  },
  plugins: []
};

