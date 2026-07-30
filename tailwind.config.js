/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./src/dashboard/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        parchment: "#EFE7D3",
        panel: "#FBF7EC",
        ink: "#33201A",
        moss: "#5B6E4F",
        ochre: "#B8722C",
        gold: "#C9A227",
        cacao: "#26140F",
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        body: ["var(--font-body)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
    },
  },
  plugins: [],
};
