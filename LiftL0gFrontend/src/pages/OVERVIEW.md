# pages/ — Page Components

One component per route. Pages are assembled from sections and components,
and handle any page-level async state (Stripe calls, form submission).

Routes are defined in `App.tsx` using React Router v6.

---

## Pages

### `Home.tsx` — `/`

The landing page. Pure composition — imports and renders all 6 sections in order:

```
Hero → Problem → Features → Comparison → Testimonials → Download
```

No local state. No data fetching. Just layout.

---

### `Pricing.tsx` — `/pricing`

Full dedicated pricing page. Expands on the comparison section with:

**Sections:**
1. **Hero header** — "One plan. Unlimited gains."
2. **Pricing card** — The single Premium card with Stripe Checkout CTA
3. **Trust signals** — Stripe security badge, cancel anytime, instant activation
4. **Full feature comparison table** — Every feature listed with Free vs Premium columns
5. **FAQ accordion** — 5 common questions (billing, cancellation, cross-platform, payment methods, App Store vs web)

**Stripe checkout flow:**
```
User clicks "Get Premium Now"
  → POST /api/v1/stripe/create-checkout/ (with price_id, success_url, cancel_url)
  → Backend creates Stripe Checkout Session
  → Frontend redirects to session.url (Stripe-hosted checkout page)
  → User pays on Stripe
  → Stripe redirects to /success?session_id=cs_xxx  (or /pricing on cancel)
```

**States managed:**
- `loading` — disables button, shows spinner + "Redirecting to Stripe..."
- `error` — shows inline error message below the button (e.g. network failure)

**Design intent:** A single dedicated pricing page (separate from the landing page)
gives users a clean space to make the purchase decision without distractions.
The FAQ answers the most common objections ("can I cancel?", "what cards do you take?").

---

### `ManageSubscription.tsx` — `/manage-subscription`

Lets existing subscribers access the Stripe Customer Portal to:
- Update their payment method
- Download invoices / receipts
- Cancel their subscription

**Flow:**
```
User enters their account email
  → POST /api/v1/stripe/customer-portal/ { email }
  → Backend looks up User by email → finds their stripe_customer_id
  → Backend creates Stripe Billing Portal session
  → Frontend redirects to portal.url
  → User manages subscription on Stripe's hosted portal
  → Stripe sends them back to /manage-subscription when done
```

**States:**
- `idle` — email form
- `loading` — "Looking up your account..."
- `success` — green checkmark + "Redirecting to Stripe..." (with spinner)
- `error` — red inline error with specific messages:
  - 404 → "No account found for that email" (with tip to check app email)
  - 400 → "Invalid request" (bad input)
  - 5xx → Generic "something went wrong" with support email

**Security note (frontend):**
The backend is the security gate here — it verifies the email maps to a real user
with an active Stripe subscription before generating a portal URL. The frontend
just collects the email and handles UI states.

**Why email instead of login?**
The website doesn't have its own authentication system — users authenticate in the
mobile app. The email-lookup approach matches how the existing backend works and
avoids building a separate web auth flow.

---

### `Success.tsx` — `/success`

Post-checkout confirmation page. Shown after Stripe redirects back from a completed payment.

**Features:**
- Confetti particle burst on load (Framer Motion animated divs falling)
- "Welcome to Premium! 🎉" headline
- Checklist of everything just unlocked
- App Store + Google Play buttons to open the app and start using Premium

**URL param:** Stripe appends `?session_id=cs_xxx` to the success URL.
This can be used to call `GET /api/v1/stripe/session-status/` to confirm the payment
and display the user's email — currently shown as-is, could be expanded.

---

### `Cancel.tsx` — `/cancel`

Soft landing for users who abandoned the Stripe checkout flow.

**Tone:** Zero guilt. "No worries — nothing was charged."
Immediately shows what they're missing (mini feature list) and gives them
two paths: try again or ask a question.

**Why this matters:** A bad cancel page sends users away for good. A good cancel page
recovers some of them. The key is not making them feel bad for leaving.

---

### `Privacy.tsx` — `/privacy`

Privacy Policy page. Covers:
- What data is collected (account info, workout data, payment info, device info)
- How it's used (app functionality, billing, support)
- Third-party services (Stripe, RevenueCat, DigitalOcean, Google AdMob)
- Advertising note (free tier has ads, Premium doesn't)
- User rights (access, correction, deletion, export)
- Contact info

**Note on ads:** Free users see AdMob ads. This is explicitly disclosed here
and in the feature comparison. Premium's "zero ads" promise is a major selling point
and is legally supported by this disclosure.

---

### `Terms.tsx` — `/terms`

Terms of Service. Covers:
- Acceptance of terms
- Account registration responsibilities
- Premium subscription billing, cancellation, refund policy
- Usage limits (15 workouts/day, 15 gyms, etc. — mirrors the DB triggers in the backend)
- Prohibited conduct (no scraping, no abuse, no reverse engineering)
- Disclaimer of warranties (not a medical device)
- Limitation of liability

**Usage limits in ToS are important:** They legally back up the database-level
trigger limits in the Django backend. A user can't claim they didn't know.

---

### `NotFound.tsx` — `*`

404 page. Minimal, on-brand. Uses fitness humor:
> "Looks like this page skipped leg day."

Single CTA back to home. Dark themed, gradient 404 number.
