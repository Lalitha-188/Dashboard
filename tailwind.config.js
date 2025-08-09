/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './public/index.html',
    './src/**/*.{js,ts,jsx,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        surface: '#0b0b0b',
        card: '#111111',
      },
      boxShadow: {
        soft: '0 1px 2px 0 rgba(255,255,255,0.04), 0 1px 3px 1px rgba(0,0,0,0.35)'
      },
      borderRadius: {
        xl: '14px'
      }
    },
  },
  plugins: [],
}

