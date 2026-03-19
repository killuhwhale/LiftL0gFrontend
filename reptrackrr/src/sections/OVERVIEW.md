# sections/ — Landing Page Sections

These are the content blocks that make up the `/` home page, assembled in order by `pages/Home.tsx`.
Each section is a self-contained component with its own copy, layout, and animations.

The order is deliberate — it follows a classic marketing narrative arc:

```
Hook → Problem → Solution → Features → Proof → CTA → Download
```

---

## Section Order & Purpose

### 1. `Hero.tsx` — The Hook

**Goal:** Stop the scroll. Tell the user exactly what the app does in 2 seconds.

**Elements:**
- **Headline** — "Track Every Rep. Unlock Every Gain." — action-oriented, benefit-focused
- **Subheadline** — One sentence on the emotional promise ("proves you're getting stronger")
- **Dual CTAs** — "Get Premium" (primary, orange) + "Download Free" (ghost) — covers both
  visitor intents: ready to buy vs. just browsing
- **Animated phone mockup** — A fake app UI rendered in pure CSS/JSX showing:
  - A live workout session with exercise names, sets, and weights
  - A "PR 🔥" badge on personal records (emotional trigger)
  - A strength trend chart with animated bars
  - Floating badges: "New PR! 🎉" and "+23% volume this month"
- **Social proof strip** — "4.8 App Store ⭐⭐⭐⭐⭐ · 10,000+ athletes" — trust, immediately
- **Background** — Radial orange glow + subtle grid pattern. Energy without noise.

**Why a fake phone vs. real screenshots?**
Real screenshots age quickly and require asset updates. The CSS mockup is always fresh,
always on-brand, and shows *exactly* the data we want to highlight (including fake PRs).

---

### 2. `Problem.tsx` — The Problem

**Goal:** Make the visitor feel understood. Validate their frustration with other apps.

**Structure:** Two-column layout:
- **Left (red)** — "Other apps" — list of pain points with ✕ icons
- **Right (orange)** — "RepTrackrr" — list of solutions with ✓ icons

**Pain points highlighted:**
- Cluttered UIs that interrupt mid-set
- No real progress visualization
- Paying for unused plans
- Ads mid-workout
- No proof you're actually getting stronger

**Design intent:** The red-vs-orange color contrast reinforces "bad vs good" at a glance.
Even if a visitor skims, they absorb the contrast.

---

### 3. `Features.tsx` — The Solution (detailed)

**Goal:** Show exactly what you get. Make each feature feel tangible.

**Layout:** 3-column responsive grid of cards. Each card has:
- Colored icon in a matching background pill
- Title + "Premium" badge if it's a paid feature
- 2-sentence description — specific, not vague
- "Included in Premium / Free for everyone" footer line

**The 6 features:**
| Feature | Tier | Why it matters |
|---|---|---|
| Visualize Progress | Free | Core differentiator — charts prove gains |
| AI Workout Generator | Premium | High perceived value, modern hook |
| World-Class Plans | Premium | Reduces decision fatigue — just follow the plan |
| 15 Workouts/Day | Premium | Removes the #1 free-tier frustration |
| Gyms & Classes | Premium | Opens a B2B angle (coaches, boxes) |
| Zero Ads | Premium | Direct contrast to the free-tier pain |

Cards animate in with staggered delays on scroll, and lift 6px on hover.

---

### 4. `Comparison.tsx` — Pricing Comparison

**Goal:** Make the upgrade decision feel obvious, not reluctant.

**Structure:** Side-by-side Free vs. Premium cards. Premium card has:
- Orange glow border (stands out visually without being aggressive)
- "MOST POPULAR" badge
- Full feature checklist with ✓ (orange) and ✕ (muted gray)
- Single CTA button: "Get Premium"

**Trust badges below:** "🔒 Secured by Stripe · ✅ Cancel anytime · 💳 No hidden fees · 📱 iOS & Android"

**Philosophy:** Don't hide the price or make users click to find it.
Transparent pricing = fewer abandoned checkouts = higher conversion.

---

### 5. `Testimonials.tsx` — Social Proof

**Goal:** Show real use cases via relatable personas.

**3 testimonials cover 3 different user types:**
- **Marcus T.** — Solo powerlifter, loves the progress charts (appeals to data-driven athletes)
- **Sarah K.** — CrossFit coach, uses Gyms & Classes feature (opens the coach/B2B angle)
- **James R.** — Beginner, AI gave him a plan, doubled his squat (appeals to newcomers)

Each card has: star rating, quote, avatar (gradient circle with initials), name, and role.

Initials-as-avatars are a deliberate choice — they look clean, they avoid fake stock photos,
and they scale to any color scheme.

---

### 6. `Download.tsx` — App Download CTA

**Goal:** Capture visitors who aren't ready to buy Premium but *are* ready to download.

The free app is the top of the funnel. Get them in, convert them later.

**Elements:**
- Prominent headline: "Start free. Upgrade when you're ready."
- iOS App Store button (with real Apple logo SVG)
- Google Play button (with real Google Play logo SVG)
- Both link to `APP_CONFIG.appStoreUrl` / `APP_CONFIG.playStoreUrl` from config

**Background:** Contained in a dark card with an orange radial glow — makes it feel
like a stage rather than a footer afterthought.
