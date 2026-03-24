import { useState } from "react";

import { Check, X, Zap, Shield, RefreshCw, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import AnimatedSection from "../components/AnimatedSection";
import { STRIPE_CONFIG, APP_CONFIG } from "../config/stripe";
import { useToast } from "../components/Toast";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { saveReturnTo } from "../utils/authRedirect";
import axios from "axios";

const features = [
  { label: "Workout logging", free: true, premium: true },
  { label: "Progress charts", free: true, premium: true },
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
    a: "LiftL0g Premium is a monthly subscription billed through Stripe. You're charged once per month on your signup date. Cancel anytime from the Manage Subscription page — you keep access until the end of your billing period.",
  },
  {
    q: "Can I cancel at any time?",
    a: "Yes, absolutely — no contracts, no lock-ins. Cancel from Manage Subscription and you won't be charged again. You'll keep Premium access until your current period ends.",
  },
  {
    q: "Does this work on both iOS and Android?",
    a: "Yes. LiftL0g is available on the App Store and Google Play. One Premium subscription works across all your devices.",
  },
  {
    q: "What payment methods are accepted?",
    a: "All major credit and debit cards via Stripe — Visa, Mastercard, Amex, Discover. Stripe is PCI-DSS Level 1 certified; we never see your card details.",
  },
  {
    q: "I already have Premium from the App Store. Do I need to subscribe again?",
    a: "No. In-app purchases (iOS/Android) are managed separately through Apple/Google. This page is for web subscriptions through Stripe. Your Premium access is tied to your account email regardless of how you subscribed.",
  },
];

