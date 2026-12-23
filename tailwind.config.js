/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        serif: ['"Lora"', 'Georgia', 'serif'],
        script: ['"Dancing Script"', 'cursive'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      colors: {
        velvet: {
          950: '#12090c',
          900: '#1c0e13',
          800: '#2a151c',
          700: '#3d1e29',
        },
        parchment: {
          50: '#fdfaf5',
          100: '#faf3e7',
          200: '#f3e5cf',
          300: '#e7d1b0',
        },
        champagne: {
          200: '#f1dfc1',
          300: '#e4c798',
          400: '#d4af7a',
          500: '#b88e54',
          600: '#946d3a',
        },
        crimson: {
          400: '#c85a6a',
          500: '#a3384a',
          600: '#7f2435',
          700: '#5e1826',
        },
        pine: {
          400: '#5a8f73',
          500: '#35664e',
          600: '#224937',
          700: '#163326',
        },
      },
    },
  },
  plugins: [],
};
