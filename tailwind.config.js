module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: "#f4f1ea",
        surface: "#fffdf8",
        ink: "#12161c",
        muted: "#5c6570",
        line: "rgba(18, 22, 28, 0.14)",
        accent: "#ff5a36",
        accentDark: "#d8401f",
        teal: "#1f655b",
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
        display: ["Space Grotesk", "Inter", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
      boxShadow: {
        card: "0 18px 50px -32px rgba(18, 22, 28, 0.45)",
      },
    },
  },
  plugins: [],
};
