/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          50: '#eef5fb',
          100: '#d7e7f4',
          200: '#b0cfe8',
          300: '#7fb0d4',
          400: '#4b88b6',
          500: '#2a6896',
          600: '#1a5079',
          700: '#103a5c',
          800: '#0d304d',
          900: '#0a253c',
          950: '#061829',
        },
        leaf: {
          50: '#edf9f1',
          100: '#d3f1dd',
          200: '#a8e3ba',
          300: '#72d08f',
          400: '#4bc26d',
          500: '#35b558',
          600: '#289546',
          700: '#22763a',
        },
        ice: '#f3f8fc',
      },
      fontFamily: {
        display: ['Sora', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(16,58,92,.06), 0 12px 32px -12px rgba(16,58,92,.18)',
        lift: '0 2px 4px rgba(16,58,92,.06), 0 28px 60px -20px rgba(16,58,92,.35)',
        glow: '0 0 0 1px rgba(53,181,88,.25), 0 18px 40px -16px rgba(53,181,88,.55)',
      },
    },
  },
  plugins: [],
};
