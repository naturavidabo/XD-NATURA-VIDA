/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        hoja: {
          DEFAULT: '#15803D', // Verde principal — éxito / botones
          light: '#16A34A',
          dark: '#14532D',
        },
        sello: {
          DEFAULT: '#EAB308', // Dorado / ámbar — acentos, alertas
        },
        tierra: {
          DEFAULT: '#B45309', // Ocre / marrón — subtítulos, texto secundario
        },
        hueso: '#FAFAF9', // Fondo base
      },
      fontFamily: {
        display: ['"Fraunces"', 'serif'],
        body: ['"Inter"', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
