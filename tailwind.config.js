/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        borderColor: {
          border: "rgb(var(--border) / <alpha-value>)",
        },
        backgroundColor: {
          background: "rgb(var(--background) / <alpha-value>)",
        },
      },
    },
  },
  plugins: [],
};