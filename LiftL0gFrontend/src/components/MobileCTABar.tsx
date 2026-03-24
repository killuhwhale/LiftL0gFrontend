import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Zap } from "lucide-react";
import { useAuth } from "../context/AuthContext";

/**
 * Sticky bottom CTA bar — appears on mobile only after the user has scrolled
 * past the hero (≥80vh). Hidden on /pricing, /success, /manage-subscription
 * since those pages already have prominent CTAs.
 *
 * This is one of the highest-ROI conversion features for mobile users who
 * scroll past pricing without tapping.
 */
const HIDDEN_ON = ["/pricing", "/success", "/cancel", "/manage-subscription"];

export default function MobileCTABar() {
  const [visible, setVisible] = useState(false);
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const { isPremium } = useAuth();

  useEffect(() => {
    if (HIDDEN_ON.includes(pathname)) {
      setVisible(false);
      return;
    }

    const threshold = window.innerHeight * 0.8;

    const onScroll = () => {
      setVisible(window.scrollY > threshold);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  if (HIDDEN_ON.includes(pathname) || isPremium) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          className="md:hidden fixed bottom-0 left-0 right-0 z-40 p-4"
          style={{
            background: "linear-gradient(to top, rgba(10,10,15,0.98) 60%, transparent)",
            paddingBottom: "max(1rem, env(safe-area-inset-bottom))",
          }}
        >
          <button
            onClick={() => navigate("/pricing")}
            className="btn-primary w-full py-4 text-base"
            aria-label="Get Premium membership"
          >
            <Zap className="w-5 h-5" />
            Get Premium — $9.99/mo
          </button>
          <p className="text-center text-slate-600 text-xs mt-2">Cancel anytime · No hidden fees</p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
