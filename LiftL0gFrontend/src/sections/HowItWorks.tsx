import { motion } from "framer-motion";
import { Download, Dumbbell, TrendingUp, Zap } from "lucide-react";
import AnimatedSection from "../components/AnimatedSection";

const steps = [
  {
    number: "01",
    icon: Download,
    title: "Download the app",
    description:
      "Free on iOS and Android. Set up your profile in under 60 seconds. No credit card needed.",
    color: "text-blue-400",
    bg: "bg-blue-500/10",
    border: "border-blue-500/20",
  },
  {
    number: "02",
    icon: Dumbbell,
    title: "Log your workouts",
    description:
      "Add exercises, sets, reps, and weights as you go. Takes less time than resting between sets.",
    color: "text-brand-sky",
    bg: "bg-brand-primary/10",
    border: "border-brand-primary/20",
  },
  {
    number: "03",
    icon: TrendingUp,
    title: "Watch your progress",
    description:
      "Visual strength charts update after every session. See your trajectory and know exactly how much stronger you're getting.",
    color: "text-green-400",
    bg: "bg-green-500/10",
    border: "border-green-500/20",
  },
  {
    number: "04",
    icon: Zap,
    title: "Unlock Premium",
    description:
      "When you're ready for AI-generated workouts, world-class plans, and zero ads — one upgrade gets you everything.",
    color: "text-purple-400",
    bg: "bg-purple-500/10",
    border: "border-purple-500/20",
  },
];

export default function HowItWorks() {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Connecting line */}
      <div className="absolute top-1/2 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-border to-transparent hidden lg:block" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-16">
          <span className="section-label mb-4">How It Works</span>
          <h2 className="text-4xl sm:text-5xl font-black text-white mb-4 mt-6">
            Up and lifting in{" "}
            <span className="gradient-text">under 5 minutes.</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-xl mx-auto">
            No complicated onboarding. No mandatory tutorial. Just open the app and start.
          </p>
        </AnimatedSection>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {steps.map((step, i) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="relative"
              >
                {/* Connector dot for desktop */}
                {i < steps.length - 1 && (
                  <div className="absolute top-8 -right-3 w-6 h-6 rounded-full border-2 border-brand-border bg-brand-dark hidden lg:flex items-center justify-center z-10">
                    <div className="w-2 h-2 rounded-full bg-brand-primary/50" />
                  </div>
                )}

                <div className="card p-6 h-full group hover:border-brand-primary/20 transition-colors duration-300">
                  {/* Step number */}
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-4xl font-black text-brand-border select-none">
                      {step.number}
                    </span>
                    <div
                      className={`w-10 h-10 rounded-xl ${step.bg} border ${step.border} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}
                    >
                      <Icon className={`w-5 h-5 ${step.color}`} />
                    </div>
                  </div>

                  <h3 className="text-lg font-bold text-white mb-2">{step.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">{step.description}</p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom note */}
        <AnimatedSection delay={0.4} className="text-center mt-10">
          <p className="text-slate-500 text-sm">
            ✓ No gym required &nbsp;·&nbsp; ✓ Works for beginners and elite athletes &nbsp;·&nbsp; ✓ iOS & Android
          </p>
        </AnimatedSection>
      </div>
    </section>
  );
}
