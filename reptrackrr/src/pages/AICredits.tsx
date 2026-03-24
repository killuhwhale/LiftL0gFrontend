import { useState } from "react";
import { motion } from "framer-motion";
import {
  Zap, Dumbbell, MessageSquare, RefreshCw, Check, ChevronRight, Sparkles,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import AnimatedSection from "../components/AnimatedSection";
import { useToast } from "../components/Toast";
import { useAuth } from "../context/AuthContext";
import { STRIPE_CONFIG } from "../config/stripe";
import { saveReturnTo } from "../utils/authRedirect";
import axios from "axios";

// ─── Credit pack definitions ──────────────────────────────────────────────────

interface CreditPack {
  id: string;
  name: string;
  credits: number;
  price: number;
  priceId: string;
  perCredit: number;
  savePct: number | null;
  popular: boolean;
  color: string;
  glow: string;
}

const PACKS: CreditPack[] = [
  {
    id: "starter",
    name: "Starter",
    credits: 5,
    price: 3.99,
    priceId: STRIPE_CONFIG.creditPriceStarter,
    perCredit: 0.80,
    savePct: null,
    popular: false,
    color: "from-slate-700/60 to-slate-800/60",
    glow: "",
  },
  {
    id: "popular",
    name: "Popular",
    credits: 15,
    price: 9.99,
    priceId: STRIPE_CONFIG.creditPricePopular,
    perCredit: 0.67,
    savePct: 16,
    popular: true,
    color: "from-brand-primary/20 to-brand-teal/10",
    glow: "glow-primary",
  },
  {
    id: "pro",
    name: "Pro",
    credits: 35,
    price: 19.99,
    priceId: STRIPE_CONFIG.creditPricePro,
    perCredit: 0.57,
    savePct: 29,
    popular: false,
    color: "from-violet-900/30 to-slate-800/60",
    glow: "",
  },
];

// ─── What credits unlock ───────────────────────────────────────────────────────

const USES = [
  {
    icon: Dumbbell,
    title: "AI Workout Generator",
    desc: "Generate a complete, personalized workout plan in seconds. Tell it your goals, equipment, and time — it handles the rest.",
    creditsEach: "1 credit per workout",
    color: "text-brand-sky",
    bg: "bg-brand-sky/10 border-brand-sky/20",
  },
  {
    icon: MessageSquare,
    title: "AI Coach Chat",
    desc: "Ask anything — form cues, progressive overload advice, nutrition tips. Each credit covers 8–10 coaching messages.",
    creditsEach: "1 credit ≈ 8–10 messages",
    color: "text-brand-teal",
    bg: "bg-brand-teal/10 border-brand-teal/20",
  },
];

// ─── How it works steps ───────────────────────────────────────────────────────

const STEPS = [
  { n: "1", title: "Buy credits here",   desc: "One-time purchase — no subscription required." },
  { n: "2", title: "Open the app",       desc: "Credits are added to your account automatically." },
  { n: "3", title: "Generate or chat",   desc: "Use credits for workouts or coaching whenever you want." },
];

// ─── Component ────────────────────────────────────────────────────────────────

export default function AICredits() {
  const [loading, setLoading] = useState<string | null>(null);
  const { error: toastError } = useToast();
  const { user, isLoggedIn } = useAuth();
  const navigate = useNavigate();

  const handleBuy = async (pack: CreditPack) => {
    if (!isLoggedIn) {
      saveReturnTo(window.location.pathname);
      navigate("/sign-in");
      return;
    }
    setLoading(pack.id);
    try {
      const token = localStorage.getItem("liftl0g_access");
      const response = await axios.post(
        `${STRIPE_CONFIG.backendUrl}/api/v1/hooks/create_checkout/`,
        {
          price_id:    pack.priceId,
          mode:        "payment",
          success_url: `${window.location.origin}/credits-success`,
          cancel_url:  `${window.location.origin}/ai-credits`,
          ...(user?.email ? { email: user.email } : {}),
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      const { url, session_id } = response.data;
      if (url) { window.location.href = url; return; }
      if (session_id) { window.location.href = `https://checkout.stripe.com/c/pay/${session_id}`; }

    } catch (err: any) {
      setLoading(null);
      const msg = err?.response?.data?.detail || err?.response?.data?.error || "Unable to start checkout. Please try again.";
      toastError("Checkout failed", msg);
    }
  };

  return (
    <div className="min-h-screen pt-24 pb-24">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* ── Hero ── */}
        <AnimatedSection className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-brand-primary/30 bg-brand-primary/10 mb-6">
            <Sparkles className="w-3.5 h-3.5 text-brand-sky" aria-hidden />
            <span className="text-xs font-semibold text-brand-sky tracking-wider uppercase">AI-Powered Training</span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-black text-white mb-5 leading-tight">
            Unlock your{" "}
            <span className="gradient-text">AI Coach.</span>
          </h1>
          <p className="text-slate-400 text-xl max-w-2xl mx-auto leading-relaxed">
            Generate personalized workouts and get expert coaching advice — powered by AI,
            delivered instantly in the app. Buy credits once, use them whenever.
          </p>
        </AnimatedSection>

        {/* ── What you get ── */}
        <AnimatedSection delay={0.05} className="grid sm:grid-cols-2 gap-5 mb-20">
          {USES.map((use) => (
            <div key={use.title} className={`card p-6 border ${use.bg}`}>
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-4 ${use.bg}`}>
                <use.icon className={`w-5 h-5 ${use.color}`} aria-hidden />
              </div>
              <h3 className="text-white font-bold text-lg mb-2">{use.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-4">{use.desc}</p>
              <span className={`text-xs font-semibold px-3 py-1 rounded-full border ${use.bg} ${use.color}`}>
                {use.creditsEach}
              </span>
            </div>
          ))}
        </AnimatedSection>

        {/* ── Credit packs ── */}
        <AnimatedSection delay={0.1} className="mb-6 text-center">
          <h2 className="text-3xl font-black text-white mb-3">Choose your pack</h2>
          <p className="text-slate-400">One-time purchase. Credits never expire.</p>
        </AnimatedSection>

        <AnimatedSection delay={0.15} className="grid sm:grid-cols-3 gap-5 mb-20">
          {PACKS.map((pack) => (
            <motion.div
              key={pack.id}
              whileHover={{ scale: 1.02, y: -2 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              className={`relative rounded-3xl border p-7 flex flex-col bg-gradient-to-br ${pack.color} ${
                pack.popular
                  ? "border-brand-primary/50 " + pack.glow
                  : "border-brand-border"
              }`}
            >
              {/* Popular badge */}
              {pack.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span
                    className="px-4 py-1 rounded-full text-xs font-bold text-white whitespace-nowrap"
                    style={{ background: "linear-gradient(135deg, #005aff, #38bdf8)" }}
                  >
                    ⭐ BEST VALUE
                  </span>
                </div>
              )}

              {/* Pack header */}
              <div className="mb-6 pt-1">
                <p className={`text-sm font-semibold mb-1 ${pack.popular ? "text-brand-sky" : "text-slate-400"}`}>
                  {pack.name}
                </p>
                <div className="flex items-end gap-2 mb-1">
                  <span className="text-5xl font-black text-white">{pack.credits}</span>
                  <span className="text-slate-400 mb-1.5 text-lg">credits</span>
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-bold text-white">${pack.price}</span>
                  <span className="text-slate-500 text-sm">one-time</span>
                </div>
              </div>

              {/* Per-credit + savings */}
              <div className="space-y-2 mb-6 flex-1">
                <div className="flex items-center gap-2 text-sm text-slate-300">
                  <Check className="w-4 h-4 text-brand-sky shrink-0" aria-hidden />
                  <span>${pack.perCredit.toFixed(2)} per credit</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-300">
                  <Check className="w-4 h-4 text-brand-sky shrink-0" aria-hidden />
                  <span>{pack.credits} workout generations</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-300">
                  <Check className="w-4 h-4 text-brand-sky shrink-0" aria-hidden />
                  <span>~{pack.credits * 9} coaching messages</span>
                </div>
                {pack.savePct && (
                  <div className="flex items-center gap-2 text-sm font-semibold text-green-400">
                    <Zap className="w-4 h-4 shrink-0" aria-hidden />
                    <span>Save {pack.savePct}% vs Starter</span>
                  </div>
                )}
              </div>

              {/* CTA */}
              <button
                onClick={() => handleBuy(pack)}
                disabled={loading !== null}
                aria-busy={loading === pack.id}
                className={`w-full py-3 rounded-xl font-semibold text-sm transition-all disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2 ${
                  pack.popular
                    ? "btn-primary"
                    : "border border-brand-border text-white hover:border-brand-primary/50 hover:bg-brand-primary/10"
                }`}
              >
                {loading === pack.id ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" aria-hidden />
                    Redirecting…
                  </>
                ) : (
                  <>
                    Get {pack.credits} Credits — ${pack.price}
                    <ChevronRight className="w-4 h-4" aria-hidden />
                  </>
                )}
              </button>
            </motion.div>
          ))}
        </AnimatedSection>

        {/* ── How it works ── */}
        <AnimatedSection delay={0.2} className="mb-20">
          <h2 className="text-2xl font-bold text-white text-center mb-10">How it works</h2>
          <div className="grid sm:grid-cols-3 gap-6">
            {STEPS.map((step) => (
              <div key={step.n} className="text-center">
                <div className="w-12 h-12 rounded-2xl bg-brand-primary/20 border border-brand-primary/30 flex items-center justify-center mx-auto mb-4">
                  <span className="text-brand-sky font-black text-lg">{step.n}</span>
                </div>
                <h3 className="text-white font-bold mb-2">{step.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </AnimatedSection>

        {/* ── Credits never expire callout ── */}
        <AnimatedSection delay={0.25}>
          <div
            className="rounded-3xl border border-brand-primary/20 p-8 text-center"
            style={{ background: "linear-gradient(145deg, rgba(0,90,255,0.08), rgba(0,209,178,0.05))" }}
          >
            <Zap className="w-8 h-8 text-brand-sky mx-auto mb-4" aria-hidden />
            <h3 className="text-white font-bold text-xl mb-3">No expiry. No subscription.</h3>
            <p className="text-slate-400 max-w-md mx-auto text-sm leading-relaxed">
              Credits are added to your account the moment your payment clears and stay there
              until you use them. Buy once, use at your own pace — no pressure.
            </p>
          </div>
        </AnimatedSection>

      </div>
    </div>
  );
}
