/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#050816",
        secondary: "#aaa6c3",
        tertiary: "#151030",
        "black-100": "#100d25",
        "black-200": "#090325",
        "white-100": "#f3f3f3",
        bgDark: "#0a0a0f",
        cardDark: "rgba(20,20,30,0.6)",
        accent: "#66ccff",
      },
      boxShadow: {
        card: "0px 35px 120px -15px #211e35",
        glow: "0 0 30px rgba(102,204,255,0.4)",
      },
      screens: {
        xs: "450px",
      },
      backgroundImage: {
        "hero-pattern": "url('/src/assets/herobg.png')",
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        glow: {
          '0%': { boxShadow: '0 0 5px #915EFF, 0 0 10px #915EFF, 0 0 15px #915EFF' },
          '100%': { boxShadow: '0 0 10px #915EFF, 0 0 20px #915EFF, 0 0 30px #915EFF' },
        },
      },
      borderRadius: {
        xl2: "1.25rem",
      },
    },
  },
  plugins: [],
};