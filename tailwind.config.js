/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        mint: {
          DEFAULT: '#00FF7F', // SpringGreen or vibrant mint
          50: '#f0fff4',
          100: '#d1ffd6',
          200: '#a3ffb3',
          300: '#66ff85',
          400: '#2eff5c',
          500: '#00FF7F',
          600: '#00cc66',
          700: '#00994d',
          800: '#006633',
          900: '#00331a',
        },
        obsidian: {
          50: '#f4f6f5',
          100: '#e2e7e4',
          200: '#c5d1cb',
          300: '#9db3a9',
          400: '#729082',
          500: '#547466',
          600: '#415b50',
          700: '#34493f',
          800: '#1b2621',
          900: '#0b130f', // deep obsidian green-black
          950: '#030504', // base page dark background
        }
      },
      fontFamily: {
        sans: ['Outfit', 'Inter', 'sans-serif'],
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'marquee': 'marquee 25s linear infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        }
      }
    },
  },
  plugins: [],
}
