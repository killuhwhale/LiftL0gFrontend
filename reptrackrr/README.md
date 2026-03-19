# RepTrackrr — Landing Page

Marketing website for the RepTrackrr fitness tracking app. Built with React + Vite + Tailwind CSS, integrated with Stripe for membership purchases.

## Stack

- **React 19** + **TypeScript**
- **Vite** — fast builds, great DX
- **Tailwind CSS v3** — utility-first styling
- **Framer Motion** — scroll animations & transitions
- **React Router v6** — client-side routing
- **Stripe.js** — checkout session initiation
- **Axios** — API calls to Django backend

## Pages

| Route | Description |
|-------|-------------|
| `/` | Landing page (Hero, Features, Comparison, Testimonials, Download) |
| `/pricing` | Full pricing page with Stripe Checkout + FAQ |
| `/manage-subscription` | Stripe Customer Portal redirect |
| `/success` | Post-checkout success |
| `/cancel` | Checkout cancelled |
| `/privacy` | Privacy Policy |
| `/terms` | Terms of Service |

## Setup

```bash
cp .env.example .env.local
# Fill in your values (Stripe keys, backend URL, store links)
npm install
npm run dev
```

## Environment Variables

| Variable | Description |
|----------|-------------|
| `VITE_STRIPE_PUBLISHABLE_KEY` | Stripe publishable key (pk_live_xxx) |
| `VITE_STRIPE_PRICE_ID` | Stripe Price ID for Premium membership |
| `VITE_BACKEND_URL` | Django backend URL (e.g. https://api.reptrackrr.com) |
| `VITE_APP_STORE_URL` | iOS App Store link |
| `VITE_PLAY_STORE_URL` | Google Play Store link |
| `VITE_MEMBERSHIP_PRICE` | Display price (e.g. $9.99) |

## Backend Endpoints Expected

The frontend calls these Django endpoints:

| Endpoint | Method | Purpose |
|----------|--------|---------|
| `/hooks/stripe/create-checkout/` | POST | Create Stripe Checkout Session |
| `/hooks/stripe/customer-portal/` | POST | Get Customer Portal URL by email |

### create-checkout payload
```json
{ "price_id": "price_xxx", "success_url": "https://...", "cancel_url": "https://..." }
```
Returns: `{ "session_id": "cs_xxx" }` or `{ "checkout_url": "https://..." }`

### customer-portal payload
```json
{ "email": "user@example.com" }
```
Returns: `{ "url": "https://billing.stripe.com/..." }`

## Build & Deploy

```bash
npm run build    # Outputs to dist/
```

Deploy `dist/` to DigitalOcean App Platform, Spaces, or Droplet with Nginx.

### Nginx config snippet (Droplet)
```nginx
server {
    listen 80;
    server_name reptrackrr.com www.reptrackrr.com;
    root /var/www/reptrackrr/dist;
    index index.html;

    # SPA routing — all routes serve index.html
    location / {
        try_files $uri $uri/ /index.html;
    }
}
```
