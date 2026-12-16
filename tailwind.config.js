/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        /* Warm "catalogue paper + ink + brick" palette — Al Alamiya */
        paper: "#f6f2ea",
        "paper-2": "#ece5d8",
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
          50: "#fdf3ec",
          100: "#f9e2d1",
          200: "#f3c2a3",
          300: "#e79a6c",
          400: "#d96f38",
          500: "#c8551f",
          600: "#a84317",
          700: "#843415",
          800: "#5f2612",
          900: "#3d190c",
        },
        electric: { 300: "#f5d78a", 400: "#e8b23c", 500: "#cc9424" },
        slate: {
          50: "#f8f7f4",
          100: "#f1efe9",
          200: "#e2dfd7",
          300: "#cbd7c9",
          400: "#94a3a0",
          500: "#64748b",
          600: "#475569",
          700: "#334155",
          800: "#1e293b",
          900: "#0f172a",
        },
      },
      fontFamily: {
        body: ['"Inter"', '"Cairo"', "Segoe UI", "system-ui", "sans-serif"],
        heading: ['"Cairo"', '"Inter"', "Segoe UI", "system-ui", "sans-serif"],
      },
      maxWidth: { container: "1200px" },
      boxShadow: {
        slip: "4px 4px 0 0 rgba(21, 19, 15, 0.85)",
        "slip-sm": "2px 2px 0 0 rgba(21, 19, 15, 0.85)",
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