/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#F28B74',
        secondary: '#4A7EBB', 
        neutral: '#F5E4D7',
        accent: '#E67355',
        deep: '#2E4A62',
        'bg': '#FFFFFF',
        'bg-soft': '#FAFAFA',
        text: '#1F2937',
      },
      fontFamily: {
        sans: ['Be Vietnam Pro', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      borderRadius: {
        '2xl': '16px',
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
      },
    },
  },
  plugins: [],
};