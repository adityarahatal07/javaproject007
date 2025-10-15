/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        "primary-dark": "rgb(40 40 40)",
        "secondary-dark": "rgb(28 28 28)",
        accent: "#F59E0B",
        light: "#FDFCFB",
        "black-light": "rgb(0 0 0 / 94%)",
      },
    },
  },
  plugins: [],
};
