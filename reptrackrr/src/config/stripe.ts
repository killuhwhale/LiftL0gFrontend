export const STRIPE_CONFIG = {
  publishableKey: import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY || "",
  priceId: import.meta.env.VITE_STRIPE_PRICE_ID || "",
  backendUrl: import.meta.env.VITE_BACKEND_URL || "https://api.reptrackrr.com",
};

export const APP_CONFIG = {
  appStoreUrl: import.meta.env.VITE_APP_STORE_URL || "https://apps.apple.com",
  playStoreUrl: import.meta.env.VITE_PLAY_STORE_URL || "https://play.google.com",
  price: import.meta.env.VITE_MEMBERSHIP_PRICE || "$9.99",
  appName: "RepTrackrr",
};
