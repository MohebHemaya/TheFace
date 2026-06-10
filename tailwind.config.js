/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: "#018ffc",
          secondary: "#00bffd",
          navy: "#000a1b",
          light: "#eaedf4",
          white: "#ffffff",
        }
      },
      fontFamily: {
        heading: ['"Gobold"', '"Barlow Condensed"', 'sans-serif'],
        body: ['"Montserrat"', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
