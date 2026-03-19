/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          orange: "#F97316",
          amber: "#FB923C",
          dark: "#0A0A0F",
          darker: "#060608",
          card: "#111118",
          navy: "#1A1A2E",
          border: "#2A2A3E",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "hero-glow":
          "radial-gradient(ellipse 80% 50% at 50% -20%, rgba(249,115,22,0.15), transparent)",
        "orange-glow":
          "radial-gradient(ellipse 60% 40% at 50% 50%, rgba(249,115,22,0.2), transparent)",
      },
      animation: {
        "float-slow": "float 6s ease-in-out infinite",
        "pulse-slow": "pulse 4s ease-in-out infinite",
        "glow": "glow 2s ease-in-out infinite alternate",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-20px)" },
        },
        glow: {
          from: { boxShadow: "0 0 20px rgba(249,115,22,0.3)" },
          to: { boxShadow: "0 0 40px rgba(249,115,22,0.6), 0 0 80px rgba(249,115,22,0.2)" },
        },
      },
    },
  },
  plugins: [],
};
