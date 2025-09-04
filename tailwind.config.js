/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(240 10% 95%)',
        text: 'hsl(240 10% 20%)',
        accent: 'hsl(200 80% 50%)',
        primary: 'hsl(240 80% 50%)',
        surface: 'hsl(0 0% 100%)',
      },
      borderRadius: {
        'lg': '16px',
        'md': '12px',
        'sm': '8px',
      },
      boxShadow: {
        'card': '0 4px 12px hsla(200 50% 10% / 0.1)',
      },
      spacing: {
        'lg': '24px',
        'md': '12px',
        'sm': '8px',
      },
    },
  },
  plugins: [],
}