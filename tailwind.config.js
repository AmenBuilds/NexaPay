/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#0A1628',
          50: '#E8EBF0',
          100: '#C5CDD9',
          200: '#8A9DB8',
          300: '#4F6E97',
          400: '#1F4080',
          500: '#0A1628',
        },
        'green-accent': {
          DEFAULT: '#1D9E75',
          50: '#E8F7F2',
          100: '#C5ECDF',
          200: '#8DD8BF',
          300: '#56C49F',
          400: '#25B08A',
          500: '#1D9E75',
          600: '#179468',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
