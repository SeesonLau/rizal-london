import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#faf8f3',
          100: '#f5f0e6',
          200: '#e8dcc4',
          300: '#d9c49f',
          400: '#c8a670',
          500: '#b8894f',
          600: '#a67343',
          700: '#8a5d38',
          800: '#6f4c31',
          900: '#5a3f29',
        },
        sepia: {
          50: '#faf7f0',
          100: '#f4ede0',
          200: '#e8dac2',
          300: '#dbc49e',
          400: '#cda772',
          500: '#b8894f',
          600: '#9d703f',
          700: '#7d5833',
          800: '#67492d',
          900: '#573d27',
          950: '#2f2016',
        },
        brown: {
          50: '#f6f4f1',
          100: '#ebe6df',
          200: '#d9cec0',
          300: '#c2af9a',
          400: '#ab8f73',
          500: '#9d7a5d',
          600: '#8f6751',
          700: '#765445',
          800: '#62463b',
          900: '#513b32',
          950: '#2b1f1a',
        },
        accent: {
          gold: '#d4af37',
          bronze: '#cd7f32',
          cream: '#f5f5dc',
          oldpaper: '#f4e8d0',
        }
      },
      fontFamily: {
        display: ['Playfair Display', 'serif'],
        body: ['Crimson Pro', 'serif'],
        sans: ['Inter', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-in-out',
        'fade-up': 'fadeUp 0.8s ease-out',
        'slide-in-right': 'slideInRight 0.6s ease-out',
        'scale-in': 'scaleIn 0.5s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideInRight: {
          '0%': { opacity: '0', transform: 'translateX(-30px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.95)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
      },
    },
  },
  plugins: [],
}
export default config