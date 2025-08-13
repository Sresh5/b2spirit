/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: { ink: { 900: "#0C1B2A", 800: "#11263A", 700: "#16324B" } },
      boxShadow: { soft: "0 10px 30px rgba(20,38,70,0.08)" },
      fontFamily: {
        sans: ["Inter","system-ui","ui-sans-serif","Segoe UI","Helvetica","Arial","Apple Color Emoji","Segoe UI Emoji"]
      },
      maxWidth: { content: "1120px" }
    },
  },
  plugins: [],
}
