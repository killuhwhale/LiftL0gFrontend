/**
 * Tailwind config — colors sourced from LiftL0g DarkTheme palette
 * (~/ws_py/LiftL0g/app/_layout.tsx)
 */
/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          // ── Core brand (from app primary.main + AWE_Green) ──
          primary:  "#005aff",   // app primary.main — main CTA blue
          teal:     "#00d1b2",   // app AWE_Green — "looks good in gradient"
          sky:      "#38bdf8",   // app d_accent sky-400
          action:   "#00a896",   // app IP_Swipe_bg

          // ── Surfaces (from app backgroundColor / IP_Label_bg) ──
          dark:     "#0f172a",   // app bg = slate-900
          darker:   "#0a0f1e",   // slightly deeper for footer
          surface:  "#1e293b",   // slate-800 — card backgrounds
          card:     "#162032",   // custom navy card
          navy:     "#1e1e1e",   // app IP_Label_bg
          input:    "#121212",   // app IP_TextInput_bg

          // ── Borders ──
          border:   "#334155",   // slate-700
          borderAlt:"#475569",   // slate-600

          // ── Secondary accents ──
          violet:   "#8b5cf6",   // app tertiary violet-500
          rose:     "#881337",   // app secondary rose-900
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "hero-glow":
          "radial-gradient(ellipse 80% 50% at 50% -20%, rgba(0,90,255,0.18), transparent)",
        "teal-glow":
          "radial-gradient(ellipse 60% 40% at 50% 50%, rgba(0,209,178,0.15), transparent)",
        "primary-glow":
          "radial-gradient(ellipse 60% 40% at 50% 50%, rgba(0,90,255,0.2), transparent)",
      },
      animation: {
        "float-slow":  "float 6s ease-in-out infinite",
        "pulse-slow":  "pulse 4s ease-in-out infinite",
        "glow-blue":   "glowBlue 2s ease-in-out infinite alternate",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%":      { transform: "translateY(-20px)" },
        },
        glowBlue: {
          from: { boxShadow: "0 0 20px rgba(0,90,255,0.3)" },
          to:   { boxShadow: "0 0 40px rgba(0,90,255,0.6), 0 0 80px rgba(0,209,178,0.15)" },
        },
      },
    },
  },
  plugins: [],
};
