// tailwind.config.js
const { fontFamily } = require("tailwindcss/defaultTheme")

module.exports = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
    "./app/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        // 👇 change your primary brand color here
        primary: {
          DEFAULT: "#0153FF", // main color
          foreground: "#FFFFFF", // text on primary
        },
      },
    },
  },
  plugins: [],
}