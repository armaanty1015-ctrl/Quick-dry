/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}"
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          "var(--font-sans)",
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "Roboto",
          "Helvetica",
          "Arial",
          "Noto Sans",
          "Liberation Sans",
          "sans-serif",
        ],
        display: [
          "var(--font-display)",
          "ui-serif",
          "Georgia",
          "Cambria",
          "Times New Roman",
          "Times",
          "serif",
        ],
      },
      colors: {
        brand: {
          50: "#effcff",
          100: "#d6f6ff",
          200: "#adefff",
          300: "#73e4ff",
          400: "#2cd6ff",
          500: "#00b9e6",
          600: "#0092b8",
          700: "#007390",
          800: "#00576c",
          900: "#004759"
        }
      }
    }
  },
  plugins: []
};
