import { useState } from "react";

import { Check, X, Zap, Shield, RefreshCw, ChevronDown, ChevronUp } from "lucide-react";
import AnimatedSection from "../components/AnimatedSection";
import { STRIPE_CONFIG, APP_CONFIG } from "../config/stripe";
import axios from "axios";

const features = [
  { label: "Workout logging", free: true, premium: true },
  { label: "Basic progress charts", free: true, premium: true },
  { label: "Exercise library", free: "Basic", premium: "Full (500+)" },
  { label: "Workouts per day", free: "1", premium: "15" },
  { label: "Ad-free experience", free: false, premium: true },
  { label: "AI workout generator", free: false, premium: true },
  { label: "World-class plans", free: false, premium: true },
  { label: "Create Gyms & Classes", free: false, premium: true },
  { label: "Priority support", free: false, premium: true },
];

const faqs = [
  {
    q: "How does billing work?",
    a: "RepTrackrr Premium is a monthly subscription charged through Stripe. You'll be billed once per month on the date you subscribed. You can cancel at any time from the Manage Subscription page, and you'll retain access until the end of your current billing period.",
  },
  {
    q: "Can I cancel at any time?",
    a: "Yes, absolutely. There are no contracts or lock-ins. Cancel your subscription from the Manage Subscription page and you won't be charged again. You'll keep premium access until your current period ends.",
  },
  {
    q: "Does this work on both iOS and Android?",
    a: "Yes! The RepTrackrr app is available on both iOS (App Store) and Android (Google Play). Your premium subscription works across all your devices.",
  },
  {
    q: "What payment methods are accepted?",
    a: "We accept all major credit and debit cards (Visa, Mastercard, American Express, Discover) through Stripe, a secure payment processor trusted by millions of businesses.",
  },
  {
    q: "I already have Premium from the app store. Do I need to subscribe again?",
    a: "In-app purchases on iOS/Android are handled separately through Apple/Google. This website offers web-based subscriptions through Stripe. Your premium access is tied to your account email regardless of how you subscribed.",
  },
];

