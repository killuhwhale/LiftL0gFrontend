# components/ — Reusable UI Components

Small, focused building blocks shared across pages and sections.
These are layout/chrome components — not page-specific content.

## Components

---

### `Navbar.tsx`

The sticky top navigation bar. Behavior:

- **Transparent on load** — blends into the hero gradient
- **Glass effect on scroll** — `backdrop-filter: blur` activates once user scrolls 20px
- **Logo** — Dumbbell icon + "RepTrackrr" wordmark with gradient on the second word
- **Desktop nav** — text links: Features, Pricing, Manage Subscription
- **Mobile** — hamburger menu collapses into a slide-down drawer
- **CTA** — "Get Premium" orange button always visible, routes to `/pricing`

The glassmorphism effect is what makes the navbar feel premium without being
heavy — it signals "this is a modern product" immediately.

---

### `Footer.tsx`

Standard site footer. Split into 4 columns on desktop, stacked on mobile:

- **Brand column** — Logo, tagline, social links (Twitter, Instagram, email)
- **Product links** — Features, Pricing, Download App
- **Support links** — Manage Subscription, Privacy Policy, Terms, Contact
- **Copyright bar** — Year auto-updates via `new Date().getFullYear()`

Kept intentionally minimal — a footer should be functional, not a second landing page.

---

### `AnimatedSection.tsx`

A wrapper component that fades/slides its children into view when they
enter the viewport. Used on virtually every section below the hero fold.

**Props:**
```ts
children: ReactNode       // Whatever you want to animate
className?: string        // Passed through to the wrapper div
delay?: number            // Stagger delay in seconds (default: 0)
direction?: "up" | "left" | "right" | "none"  // Slide direction (default: "up")
```

**How it works:**
- Uses Framer Motion's `useInView` hook with `{ once: true }` — animates in once, stays visible
- `margin: "-80px"` means animation triggers slightly *before* the element reaches the center
- The easing curve `[0.21, 0.47, 0.32, 0.98]` is a custom ease-out that feels snappy but smooth

**Design rationale:**
Rather than animating everything on the hero load (overwhelming), we use
scroll-triggered animations to give each section its moment as the user discovers it.
This makes the page feel "alive" without being distracting.
