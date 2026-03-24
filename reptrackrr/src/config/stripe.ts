export const STRIPE_CONFIG = {
  publishableKey: import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY || "",
  // Default price (Plus $9/mo subscription)
  priceId: import.meta.env.VITE_STRIPE_PRICE_ID || "",
  // Individual prices
  priceIdPlus: import.meta.env.VITE_STRIPE_PRICE_ID_PLUS || "",
  priceIdPro: import.meta.env.VITE_STRIPE_PRICE_ID_PRO || "",
  priceIdCoaches: import.meta.env.VITE_STRIPE_PRICE_ID_COACHES || "",
  // AI Credit packs (one-time purchases)
  creditPriceStarter: import.meta.env.VITE_STRIPE_CREDIT_PRICE_STARTER || "price_1TDsVQGjKlPKN3XK7wY16yQb",
  creditPricePopular: import.meta.env.VITE_STRIPE_CREDIT_PRICE_POPULAR || "price_1TDsVQGjKlPKN3XKyGB2Vhft",
  creditPricePro:     import.meta.env.VITE_STRIPE_CREDIT_PRICE_PRO     || "price_1TDsVRGjKlPKN3XKDOWj1CQ8",
  // Backend — ffbackend (main app DB, shared with mobile app)
  backendUrl: import.meta.env.VITE_BACKEND_URL ?? "https://api.liftl0g.com",
};

export const APP_CONFIG = {
  appStoreUrl: import.meta.env.VITE_APP_STORE_URL || "https://apps.apple.com",
  playStoreUrl: import.meta.env.VITE_PLAY_STORE_URL || "https://play.google.com",
  price: import.meta.env.VITE_MEMBERSHIP_PRICE || "$9.99",
  appName: "LiftL0g",
};
