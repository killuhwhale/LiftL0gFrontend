# config/ — App Configuration

Centralizes all runtime configuration so nothing is hardcoded in components.

## Files

### `stripe.ts`

Exports two config objects read from Vite environment variables:

**`STRIPE_CONFIG`**
```ts
{
  publishableKey: string  // Stripe pk_live_xxx (used to init Stripe.js)
  priceId: string         // The Price ID for the Premium membership product
  backendUrl: string      // Base URL of the Django API (e.g. https://api.reptrackrr.com)
}
```

**`APP_CONFIG`**
```ts
{
  appStoreUrl: string     // iOS App Store link
  playStoreUrl: string    // Google Play Store link
  price: string           // Display price string (e.g. "$9.99") — purely cosmetic
  appName: string         // "RepTrackrr"
}
```

## Environment Variables

Set these in `.env.local` (never commit this file):

| Variable | Example | Used for |
|---|---|---|
| `VITE_STRIPE_PUBLISHABLE_KEY` | `pk_live_xxx` | Stripe.js init |
| `VITE_STRIPE_PRICE_ID` | `price_xxx` | Sent to backend for checkout |
| `VITE_BACKEND_URL` | `https://api.reptrackrr.com` | All API calls |
| `VITE_APP_STORE_URL` | `https://apps.apple.com/...` | Download buttons |
| `VITE_PLAY_STORE_URL` | `https://play.google.com/...` | Download buttons |
| `VITE_MEMBERSHIP_PRICE` | `$9.99` | Display only on pricing page |

## Why Centralize This?

- **One place to swap keys** — switching from test to live Stripe is a one-line `.env` change
- **No magic strings** — components import from config, never hardcode URLs
- **Easy to audit** — grep `STRIPE_CONFIG` to find every place Stripe is used
