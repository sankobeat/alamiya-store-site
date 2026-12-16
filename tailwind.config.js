/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        /* Warm cream page + blue brand + orange accent — inspired by MaBricole */
        paper: "#f9f2e8",
        "paper-2": "#f2e9db",
        ink: {
          50: "#f7f7f5",
          100: "#eceae4",
          200: "#d5d1c7",
          300: "#b0aa9c",
          400: "#8a8375",
          500: "#6b6457",
          600: "#4f4a40",
          700: "#35312b",
          800: "#23201c",
          900: "#15130f",
        },
        brand: {
          50: "#eef4fc",
          100: "#d8e6f9",
          200: "#b1cdf3",
          300: "#82adea",
          400: "#4d89e1",
          500: "#2e6ed5",
          600: "#1954b3",
          700: "#133f86",
          800: "#0f3168",
          900: "#0b2249",
        },
        electric: { 300: "#ffc27a", 400: "#ff8d07", 500: "#e07a00" },
        /* Warm-neutral scale (used by admin panels) tuned to the new palette */
        slate: {
          50: "#faf7f2",
          100: "#f3ede3",
          200: "#e6dfd2",
          300: "#cfc7b8",
          400: "#a59d8e",
          500: "#7c7466",
          600: "#5b5548",
          700: "#3e3a31",
          800: "#262420",
          900: "#16140f",
        },
      },
      fontFamily: {
        body: ['"Roboto"', '"Cairo"', "Segoe UI", "system-ui", "sans-serif"],
        heading: ['"Cairo"', '"Roboto"', "Segoe UI", "system-ui", "sans-serif"],
      },
      maxWidth: { container: "1240px" },
      borderRadius: { xl: "0.9rem", "2xl": "1.15rem" },
      boxShadow: {
        soft: "0 1px 2px rgba(21,19,15,0.05), 0 10px 24px -14px rgba(21,19,15,0.22)",
        card: "0 1px 3px rgba(21,19,15,0.06), 0 14px 34px -20px rgba(21,19,15,0.28)",
        lift: "0 22px 48px -20px rgba(19,63,134,0.38)",
        slip: "0 6px 20px -10px rgba(19,63,134,0.35)",
        "slip-sm": "0 3px 10px -6px rgba(19,63,134,0.3)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(10px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        ticker: { from: { transform: "translateX(0)" }, to: { transform: "translateX(-50%)" } },
      },
      animation: {
        "fade-up": "fade-up 0.5s cubic-bezier(0.22, 0.61, 0.36, 1) both",
        ticker: "ticker 28s linear infinite",
      },
    },
  },
  plugins: [],
};