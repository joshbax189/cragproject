/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./components/**/*.{js,tsx}", "./app/**/*.{js,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {},
  },
  plugins: [],
};
