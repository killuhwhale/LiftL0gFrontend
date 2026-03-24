import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Zap, Dumbbell, MessageSquare, ArrowRight, Smartphone } from "lucide-react";
import { APP_CONFIG } from "../config/stripe";

const NEXT_STEPS = [
  {
    icon: Dumbbell,
    title: "Generate a workout",
    desc: 'Open the app, tap "AI Workout", describe your goals and equipment — your plan is ready in seconds.',
    color: "text-brand-sky",
    bg: "bg-brand-sky/10 border-brand-sky/20",
  },
  {
    icon: MessageSquare,
    title: "Chat with your AI coach",
    desc: "Ask about form, progressive overload, recovery — anything. Each credit covers about 8–10 messages.",
    color: "text-brand-teal",
    bg: "bg-brand-teal/10 border-brand-teal/20",
  },
];

export default function CreditsSuccess() {
  return (
    <div className="min-h-screen flex items-center justify-center pt-16 pb-20">

      {/* Particle burst */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-50" aria-hidden>
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={i}
            initial={{
              y: typeof window !== "undefined" ? window.innerHeight / 2 : 400,
              x: typeof window !== "undefined" ? window.innerWidth  / 2 : 600,
              opacity: 1,
              scale: 1,
            }}
            animate={{
              y: Math.random() * (typeof window !== "undefined" ? window.innerHeight : 800),
              x: Math.random() * (typeof window !== "undefined" ? window.innerWidth  : 1200),
              opacity: 0,
              scale: 0,
            }}
            transition={{ duration: Math.random() * 1.5 + 1, ease: "easeOut" }}
            className="absolute w-2 h-2 rounded-full"
            style={{
              background: ["#005aff", "#38bdf8", "#00d1b2", "#8b5cf6", "#22C55E"][
                Math.floor(Math.random() * 5)
              ],
            }}
          />
        ))}
      </div>

      <div className="max-w-lg w-full mx-auto px-4 sm:px-6 text-center">

        {/* Icon */}
        <motion.div
          initial={{ scale: 0, rotate: -15 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 250, damping: 18 }}
          className="w-24 h-24 rounded-3xl flex items-center justify-center mx-auto mb-8"
          style={{
            background: "linear-gradient(135deg, #005aff22, #00d1b222)",
            border: "2px solid #005aff44",
            boxShadow: "0 0 60px rgba(0,90,255,0.25)",
          }}
        >
          <Zap className="w-12 h-12 text-brand-sky" aria-hidden />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
        >
          <h1 className="text-4xl sm:text-5xl font-black text-white mb-3 leading-tight">
            Credits added!{" "}
            <span className="gradient-text">⚡</span>
          </h1>
          <p className="text-slate-400 text-lg mb-10 leading-relaxed">
            Your AI credits are in your account. Open the app and start generating.
          </p>

          {/* What to do next */}
          <div className="space-y-4 mb-10 text-left">
            {NEXT_STEPS.map(({ icon: Icon, title, desc, color, bg }) => (
              <div key={title} className={`flex gap-4 p-4 rounded-2xl border ${bg}`}>
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border ${bg}`}>
                  <Icon className={`w-5 h-5 ${color}`} aria-hidden />
                </div>
                <div>
                  <p className="text-white font-semibold text-sm mb-0.5">{title}</p>
                  <p className="text-slate-400 text-xs leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-3 justify-center mb-8">
            <a
              href={APP_CONFIG.appStoreUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              <Smartphone className="w-4 h-4" aria-hidden />
              Open on iOS
            </a>
            <a
              href={APP_CONFIG.playStoreUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost"
            >
              <Dumbbell className="w-4 h-4" aria-hidden />
              Open on Android
            </a>
          </div>

          {/* Secondary links */}
          <div className="flex items-center justify-center gap-6 text-sm">
            <Link
              to="/ai-credits"
              className="text-slate-500 hover:text-brand-sky transition-colors inline-flex items-center gap-1.5"
            >
              Buy more credits
              <ArrowRight className="w-3.5 h-3.5" aria-hidden />
            </Link>
            <Link
              to="/"
              className="text-slate-500 hover:text-slate-300 transition-colors inline-flex items-center gap-1.5"
            >
              <ArrowRight className="w-3.5 h-3.5 rotate-180" aria-hidden />
              Home
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
