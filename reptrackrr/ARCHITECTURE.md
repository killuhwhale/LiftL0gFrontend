# RepTrackrr Frontend — Architecture

## What This Is

The marketing and membership website for the RepTrackrr fitness app.
It's a static React SPA that does two things:

1. **Converts visitors** — landing page, feature showcase, pricing, Stripe checkout
2. **Serves subscribers** — subscription management via Stripe Customer Portal

It is intentionally separate from the mobile app's backend (`ffbackend`) — this
site has its own dedicated Django API (`reptrackrr-backend`) that handles
web-specific concerns like Stripe Checkout and the Customer Portal.

---

## Tech Stack

| Layer | Choice | Why |
|---|---|---|
| Framework | React 19 + TypeScript | Industry standard, strong ecosystem |
| Build tool | Vite | Fast HMR, excellent DX, optimized output |
| Styling | Tailwind CSS v3 | Utility-first, consistent design system |
| Animation | Framer Motion | Best-in-class scroll animations + spring physics |
| Routing | React Router v6 | Client-side SPA routing |
| HTTP | Axios | Clean API, interceptors-ready |
| Payments | Stripe.js | Redirect-to-checkout model (no card data touches our servers) |
| Deployment | DigitalOcean (static) | Self-hosted Nginx serves the `dist/` build |

---

## Project Structure

```
reptrackrr/
├── public/
│   └── favicon.svg              — Orange "R" icon SVG
│
├── src/
│   ├── main.tsx                 — Entry point
│   ├── App.tsx                  — Router + Layout wrapper
│   ├── index.css                — Tailwind + global component classes
│   │
│   ├── config/
│   │   └── stripe.ts            — Env var config (Stripe keys, backend URL, app store links)
│   │
│   ├── components/              — Shared UI chrome
│   │   ├── Navbar.tsx           — Sticky nav with glassmorphism scroll effect
│   │   ├── Footer.tsx           — Links, social, copyright
│   │   └── AnimatedSection.tsx  — Scroll-triggered fade/slide wrapper
│   │
│   ├── sections/                — Landing page content blocks
│   │   ├── Hero.tsx             — Hook: headline + phone mockup + social proof
│   │   ├── Problem.tsx          — Pain points vs. our solution
│   │   ├── Features.tsx         — 6-card feature grid
│   │   ├── Comparison.tsx       — Free vs Premium pricing table
│   │   ├── Testimonials.tsx     — 3 user testimonials
│   │   └── Download.tsx         — App Store + Google Play CTA
│   │
│   └── pages/                   — One component per route
│       ├── Home.tsx             — / (assembles sections)
│       ├── Pricing.tsx          — /pricing (full page + FAQ + checkout)
│       ├── ManageSubscription.tsx — /manage-subscription (portal redirect)
│       ├── Success.tsx          — /success (post-checkout)
│       ├── Cancel.tsx           — /cancel (abandoned checkout)
│       ├── Privacy.tsx          — /privacy
│       ├── Terms.tsx            — /terms
│       └── NotFound.tsx         — * (404)
│
├── .env.example                 — Template for environment variables
├── tailwind.config.js           — Design tokens + custom animations
├── index.html                   — HTML shell with meta/OG tags
└── vite.config.ts               — Vite build config
```

---

## Payment Flow

```
┌─────────────────────────────────────────────────────────────────┐
│  /pricing  →  "Get Premium" click                               │
│                    │                                            │
│         POST /api/v1/stripe/create-checkout/                    │
│           { price_id, success_url, cancel_url }                 │
│                    │                                            │
│         ┌─── Django Backend ───┐                               │
│         │  stripe.checkout.    │                               │
│         │  Session.create()    │                               │
│         └──────────────────────┘                               │
│                    │                                            │
│         { session_id, url }                                     │
│                    │                                            │
│    window.location.href = stripe checkout URL                   │
│                    │                                            │
│    ┌─── Stripe Hosted Checkout ───┐                            │
│    │  User enters card details    │                            │
│    │  Stripe processes payment    │                            │
│    └──────────────────────────────┘                            │
│                    │                                            │
│    success → /success?session_id=cs_xxx                        │
│    cancel  → /cancel                                            │
│                                                                 │
│    Meanwhile: Stripe fires webhook → backend updates user       │
└─────────────────────────────────────────────────────────────────┘
```

## Subscription Management Flow

```
┌─────────────────────────────────────────────────────────────────┐
│  /manage-subscription  →  User enters email                     │
│                    │                                            │
│         POST /api/v1/stripe/customer-portal/                    │
│           { email: "user@example.com" }                         │
│                    │                                            │
│         ┌─── Django Backend ───────────────────┐               │
│         │  User.objects.get(email=email)        │               │
│         │  stripe.billing_portal.Session.create │               │
│         └──────────────────────────────────────┘               │
│                    │                                            │
│         { url: "https://billing.stripe.com/..." }              │
│                    │                                            │
│    window.location.href = Stripe Customer Portal               │
│                                                                 │
│    ┌─── Stripe Billing Portal ────────────────┐               │
│    │  Update card, view invoices, cancel sub  │               │
│    └──────────────────────────────────────────┘               │
│                    │                                            │
│    Returns to: /manage-subscription                            │
└─────────────────────────────────────────────────────────────────┘
```

---

## Design System

**Color palette:**

| Token | Hex | Usage |
|---|---|---|
| `brand-dark` | `#0A0A0F` | Page background |
| `brand-darker` | `#060608` | Footer background |
| `brand-card` | `#111118` | Card backgrounds |
| `brand-navy` | `#1A1A2E` | Elevated card surfaces |
| `brand-border` | `#2A2A3E` | Borders, dividers |
| `orange-500` | `#F97316` | Primary brand color — CTAs, accents, highlights |
| `amber-400` | `#FB923C` | Gradient partner to orange |

**Typography:** Inter (Google Fonts) — clean, modern, athletic feel.
Font weights used: 400 (body), 500 (UI), 600 (semi-bold), 700 (bold), 900 (display/black).

**Animation principles:**
- Hero: entrance animations on load (staggered, 0.1s apart)
- Below fold: scroll-triggered, `once: true` (no repeat)
- Hover: 200ms transitions, max 6px lift, subtle glow
- Loading: spinner + disabled state for any async action

---

## Deployment

The `dist/` folder from `npm run build` is a fully static site.
Serve it with Nginx — any route (`/pricing`, `/success`, etc.) must return `index.html`
so React Router handles navigation client-side.

```nginx
location / {
    try_files $uri $uri/ /index.html;
}
```

See `../reptrackrr-backend/README.md` for the full Nginx + DigitalOcean setup guide.

---

## Related Projects

| Project | Path | Purpose |
|---|---|---|
| This frontend | `~/ws_js/reptrackrr` | Marketing site + web membership |
| Web API backend | `~/ws_js/reptrackrr-backend` | Django API for this site |
| Mobile app | `~/ws_py/LiftL0g` | React Native / Expo mobile app |
| App backend | `~/ws_py/ffbackend` | Django API for the mobile app |