export default function Pricing() {
  const [loading, setLoading] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const { error: toastError } = useToast();
  const { isPremium, isLoggedIn, user } = useAuth();
  const navigate = useNavigate();

  const handleCheckout = async () => {
    if (!isLoggedIn) {
      saveReturnTo(window.location.pathname);
      navigate("/sign-in");
      return;
    }
    setLoading(true);

    try {
      const token = localStorage.getItem("liftl0g_access");
      const response = await axios.post(
        `${STRIPE_CONFIG.backendUrl}/api/v1/hooks/create_checkout/`,
        {
          price_id: STRIPE_CONFIG.priceId,
          success_url: `${window.location.origin}/success`,
          cancel_url: `${window.location.origin}/pricing`,
          ...(user?.email ? { email: user.email } : {}),
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      const { url, session_id } = response.data;

      if (url) {
        window.location.href = url;
        return;
      }

      if (session_id) {
        // Fallback: if backend only returns session_id, construct the checkout URL
        // stripe.redirectToCheckout is deprecated in newer Stripe.js versions
        window.location.href = `https://checkout.stripe.com/c/pay/${session_id}`;
      }
    } catch (err: any) {
      setLoading(false);
      const msg =
        err?.response?.data?.detail ||
        err?.response?.data?.error ||
        "Unable to start checkout. Please try again.";
      toastError("Checkout failed", msg);
    }
  };

  return (
    <div className="min-h-screen pt-24 pb-24">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* ── Header ── */}
        <AnimatedSection className="text-center mb-16">
          <span className="section-label mb-4">Pricing</span>
          <h1 className="text-4xl sm:text-6xl font-black text-white mb-4 mt-6">
            One plan.{" "}
            <span className="gradient-text">Unlimited gains.</span>
          </h1>
          <p className="text-slate-400 text-xl max-w-xl mx-auto">
            Everything unlocked. Cancel anytime. No BS.
          </p>
        </AnimatedSection>

        {/* ── Pricing card ── */}
        <AnimatedSection delay={0.1} className="max-w-md mx-auto mb-16">
          <motion.div
            whileHover={{ scale: 1.01 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="rounded-3xl border border-brand-primary/40 p-8 glow-primary relative"
            style={{ background: "linear-gradient(145deg, #1e293b, #0f172a)" }}
          >
            <div className="absolute -top-4 left-1/2 -translate-x-1/2">
              <span className="px-5 py-1.5 rounded-full text-sm font-bold"
                style={{ background: "linear-gradient(135deg, #005aff, #38bdf8)", color: "white" }}>
                ⚡ MOST POPULAR
              </span>
            </div>

            <div className="text-center mb-8 pt-2">
              <p className="text-brand-sky font-semibold mb-2">Premium Membership</p>
              <div className="flex items-baseline justify-center gap-2">
                <span className="text-6xl font-black text-white">{APP_CONFIG.price}</span>
                <span className="text-slate-400">/month</span>
              </div>
              <p className="text-slate-500 text-sm mt-2">Billed monthly · Cancel anytime</p>
            </div>

            <ul className="space-y-3 mb-8">
              {[
                { label: "Everything in Free, plus:", header: true },
                { label: "Zero ads forever" },
                { label: "Up to 15 workouts per day" },
                { label: "AI-powered workout generator" },
                { label: "World-class training plans" },
                { label: "Create Gyms & Classes" },
                { label: "Priority support" },
              ].map((item, i) => (
                <li key={i} className={`flex items-center gap-3 ${item.header ? "" : ""}`}>
                  {!item.header && <Check className="w-4 h-4 text-brand-sky shrink-0" />}
                  <span className={item.header ? "text-slate-500 text-sm font-medium" : "text-slate-200 text-sm"}>
                    {item.label}
                  </span>
                </li>
              ))}
            </ul>

            {isPremium ? (
              <div className="space-y-3">
                <div className="flex items-center justify-center gap-2 py-4 rounded-xl border border-green-500/30 bg-green-500/10">
                  <Check className="w-5 h-5 text-green-400" aria-hidden />
                  <span className="text-green-400 font-semibold">You're already on Premium</span>
                </div>
                <button
                  onClick={() => navigate("/manage-subscription")}
                  className="btn-ghost w-full text-base py-3"
                >
                  Manage Your Plan
                </button>
              </div>
            ) : (
              <button
                onClick={handleCheckout}
                disabled={loading}
                className="btn-primary w-full text-base py-4 disabled:opacity-60 disabled:cursor-not-allowed"
                aria-busy={loading}
              >
                {loading ? (
                  <span className="flex items-center justify-center gap-2">
                    <RefreshCw className="w-4 h-4 animate-spin" aria-hidden />
                    Redirecting to Stripe...
                  </span>
                ) : (
                  <span className="flex items-center justify-center gap-2">
                    <Zap className="w-4 h-4" aria-hidden />
                    Get Premium Now
                  </span>
                )}
              </button>
            )}
          </motion.div>
        </AnimatedSection>

        {/* ── Trust signals ── */}
        <AnimatedSection delay={0.2} className="flex flex-wrap justify-center gap-8 mb-20">
          {[
            { icon: Shield, text: "Secured by Stripe" },
            { icon: RefreshCw, text: "Cancel anytime" },
            { icon: Check, text: "Instant activation" },
          ].map(({ icon: Icon, text }) => (
            <div key={text} className="flex items-center gap-2 text-slate-400">
              <Icon className="w-4 h-4 text-brand-sky" aria-hidden />
              <span className="text-sm">{text}</span>
            </div>
          ))}
        </AnimatedSection>

        {/* ── Feature comparison table ── */}
        <AnimatedSection className="mb-20">
          <h2 className="text-2xl font-bold text-white text-center mb-8">Full Feature Comparison</h2>
          <div className="card overflow-hidden">
            <div className="grid grid-cols-3 bg-brand-navy p-4 text-xs font-semibold uppercase tracking-widest text-slate-400 border-b border-brand-border">
              <span>Feature</span>
              <span className="text-center">Free</span>
              <span className="text-center text-brand-sky">Premium</span>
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
                    f.free
                      ? <Check className="w-4 h-4 text-green-400 mx-auto" />
                      : <X className="w-4 h-4 text-slate-600 mx-auto" />
                  ) : (
                    <span className="text-slate-400 text-sm">{f.free}</span>
                  )}
                </span>
                <span className="text-center">
                  {typeof f.premium === "boolean" ? (
                    f.premium
                      ? <Check className="w-4 h-4 text-brand-sky mx-auto" />
                      : <X className="w-4 h-4 text-slate-600 mx-auto" />
                  ) : (
                    <span className="text-brand-sky text-sm font-medium">{f.premium}</span>
                  )}
                </span>
              </div>
            ))}
          </div>
        </AnimatedSection>

        {/* ── FAQ with smooth animation ── */}
        <AnimatedSection>
          <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
          <div className="space-y-3 max-w-2xl mx-auto" role="list">
            {faqs.map((faq, i) => {
              const isOpen = openFaq === i;
              return (
                <div
                  key={i}
                  className={`card overflow-hidden transition-colors duration-200 ${isOpen ? "border-brand-primary/30" : ""}`}
                  role="listitem"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : i)}
                    className="w-full flex items-center justify-between p-5 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-inset rounded-2xl"
                    aria-expanded={isOpen}
                    aria-controls={`faq-${i}`}
                    id={`faq-btn-${i}`}
                  >
                    <span className="font-medium text-white text-sm pr-4">{faq.q}</span>
                    <motion.div
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <ChevronDown className={`w-4 h-4 shrink-0 ${isOpen ? "text-brand-sky" : "text-slate-500"}`} />
                    </motion.div>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`faq-${i}`}
                        role="region"
                        aria-labelledby={`faq-btn-${i}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: [0.04, 0.62, 0.23, 0.98] }}
                        style={{ overflow: "hidden" }}
                      >
                        <div className="px-5 pb-5 border-t border-brand-border pt-4">
                          <p className="text-slate-400 text-sm leading-relaxed">{faq.a}</p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </AnimatedSection>
      </div>
    </div>
  );
}