export default function Pricing() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const handleCheckout = async () => {
    setLoading(true);
    setError("");

    try {
      // Call backend to create Stripe Checkout Session
      const response = await axios.post(
        `${STRIPE_CONFIG.backendUrl}/hooks/stripe/create-checkout/`,
        {
          price_id: STRIPE_CONFIG.priceId,
          success_url: `${window.location.origin}/success`,
          cancel_url: `${window.location.origin}/pricing`,
        }
      );

      const { session_id, checkout_url } = response.data;

      if (checkout_url) {
        window.location.href = checkout_url;
        return;
      }

      if (session_id) {
        // Fallback: if no checkout_url but have session_id
        window.location.href = `https://checkout.stripe.com/pay/${session_id}`;
      }
    } catch (err: any) {
      console.error("Checkout error:", err);
      setError(
        err?.response?.data?.detail ||
        "Unable to start checkout. Please try again or contact support."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen pt-24 pb-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <AnimatedSection className="text-center mb-16">
          <span className="section-label mb-4">Pricing</span>
          <h1 className="text-4xl sm:text-6xl font-black text-white mb-4 mt-6">
            One plan.{" "}
            <span className="gradient-text">Unlimited gains.</span>
          </h1>
          <p className="text-slate-400 text-xl max-w-xl mx-auto">
            Unlock your full potential with RepTrackrr Premium.
            Cancel anytime, no questions asked.
          </p>
        </AnimatedSection>

        {/* Pricing Card */}
        <AnimatedSection delay={0.1} className="max-w-md mx-auto mb-16">
          <div
            className="rounded-3xl border border-orange-500/40 p-8 glow-orange relative"
            style={{ background: "linear-gradient(145deg, #1A1A2E, #111118)" }}
          >
            {/* Badge */}
            <div className="absolute -top-4 left-1/2 -translate-x-1/2">
              <span className="px-5 py-1.5 rounded-full text-sm font-bold"
                style={{ background: "linear-gradient(135deg, #F97316, #FB923C)", color: "white" }}>
                ⚡ MOST POPULAR
              </span>
            </div>

            <div className="text-center mb-8 pt-2">
              <p className="text-orange-400 font-semibold mb-2">Premium Membership</p>
              <div className="flex items-baseline justify-center gap-2">
                <span className="text-6xl font-black text-white">{APP_CONFIG.price}</span>
                <span className="text-slate-400">/month</span>
              </div>
              <p className="text-slate-500 text-sm mt-2">Billed monthly · Cancel anytime</p>
            </div>

            {/* Features list */}
            <ul className="space-y-3 mb-8">
              {[
                "Everything in Free, plus:",
                "Zero ads forever",
                "Up to 15 workouts per day",
                "AI-powered workout generator",
                "World-class training plans",
                "Create Gyms & Classes",
                "Priority support",
              ].map((item, i) => (
                <li key={i} className={`flex items-center gap-3 ${i === 0 ? "text-slate-500 text-sm" : ""}`}>
                  {i > 0 && <Check className="w-4 h-4 text-orange-400 shrink-0" />}
                  <span className={i === 0 ? "text-slate-500 text-sm font-medium" : "text-slate-200 text-sm"}>
                    {item}
                  </span>
                </li>
              ))}
            </ul>

            {error && (
              <div className="mb-4 p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm text-center">
                {error}
              </div>
            )}

            <button
              onClick={handleCheckout}
              disabled={loading}
              className="btn-primary w-full text-base py-4 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  Redirecting to Stripe...
                </span>
              ) : (
                <span className="flex items-center justify-center gap-2">
                  <Zap className="w-4 h-4" />
                  Get Premium Now
                </span>
              )}
            </button>
          </div>
        </AnimatedSection>

        {/* Trust signals */}
        <AnimatedSection delay={0.2} className="flex flex-wrap justify-center gap-8 mb-20">
          {[
            { icon: Shield, text: "Secured by Stripe" },
            { icon: RefreshCw, text: "Cancel anytime" },
            { icon: Check, text: "Instant activation" },
          ].map(({ icon: Icon, text }) => (
            <div key={text} className="flex items-center gap-2 text-slate-400">
              <Icon className="w-4 h-4 text-orange-400" />
              <span className="text-sm">{text}</span>
            </div>
          ))}
        </AnimatedSection>

        {/* Feature Comparison Table */}
        <AnimatedSection className="mb-20">
          <h2 className="text-2xl font-bold text-white text-center mb-8">Full Feature Comparison</h2>
          <div className="card overflow-hidden">
            <div className="grid grid-cols-3 bg-brand-navy p-4 text-xs font-semibold uppercase tracking-widest text-slate-400 border-b border-brand-border">
              <span>Feature</span>
              <span className="text-center">Free</span>
              <span className="text-center text-orange-400">Premium</span>
            </div>
            {features.map((f, i) => (
              <div
                key={f.label}
                className={`grid grid-cols-3 p-4 items-center ${
                  i % 2 === 0 ? "bg-transparent" : "bg-white/[0.02]"
                } border-b border-brand-border/50 last:border-0`}
              >
                <span className="text-slate-300 text-sm">{f.label}</span>
                <span className="text-center">
                  {typeof f.free === "boolean" ? (
                    f.free ? (
                      <Check className="w-4 h-4 text-green-400 mx-auto" />
                    ) : (
                      <X className="w-4 h-4 text-slate-600 mx-auto" />
                    )
                  ) : (
                    <span className="text-slate-400 text-sm">{f.free}</span>
                  )}
                </span>
                <span className="text-center">
                  {typeof f.premium === "boolean" ? (
                    f.premium ? (
                      <Check className="w-4 h-4 text-orange-400 mx-auto" />
                    ) : (
                      <X className="w-4 h-4 text-slate-600 mx-auto" />
                    )
                  ) : (
                    <span className="text-orange-400 text-sm font-medium">{f.premium}</span>
                  )}
                </span>
              </div>
            ))}
          </div>
        </AnimatedSection>

        {/* FAQ */}
        <AnimatedSection>
          <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
          <div className="space-y-3 max-w-2xl mx-auto">
            {faqs.map((faq, i) => (
              <div key={i} className="card">
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between p-5 text-left"
                >
                  <span className="font-medium text-white text-sm pr-4">{faq.q}</span>
                  {openFaq === i ? (
                    <ChevronUp className="w-4 h-4 text-orange-400 shrink-0" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-slate-500 shrink-0" />
                  )}
                </button>
                {openFaq === i && (
                  <div className="px-5 pb-5 border-t border-brand-border pt-4">
                    <p className="text-slate-400 text-sm leading-relaxed">{faq.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </div>
  );
}
