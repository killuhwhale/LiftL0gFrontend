/**
 * RepTrackrr Brand Colors
 *
 * Sourced directly from ~/ws_py/LiftL0g/app/_layout.tsx — DarkTheme palette.
 * This ensures the sales site visually matches the mobile app.
 *
 * DO NOT hardcode hex values in components — import from here or use the
 * Tailwind tokens defined in tailwind.config.js (which reference these same values).
 */

export const APP_COLORS = {
  // ── Core Brand ───────────────────────────────────────────────────────────
  /** Primary interactive color — buttons, CTAs, links */
  primary: "#005aff",

  /** Teal — "looks good in gradient" (AWE_Green from app theme) */
  teal: "#00d1b2",

  /** Sky blue — accent, focus states (app: d_accent = sky-400) */
  sky: "#38bdf8",

  /** Swipe/action teal */
  action: "#00a896",

  // ── Surfaces ─────────────────────────────────────────────────────────────
  /** App background (slate-900) */
  background: "#0f172a",

  /** Slightly lighter surface for cards */
  surface: "#1e293b",

  /** Deep card / input background (IP_Label_bg) */
  card: "#1e1e1e",

  /** Input field background */
  input: "#121212",

  /** Elevated navy surface */
  navy: "#162032",

  // ── Borders ───────────────────────────────────────────────────────────────
  border: "#334155",       // slate-700
  borderLight: "#475569",  // slate-600

  // ── Text ──────────────────────────────────────────────────────────────────
  textPrimary: "#f8fafc",   // slate-50 (app: d_text)
  textMuted: "#94a3b8",     // slate-400
  textLight: "#cbd5e1",     // slate-300 (app: d_lightGray)
  textDim: "#64748b",       // slate-500 (app: d_gray)

  // ── Secondary accents (from app theme) ───────────────────────────────────
  /** App secondary — deep rose (used sparingly) */
  rose: "#881337",

  /** App tertiary — violet */
  violet: "#8b5cf6",

  // ── Semantic ──────────────────────────────────────────────────────────────
  success: "#00d1b2",    // reuses teal (app: AWE_Green)
  error: "#DB4437",      // app: AWE_Red
  warning: "#F4B400",    // app: AWE_Yellow
  info: "#4285F4",       // app: AWE_Blue

  // ── Gradients (as CSS strings) ────────────────────────────────────────────
  gradientPrimary: "linear-gradient(135deg, #005aff, #38bdf8)",
  gradientTeal: "linear-gradient(135deg, #005aff, #00d1b2)",
  gradientBrand: "linear-gradient(135deg, #005aff 0%, #00a896 50%, #00d1b2 100%)",
} as const;
