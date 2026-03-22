/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#FFC107',
        background: '#FFFFFF',
        textPrimary: '#000000',
        textSecondary: '#333333',
      },
    },
  },
  plugins: [],
}
