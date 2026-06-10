/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f5f3ff',
          100: '#ede9fe',
          200: '#ddd6fe',
          300: '#c4b5fd',
          400: '#a78bfa',
          500: '#8b5cf6',
          600: '#7c3aed',
          700: '#6d28d9',
          800: '#5b21b6',
          900: '#4c1d95',
        },
        surface: {
          50: '#18181b',
          100: '#1c1c1f',
          200: '#27272a',
          300: '#3f3f46',
          400: '#52525b',
        },
      },
      animation: {
        'spin-slow': 'spin 8s linear infinite',
        'pulse-slow': 'pulse 3s ease-in-out infinite',
        'bar1': 'bar 1s ease-in-out infinite',
        'bar2': 'bar 1.2s ease-in-out infinite 0.2s',
        'bar3': 'bar 0.9s ease-in-out infinite 0.4s',
      },
      keyframes: {
        bar: {
          '0%, 100%': { height: '4px' },
          '50%': { height: '16px' },
        },
      },
    },
  },
  plugins: [],
};
