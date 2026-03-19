# src/ — Source Root

The entire RepTrackrr frontend lives here. It's a single-page React app built with Vite and TypeScript.

## How It's Organized

```
src/
├── main.tsx          — Entry point. Mounts <App /> into the DOM.
├── App.tsx           — Root component. Sets up React Router + shared Layout.
├── index.css         — Global styles: Tailwind directives + reusable CSS classes.
│
├── config/           — App-wide configuration (Stripe keys, env vars, URLs)
├── components/       — Reusable UI building blocks (Navbar, Footer, AnimatedSection)
├── sections/         — Large content sections used on the landing page
└── pages/            — Full page components, one per route
```

## Data Flow

There is no global state manager. Pages are mostly static content with a few async
flows (Stripe checkout, customer portal lookup). Those are handled locally with
`useState` + `axios` calls directly in the page components.

```
User action (button click)
  → axios POST to Django backend (VITE_BACKEND_URL)
  → Backend creates Stripe session / portal URL
  → Frontend redirects to Stripe
  → Stripe redirects back to /success or /cancel
```

## Style System

All styling lives in `index.css` as Tailwind utility classes + a small set of
reusable component classes:

| Class | What it does |
|---|---|
| `.btn-primary` | Orange gradient CTA button with glow shadow |
| `.btn-ghost` | Outlined secondary button, glows orange on hover |
| `.card` | Dark navy card with subtle border |
| `.section-label` | Small orange pill badge used above section titles |
| `.gradient-text` | Orange→amber gradient applied to text |
| `.glass-nav` | Frosted-glass background for the sticky navbar |
| `.feature-card` | Card with hover lift + orange border glow |
| `.glow-orange` | Box shadow that makes elements pulse orange |

## Design Principles

- **Dark first.** Background is `#0A0A0F` — near-black. Everything else layers on top.
- **Orange is the brand.** `#F97316` (Tailwind `orange-500`) is used for every CTA,
  accent, and highlight. It represents energy, intensity, and fire.
- **Motion on scroll.** Every section fades/slides in as it enters the viewport
  (Framer Motion `useInView`). Nothing is animated on load except the hero.
- **No clutter.** Copy is tight, features are scannable, CTAs are obvious.
