/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        /* Warm amber / charcoal palette — Al Alamiya */
        brand: {
          50: "#fff7ed",
          100: "#ffedd5",
          200: "#fed7aa",
          300: "#fdba74",
          400: "#fb923c",
          500: "#f97316",
          600: "#ea580c",
          700: "#c2410c",
          800: "#9a3412",
          900: "#7c2d12",
          950: "#431407",
        },
        electric: {
          300: "#fde68a",
          400: "#fbbf24",
          500: "#f59e0b",
        },
        slate: {
          50: "#f8fafc",
          100: "#f1f5f9",
          200: "#e2e8f0",
          300: "#cbd5e1",
          400: "#94a3b8",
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
        card: "0 4px 16px rgba(15, 23, 42, 0.07)",
        lift: "0 16px 40px rgba(15, 23, 42, 0.14)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: { "fade-up": "fade-up 0.5s cubic-bezier(0.22, 0.61, 0.36, 1) both" },
    },
  },
  plugins: [],
};