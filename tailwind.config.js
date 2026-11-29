/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        manrope: ["Manrope", "sans-serif"],
      },
      colors: {
        'green': '#277763',
        'green-s': '#1D5949',
        'text': '#e6fff5',
        'text-s': '#62a58f',
        'text-static': '#b2cfbc',
        'button': '#e6314a',
        'button-hover': '#c21d39',
        'button-s': '#1D5949',
        'button-s-hover': '#133A30',
        "light-green": {
          DEFAULT: "#C9E4C5",
          50: "#FFFFFF",
          100: "#FFFFFF",
          200: "#FFFFFF",
          300: "#FDFEFD",
          400: "#E3F1E1",
          500: "#C9E4C5",
          600: "#A5D29F",
          700: "#82C078",
          800: "#5EAF52",
          900: "#498940",
          950: "#3F7637",
        },
      },
    },
  },
  plugins: [],
};
