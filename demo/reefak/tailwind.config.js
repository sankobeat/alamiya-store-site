/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brand: { 50: "#eef0fb", 100: "#dfe3f6", 200: "#c2c9ee", 300: "#9aa5e0",
                 400: "#6972b7", 500: "#3d49a3", 600: "#2c3791", 700: "#232c78",
                 800: "#1c2465", 900: "#141a48" },
        teal: { 400: "#2dd4bf", 500: "#0ea5a4", 600: "#0d8a8a" },
      },
      fontFamily: {
        sans: ['"Inter"', '"Cairo"', "system-ui", "Segoe UI", "Roboto", "Arial", "sans-serif"],
      },
    },
  },
  plugins: [],
};