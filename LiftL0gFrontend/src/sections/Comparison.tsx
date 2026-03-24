import { Check, X } from "lucide-react";
import AnimatedSection from "../components/AnimatedSection";
import { useNavigate } from "react-router-dom";

interface TierFeature {
  label: string;
  included: boolean;
  note?: string;
}

const tiers: Array<{
  name: string;
  price: string;
  period: string;
  description: string;
  cta: string;
  ctaHref: string;
  highlight: boolean;
  badge?: string;
  features: TierFeature[];
}> = [
  {
    name: "Free",
    price: "$0",
    period: "forever",
    description: "Get started tracking your workouts",
    cta: "Download Free",
    ctaHref: "/#download",
    highlight: false,
    features: [
      { label: "Workout logging", included: true },
      { label: "Progress charts", included: true },
      { label: "1 workout per day", included: true },
      { label: "Basic exercise library", included: true },
      { label: "Ad-supported", included: false, note: "Has ads" },
      { label: "AI workout generator", included: false },
      { label: "World-class plans", included: false },
      { label: "Up to 15 workouts/day", included: false },
      { label: "Create Gyms & Classes", included: false },
      { label: "Priority support", included: false },
    ],
  },
  {
    name: "Premium",
    price: "$9.99",
    period: "per month",
    description: "Unleash your full potential",
    cta: "Get Premium",
    ctaHref: "/pricing",
    highlight: true,
    badge: "MOST POPULAR",
    features: [
      { label: "Everything in Free", included: true },
      { label: "Zero ads forever", included: true },
      { label: "Up to 15 workouts/day", included: true },
      { label: "Full exercise library", included: true },
      { label: "No ads", included: true },
      { label: "AI workout generator", included: true },
      { label: "World-class plans", included: true },
      { label: "Create Gyms & Classes", included: true },
      { label: "Priority support", included: true },
      { label: "Cancel anytime", included: true },
    ],
  },
];

export default function Comparison() {
  const navigate = useNavigate();

  return (
    <section id="pricing-comparison" className="py-24 relative">
      {/* Section glow */}
      <div className="absolute inset-0 bg-gradient-radial from-brand-primary/5 to-transparent" />
      
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <AnimatedSection className="text-center mb-16">
          <span className="section-label mb-4">Pricing</span>
          <h2 className="text-4xl sm:text-5xl font-black text-white mb-4 mt-6">
            Simple. Transparent.{" "}
            <span className="gradient-text">Worth every cent.</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-xl mx-auto">
            Start free, upgrade when you're ready to unlock your full potential.
          </p>
        </AnimatedSection>

        <div className="grid sm:grid-cols-2 gap-6 max-w-3xl mx-auto">
          {tiers.map((tier, i) => (
            <AnimatedSection key={tier.name} delay={i * 0.15} direction="up">
              <div
                className={`relative rounded-2xl border p-8 h-full flex flex-col ${
                  tier.highlight
                    ? "border-brand-primary/50 glow-primary"
                    : "border-brand-border"
                }`}
                style={{
                  background: tier.highlight
                    ? "linear-gradient(145deg, #1e293b, #0f172a)"
                    : "linear-gradient(135deg, #0f172a, #0F0F15)",
                }}
              >
                {tier.badge && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                    <span className="px-4 py-1 rounded-full text-xs font-bold tracking-widest uppercase"
                      style={{ background: "linear-gradient(135deg, #005aff, #38bdf8)", color: "white" }}>
                      {tier.badge}
                    </span>
                  </div>
                )}

                <div className="mb-6">
                  <h3 className={`text-xl font-bold mb-1 ${tier.highlight ? "text-brand-sky" : "text-slate-200"}`}>
                    {tier.name}
                  </h3>
                  <p className="text-slate-500 text-sm mb-4">{tier.description}</p>
                  <div className="flex items-baseline gap-2">
                    <span className="text-4xl font-black text-white">{tier.price}</span>
                    <span className="text-slate-500 text-sm">/{tier.period}</span>
                  </div>
                </div>

                <ul className="space-y-3 flex-1 mb-8">
                  {tier.features.map((feature) => (
                    <li key={feature.label} className="flex items-center gap-3">
                      {feature.included ? (
                        <Check className={`w-4 h-4 shrink-0 ${tier.highlight ? "text-brand-sky" : "text-green-400"}`} />
                      ) : (
                        <X className="w-4 h-4 shrink-0 text-slate-600" />
                      )}
                      <span className={`text-sm ${feature.included ? "text-slate-300" : "text-slate-500"}`}>
                        {feature.note || feature.label}
                      </span>
                    </li>
                  ))}
                </ul>

                <button
                  onClick={() => {
                    if (tier.ctaHref.startsWith("/") && !tier.ctaHref.startsWith("/#")) {
                      navigate(tier.ctaHref);
                    } else {
                      window.location.href = tier.ctaHref;
                    }
                  }}
                  className={tier.highlight ? "btn-primary w-full" : "btn-ghost w-full"}
                >
                  {tier.cta}
                </button>
              </div>
            </AnimatedSection>
          ))}
        </div>

        {/* Trust badges */}
        <AnimatedSection className="flex flex-wrap justify-center gap-6 mt-10" delay={0.3}>
          {[
            "🔒 Secured by Stripe",
            "✅ Cancel anytime",
            "💳 No hidden fees",
            "📱 Works on iOS & Android",
          ].map((badge) => (
            <span key={badge} className="text-sm text-slate-500">
              {badge}
            </span>
          ))}
        </AnimatedSection>
      </div>
    </section>
  );
}
