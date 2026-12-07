/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        plum: { DEFAULT: '#3B1356', light: '#5E2A82', dark: '#240A36' },
        magenta: { DEFAULT: '#B5246E', light: '#D6458F', dark: '#8C1A55' },
        gold: { DEFAULT: '#C9A24B', light: '#E6CB85', dark: '#9A7B2F' },
        leaf: { DEFAULT: '#4F7B4B', light: '#7FA37A' },
        ivory: { DEFAULT: '#FBF7F0', dark: '#F3ECDF' },
        whatsapp: { DEFAULT: '#128C7E', dark: '#0B6B5F' },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Jost', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
