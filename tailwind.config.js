/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"XLSMART"', '"XL SMART"', "Inter", "Poppins", "sans-serif"],
      },
      colors: {
        brand: {
          blue: "#1E22AA",
          deep: "#0B0B3F",
          magenta: "#E5005A",
          pink: "#EC307B",
          pinkLight: "#FC9AC4",
        },
        ok: "#16a34a",
        warn: "#f59e0b",
        bg: "#F4F5F7",
      },
      boxShadow: {
        card: "0 1px 2px rgba(16,24,40,0.04), 0 1px 3px rgba(16,24,40,0.06)",
        cardHover:
          "0 4px 6px -1px rgba(16,24,40,0.08), 0 10px 15px -3px rgba(16,24,40,0.08)",
      },
      backgroundImage: {
        "brand-gradient":
          "linear-gradient(90deg, #1E22AA 0%, #6B1E8E 50%, #E5005A 100%)",
        "pink-pill":
          "linear-gradient(135deg, #EC307B 0%, #E5005A 60%, #B0044C 100%)",
      },
    },
  },
  plugins: [],
};
