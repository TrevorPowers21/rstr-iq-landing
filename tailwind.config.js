/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./performance-monitoring.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // These switch with light and dark (see index.css). navy and gold are fixed.
        action: {
          DEFAULT: "var(--color-action)",
          hover: "var(--color-action-hover)",
          text: "var(--color-action-text)",
          border: "var(--color-action-border)",
        },
        link: "var(--color-link)",
        "gold-hover": "var(--color-gold-hover)",
        navy: {
          DEFAULT: "#070e1f",
          light: "#0d1b3e",
          mid: "#0a1530",
        },
        gold: {
          DEFAULT: "#D4AF37",
          dark: "#A08820",
          light: "#E8C84A",
          muted: "#D4AF3722",
        },
      },
      fontFamily: {
        heading: ["Oswald", "sans-serif"],
        body: ["Inter", "sans-serif"],
      },
    },
  },
  plugins: [],
};
