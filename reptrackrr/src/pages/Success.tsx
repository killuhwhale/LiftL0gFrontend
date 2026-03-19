import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { CheckCircle2, Dumbbell, Smartphone, ArrowRight } from "lucide-react";
import { APP_CONFIG } from "../config/stripe";

export default function Success() {
  const [showConfetti, setShowConfetti] = useState(false);

  useEffect(() => {
    setShowConfetti(true);
    const t = setTimeout(() => setShowConfetti(false), 4000);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center pt-16 pb-20">
      {/* Confetti particles */}
      {showConfetti && (
        <div className="fixed inset-0 pointer-events-none overflow-hidden z-50">
          {[...Array(30)].map((_, i) => (
            <motion.div
              key={i}
              initial={{
                y: -20,
                x: Math.random() * window.innerWidth,
                opacity: 1,
                scale: Math.random() * 0.5 + 0.5,
              }}
              animate={{ y: window.innerHeight + 100, opacity: 0 }}
              transition={{ duration: Math.random() * 2 + 2, delay: Math.random() * 0.5 }}
              className="absolute w-2 h-2 rounded-sm"
              style={{
                background: ["#F97316", "#FB923C", "#FCD34D", "#22C55E", "#3B82F6"][Math.floor(Math.random() * 5)],
              }}
            />
          ))}
        </div>
      )}

      <div className="max-w-lg w-full mx-auto px-4 sm:px-6 text-center">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 15 }}
          className="w-24 h-24 rounded-full bg-green-500/20 border-2 border-green-500/40 flex items-center justify-center mx-auto mb-8"
          style={{ boxShadow: "0 0 60px rgba(34,197,94,0.3)" }}
        >
          <CheckCircle2 className="w-12 h-12 text-green-400" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <h1 className="text-4xl sm:text-5xl font-black text-white mb-4">
            Welcome to{" "}
            <span className="gradient-text">Premium! 🎉</span>
          </h1>
          <p className="text-slate-400 text-lg mb-8 leading-relaxed">
            You're officially a RepTrackrr Premium member. Your account has been
            upgraded — open the app and unlock everything.
          </p>

          {/* What's unlocked */}
          <div className="card p-6 mb-8 text-left">
            <h3 className="text-white font-bold mb-4 text-center">What's now unlocked:</h3>
            <ul className="space-y-3">
              {[
                "✅ Zero ads — train without distractions",
                "✅ AI workout generator — personalized plans on demand",
                "✅ Up to 15 workouts per day",
                "✅ World-class training programs",
                "✅ Create Gyms & Classes",
              ].map((item) => (
                <li key={item} className="text-slate-300 text-sm">{item}</li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={APP_CONFIG.appStoreUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              <Smartphone className="w-4 h-4" />
              Open in App Store
            </a>
            <a
              href={APP_CONFIG.playStoreUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost"
            >
              <Dumbbell className="w-4 h-4" />
              Open in Google Play
            </a>
          </div>

          <div className="mt-8">
            <Link to="/" className="text-slate-500 hover:text-slate-300 text-sm transition-colors inline-flex items-center gap-2">
              <ArrowRight className="w-3.5 h-3.5 rotate-180" />
              Back to home
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
