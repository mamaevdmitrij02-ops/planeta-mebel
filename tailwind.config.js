/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: "#2E7D32",
          dark: "#1B5E20",
          muted: "#E8F5E9",
        },
        wa: "#25D366",
        canvas: "#F5F7F5",
        ink: "#2C3E50",
        "ink-muted": "#7F8C8D",
      },
      fontFamily: {
        sans: [
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "Roboto",
          "Ubuntu",
          "Cantarell",
          "Noto Sans",
          "Helvetica Neue",
          "Arial",
          "sans-serif",
        ],
      },
      borderRadius: {
        apple: "24px",
        "apple-sm": "16px",
      },
      boxShadow: {
        soft: "0 8px 32px rgba(0,0,0,0.06), 0 2px 8px rgba(0,0,0,0.04)",
        card: "0 4px 24px rgba(0,0,0,0.06)",
        lift: "0 20px 48px rgba(46,125,50,0.12)",
      },
    },
  },
  plugins: [],
};
