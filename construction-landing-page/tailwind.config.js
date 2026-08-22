/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#ECE6DE',
        'background-light': '#F5F2EB',
        'background-dark': '#141413',
        charcoal: {
          DEFAULT: '#181716',
          50: '#F7F6F5',
          100: '#EFECE9',
          200: '#DCD7D0',
          400: '#8A857D',
          600: '#4A4742',
          800: '#232220',
          900: '#141413',
        },
        terracotta: {
          DEFAULT: '#9E6945',
          light: '#BA8059',
          dark: '#7D4F31',
        },
        cream: {
          DEFAULT: '#ECE6DE',
          50: '#FAF9F6',
          100: '#F5F2EB',
          200: '#E8E1D7',
          300: '#DDD4C7',
          400: '#CFC3B3',
        },
        borderLine: '#D6CEC2',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', '"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        display: ['"Playfair Display"', 'serif'],
      },
      keyframes: {
        'fade-in': {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'line-expand': {
          '0%': { transform: 'scaleX(0)' },
          '100%': { transform: 'scaleX(1)' },
        },
        'float-slow': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-6px)' },
        },
        'pulse-subtle': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.5' },
        }
      },
      animation: {
        'fade-in': 'fade-in 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'line-expand': 'line-expand 0.7s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'float-slow': 'float-slow 6s ease-in-out infinite',
        'pulse-subtle': 'pulse-subtle 3s ease-in-out infinite',
      }
    },
  },
  plugins: [],
}
