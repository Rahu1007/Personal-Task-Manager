/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["'Playfair Display'", "Georgia", "serif"],
        body: ["'DM Sans'", "sans-serif"],
        mono: ["'DM Mono'", "monospace"],
      },
      colors: {
        ink: {
          50: "#f5f3ee",
          100: "#e8e4d8",
          200: "#cdc5ad",
          300: "#b0a47f",
          400: "#968660",
          500: "#7d6e4e",
          600: "#655840",
          700: "#4e4331",
          800: "#352e22",
          900: "#1e1a13",
          950: "#100e09",
        },
        parchment: "#faf8f2",
        amber: {
          warm: "#d4843e",
          soft: "#f0c07a",
        },
        danger: "#c0392b",
      },
      animation: {
        "fade-in": "fadeIn 0.3s ease forwards",
        "slide-up": "slideUp 0.35s ease forwards",
        "scale-in": "scaleIn 0.25s ease forwards",
      },
      keyframes: {
        fadeIn: { from: { opacity: 0 }, to: { opacity: 1 } },
        slideUp: { from: { opacity: 0, transform: "translateY(12px)" }, to: { opacity: 1, transform: "translateY(0)" } },
        scaleIn: { from: { opacity: 0, transform: "scale(0.95)" }, to: { opacity: 1, transform: "scale(1)" } },
      },
    },
  },
  plugins: [],
};
