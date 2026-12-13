/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: '#0C43EF',
        brandlight: '#5F8AFF',
        ink: '#0A0A0A',
        panel: '#0F0F13',
        panel2: '#111113',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['Montserrat', 'Inter', 'sans-serif'],
        tech: ['Orbitron', 'Montserrat', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
