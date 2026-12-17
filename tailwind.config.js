/** @type {import('tailwindcss').Config} */
const colors = require('tailwindcss/colors');

module.exports = {
  content: ["./**/*.{html,css,js}"],
  theme: {
    extend: {
      fontFamily: {
        noto: ['Noto Sans', 'sans-serif'], // Define font family
      },
    },
  },
  plugins: [   
     require('@tailwindcss/typography'),
],
}

