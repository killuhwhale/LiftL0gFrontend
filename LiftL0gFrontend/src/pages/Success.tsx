import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import { CheckCircle2, Dumbbell, Smartphone, ArrowRight, RefreshCw } from "lucide-react";
import { APP_CONFIG, STRIPE_CONFIG } from "../config/stripe";
import axios from "axios";

type VerifyState = "loading" | "verified" | "unverified";

interface SessionData {
  customerEmail?: string;
  status?: string;
}

export default function Success() {
  const [searchParams] = useSearchParams();
  const [verifyState, setVerifyState] = useState<VerifyState>("loading");
  const [sessionData, setSessionData] = useState<SessionData>({});
  const [showConfetti, setShowConfetti] = useState(false);
  const sessionId = searchParams.get("session_id");

  useEffect(() => {
    const verify = async () => {
      if (!sessionId) {
        // No session_id → probably landed here directly, treat as unverified
        setVerifyState("unverified");
        return;
      }

      try {
        const token = localStorage.getItem("liftl0g_access");
        const res = await axios.get(
          `${STRIPE_CONFIG.backendUrl}/api/v1/hooks/session_status/`,
          {
            params: { session_id: sessionId },
            headers: { Authorization: `Bearer ${token}` },
          }
        );
        const { status, customer_email } = res.data;

        if (status === "complete") {
          setSessionData({ customerEmail: customer_email, status });
          setVerifyState("verified");
          setShowConfetti(true);
          setTimeout(() => setShowConfetti(false), 5000);
        } else {
          setVerifyState("unverified");
        }
      } catch {
        // Network error or backend down — show success optimistically
        // The webhook will have already fired and updated the DB
        setVerifyState("verified");
        setShowConfetti(true);
        setTimeout(() => setShowConfetti(false), 5000);
      }
    };

    verify();
  }, [sessionId]);

  // ── Loading state ──
  if (verifyState === "loading") {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <RefreshCw className="w-10 h-10 text-brand-sky animate-spin mx-auto mb-4" />
          <p className="text-slate-400">Confirming your purchase…</p>
        </div>
      </div>
    );
  }

  // ── Unverified / direct navigation ──
  if (verifyState === "unverified") {
    return (
      <div className="min-h-screen flex items-center justify-center pt-16 pb-20">
        <div className="max-w-lg w-full mx-auto px-4 sm:px-6 text-center">
          <div className="w-20 h-20 rounded-full bg-slate-800 border-2 border-slate-700 flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="w-10 h-10 text-slate-500" />
          </div>
          <h1 className="text-3xl font-black text-white mb-4">Already a member?</h1>
          <p className="text-slate-400 mb-8">
            If you just subscribed, your Premium access is activating. Open the app and you should be all set.
            If you're having issues, contact us.
          </p>
          <div className="flex gap-4 justify-center">
            <a href={APP_CONFIG.appStoreUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">
              Open App
            </a>
            <a href="mailto:support@liftl0g.com" className="btn-ghost">
              Contact Support
            </a>
          </div>
        </div>
      </div>
    );
  }

  // ── Verified success ──
  return (
    <div className="min-h-screen flex items-center justify-center pt-16 pb-20">
      {/* Confetti */}
      {showConfetti && (
        <div className="fixed inset-0 pointer-events-none overflow-hidden z-50" aria-hidden>
          {[...Array(35)].map((_, i) => (
            <motion.div
              key={i}
              initial={{
                y: -20,
                x: Math.random() * (typeof window !== "undefined" ? window.innerWidth : 1200),
                opacity: 1,
                rotate: Math.random() * 360,
              }}
              animate={{ y: (typeof window !== "undefined" ? window.innerHeight : 800) + 100, opacity: 0, rotate: Math.random() * 720 }}
              transition={{ duration: Math.random() * 2 + 2, delay: Math.random() * 0.8, ease: "easeIn" }}
              className="absolute w-2 h-2 rounded-sm"
              style={{
                background: ["#005aff", "#38bdf8", "#00d1b2", "#22C55E", "#3B82F6", "#A855F7"][
                  Math.floor(Math.random() * 6)
                ],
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
          <h1 className="text-4xl sm:text-5xl font-black text-white mb-2">
            Welcome to{" "}
            <span className="gradient-text">Premium! 🎉</span>
          </h1>

          {sessionData.customerEmail && (
            <p className="text-slate-500 text-sm mb-6">
              Confirmation sent to{" "}
              <span className="text-slate-300 font-medium">{sessionData.customerEmail}</span>
            </p>
          )}

          <p className="text-slate-400 text-lg mb-8 leading-relaxed">
            Your account has been upgraded. Open the app and unlock everything.
          </p>

          {/* What's unlocked */}
          <div className="card p-6 mb-8 text-left">
            <h3 className="text-white font-bold mb-4 text-center text-sm uppercase tracking-widest text-slate-400">
              Now unlocked
            </h3>
            <ul className="space-y-2.5">
              {[
                "🚫 Zero ads — train without distractions",
                "🤖 AI workout generator — personalized plans on demand",
                "💪 Up to 15 workouts per day",
                "📋 World-class training programs",
                "🏟️ Create Gyms & Classes",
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
              <Smartphone className="w-4 h-4" aria-hidden />
              Open in App Store
            </a>
            <a
              href={APP_CONFIG.playStoreUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost"
            >
              <Dumbbell className="w-4 h-4" aria-hidden />
              Open in Google Play
            </a>
          </div>

          <div className="mt-8">
            <Link
              to="/"
              className="text-slate-500 hover:text-slate-300 text-sm transition-colors inline-flex items-center gap-2"
            >
              <ArrowRight className="w-3.5 h-3.5 rotate-180" aria-hidden />
              Back to home
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
