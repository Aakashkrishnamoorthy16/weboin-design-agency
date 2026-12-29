/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: ["./app/**/*.{js,jsx}", "./components/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brand: { 50:"#eef2ff",100:"#e0e7ff",500:"#6366f1",600:"#4f46e5",700:"#4338ca" },
        accent: { 400:"#f472b6",500:"#ec4899" },
      },
      fontFamily: { sans: ["Inter","system-ui","sans-serif"] },
      keyframes: {
        fadeUp: { "0%":{opacity:0,transform:"translateY(24px)"},"100%":{opacity:1,transform:"translateY(0)"} },
        float: { "0%,100%":{transform:"translateY(0)"},"50%":{transform:"translateY(-12px)"} },
      },
      animation: { fadeUp:"fadeUp .8s ease-out both", float:"float 5s ease-in-out infinite" },
    },
  },
  plugins: [],
};
