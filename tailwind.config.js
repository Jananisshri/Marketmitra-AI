/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        saffron: {
          DEFAULT: '#FF6B00',
          light: '#FF8C38',
          dark: '#E55F00',
          pale: '#FFF3E8',
        },
        green: {
          deep: '#1B5E20',
          mid: '#2E7D32',
        },
        cream: {
          DEFAULT: '#FFF8F0',
          dark: '#F9EFE3',
        },
      },
      fontFamily: {
        sans: ['DM Sans', 'sans-serif'],
        heading: ['Baloo 2', 'cursive'],
      },
      boxShadow: {
        'warm': '0 4px 20px rgba(255, 107, 0, 0.08)',
        'warm-lg': '0 10px 40px rgba(255, 107, 0, 0.12)',
        'warm-xl': '0 20px 60px rgba(255, 107, 0, 0.15)',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out forwards',
        'slide-in': 'slideIn 0.5s ease-out forwards',
        'pulse-glow': 'pulse-glow 2s ease-in-out infinite',
        'pulse-dot': 'pulse-dot 2s ease-in-out infinite',
        'shimmer': 'shimmer 2s infinite',
        'mic-pulse': 'mic-pulse 1s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideIn: {
          '0%': { opacity: '0', transform: 'translateX(-30px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        'pulse-glow': {
          '0%, 100%': { boxShadow: '0 4px 20px rgba(255, 107, 0, 0.3)' },
          '50%': { boxShadow: '0 8px 40px rgba(255, 107, 0, 0.5)' },
        },
        'pulse-dot': {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.5', transform: 'scale(1.2)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-1000px 0' },
          '100%': { backgroundPosition: '1000px 0' },
        },
        'mic-pulse': {
          '0%, 100%': { transform: 'scale(1)', color: '#FF6B00' },
          '50%': { transform: 'scale(1.1)', color: '#ff0000' },
        },
      },
    },
  },
  plugins: [],
}
