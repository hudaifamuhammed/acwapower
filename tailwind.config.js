/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        lime: {
          400: '#D2F17E',
          500: '#bce05d',
          600: '#a3ca40',
        },
        navy: {
          900: '#1B1143',
          800: '#2C225B',
          700: '#3D3370',
        },
        purple: {
          brand: '#8F77D1',
          dark: '#6a52ab',
          light: '#b09be8',
        },
        light: '#F5F5F5',
        dark: '#1B1143',
        charcoal: '#2C225B',
      },
      fontFamily: {
        sans: ['Montserrat', 'Inter', 'sans-serif'],
      },
      animation: {
        'fade-in-up': 'fadeInUp 0.7s ease forwards',
        'fade-in': 'fadeIn 0.7s ease forwards',
        'slide-in-left': 'slideInLeft 0.7s ease forwards',
        'count-up': 'countUp 2s ease forwards',
      },
      keyframes: {
        fadeInUp: {
          '0%': { opacity: 0, transform: 'translateY(30px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: 0 },
          '100%': { opacity: 1 },
        },
        slideInLeft: {
          '0%': { opacity: 0, transform: 'translateX(-40px)' },
          '100%': { opacity: 1, transform: 'translateX(0)' },
        },
      },
    },
  },
  plugins: [],
}
