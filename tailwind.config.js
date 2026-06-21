/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#7D8F69',
          light: '#94A680',
          dark: '#637351',
        },
        secondary: {
          DEFAULT: '#D9B8A6',
          light: '#EAD3C7',
          dark: '#B8907A',
        },
        accent: {
          DEFAULT: '#F4EDE4',
          light: '#FAF7F2',
          dark: '#E2D4C5',
        },
        cream: {
          50: '#FFFDF9',
          100: '#FAF6EF',
          200: '#F5ECDF',
        },
        earth: {
          light: '#A89E95',
          DEFAULT: '#6E6259',
          dark: '#3A312B',
        }
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'serif'],
        sans: ['Inter', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out forwards',
        'slide-up': 'slideUp 0.6s ease-out forwards',
        'slide-down': 'slideDown 0.4s ease-out forwards',
        'stitch-draw': 'stitchDraw 2s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        slideDown: {
          '0%': { transform: 'translateY(-10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        stitchDraw: {
          '0%, 100%': { 'stroke-dashoffset': '100', opacity: '0.3' },
          '50%': { 'stroke-dashoffset': '0', opacity: '1' },
        }
      }
    },
  },
  plugins: [],
}
