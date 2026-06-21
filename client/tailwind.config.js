/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#17162c',
        violet: {
          50: '#f3f1ff',
          100: '#e9e5ff',
          500: '#7868ff',
          600: '#6757ed',
          700: '#5544d6',
        },
      },
      boxShadow: {
        soft: '0 20px 60px -28px rgba(35, 27, 83, .28)',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['Manrope', 'Inter', 'ui-sans-serif', 'system-ui'],
      },
    },
  },
  plugins: [],
};
