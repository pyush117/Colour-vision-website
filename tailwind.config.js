export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        primary: ["var(--font-primary)"],
        accent: ["var(--font-accent)"],
      },
    },
  },
  plugins: [],
};