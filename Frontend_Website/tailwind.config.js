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
          red: "#FB0101",
          redDark: "#D40000",
          amber: "#F59E0B",
          amberLight: "#FEF3C7",
          whatsapp: "#25D366",
          whatsappDark: "#1EBE5D",
          dark: "#141414",
          charcoal: "#262626",
          cream: "#FFFDF9",
          muted: "#57534E",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        display: ["Plus Jakarta Sans", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
