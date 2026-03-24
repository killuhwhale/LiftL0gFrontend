import { useState } from "react";
import {
  Mail, ArrowRight, RefreshCw, CheckCircle2, CreditCard, FileText, XCircle,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import AnimatedSection from "../components/AnimatedSection";
import { useToast } from "../components/Toast";
import { useAuth } from "../context/AuthContext";
import { STRIPE_CONFIG } from "../config/stripe";
import axios from "axios";

type State = "idle" | "loading" | "success";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ManageSubscription() {
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState("");
  const [state, setState] = useState<State>("idle");
  const { error: toastError } = useToast();
  const { isLoggedIn, user } = useAuth();

  const validateEmail = (value: string): boolean => {
    if (!value.trim()) {
      setEmailError("Please enter your account email.");
      return false;
    }
    if (!EMAIL_RE.test(value.trim())) {
      setEmailError("Please enter a valid email address.");
      return false;
    }
    setEmailError("");
    return true;
  };

  const openPortal = async (emailOverride?: string) => {
    setState("loading");
    try {
      const token = localStorage.getItem("liftl0g_access");
      const resolvedEmail = emailOverride ?? user?.email ?? "";
      const body = {
        email: resolvedEmail,
        return_url: `${window.location.origin}/manage-subscription`,
      };
      const response = await axios.post(
        `${STRIPE_CONFIG.backendUrl}/api/v1/hooks/customer_portal/`,
        body,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      const { url } = response.data;
      if (!url) throw new Error("No portal URL returned.");

      setState("success");
      setTimeout(() => { window.location.href = url; }, 1200);

    } catch (err: any) {
      setState("idle");
      const status = err?.response?.status;
      if (status === 404) {
        toastError(
          "Account not found",
          "No active subscription found for that email. Make sure you're using the email you registered with in the app."
        );
      } else if (status === 429) {
        toastError("Too many requests", "Please wait a moment and try again.");
      } else {
        const msg = err?.response?.data?.detail;
        toastError(
          "Something went wrong",
          msg || "Please try again or contact support@liftl0g.com"
        );
      }
    }
  };

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateEmail(email)) return;
    await openPortal(email.trim().toLowerCase());
  };

  const portalTiles = [
    { icon: CreditCard, title: "Update Card",  desc: "Change payment method" },
    { icon: FileText,   title: "Invoices",     desc: "Download receipts" },
    { icon: XCircle,    title: "Cancel Plan",  desc: "Access kept till end of period" },
  ];

  return (
    <div className="min-h-screen pt-24 pb-20 flex items-center justify-center">
      <div className="max-w-lg w-full mx-auto px-4 sm:px-6">

        {/* Header */}
        <AnimatedSection className="text-center mb-10">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-brand-primary/20 to-brand-teal/20 border border-brand-primary/30 flex items-center justify-center mx-auto mb-6">
            <CreditCard className="w-8 h-8 text-brand-sky" aria-hidden />
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-white mb-3">
            Manage Subscription
          </h1>
          <p className="text-slate-400 text-base leading-relaxed">
            Access the Stripe portal to update billing, view invoices, or cancel your membership.
          </p>
        </AnimatedSection>

        {/* Card */}
        <AnimatedSection delay={0.1}>
          <div className="card p-8">
            <AnimatePresence mode="wait">
              {state === "success" ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-4"
                >
                  <div className="w-14 h-14 rounded-full bg-green-500/20 border border-green-500/30 flex items-center justify-center mx-auto mb-4">
                    <CheckCircle2 className="w-7 h-7 text-green-400" />
                  </div>
                  <h3 className="text-white font-bold text-lg mb-2">Opening your portal…</h3>
                  <p className="text-slate-400 text-sm mb-4">
                    You're being redirected to Stripe's secure billing portal.
                  </p>
                  <div className="flex justify-center">
                    <RefreshCw className="w-5 h-5 text-brand-sky animate-spin" aria-label="Loading" />
                  </div>
                </motion.div>
              ) : isLoggedIn ? (
                /* ── Logged-in: one-click, no email needed ── */
                <motion.div key="loggedin" className="text-center space-y-4">
                  <p className="text-slate-400 text-sm">
                    You're signed in. Click below to open your billing portal directly.
                  </p>
                  <button
                    onClick={() => openPortal()}
                    disabled={state === "loading"}
                    aria-busy={state === "loading"}
                    className="btn-primary w-full py-3.5 disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {state === "loading" ? (
                      <span className="flex items-center justify-center gap-2">
                        <RefreshCw className="w-4 h-4 animate-spin" aria-hidden />
                        Opening portal…
                      </span>
                    ) : (
                      <span className="flex items-center justify-center gap-2">
                        Access Customer Portal
                        <ArrowRight className="w-4 h-4" aria-hidden />
                      </span>
                    )}
                  </button>
                </motion.div>
              ) : (
                /* ── Not logged in: ask for email ── */
                <motion.form
                  key="form"
                  onSubmit={handleEmailSubmit}
                  className="space-y-5"
                  noValidate
                >
                  <div>
                    <label htmlFor="portal-email" className="block text-sm font-medium text-slate-300 mb-2">
                      Account Email
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
                        <Mail className="w-4 h-4 text-slate-500" aria-hidden />
                      </div>
                      <input
                        id="portal-email"
                        type="email"
                        autoComplete="email"
                        required
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (emailError) validateEmail(e.target.value);
                        }}
                        onBlur={() => validateEmail(email)}
                        placeholder="you@example.com"
                        aria-describedby={emailError ? "email-error" : "email-hint"}
                        aria-invalid={!!emailError}
                        className={`w-full pl-10 pr-4 py-3 rounded-xl border bg-brand-card text-white placeholder-slate-500
                                    focus:outline-none focus:ring-2 transition-all text-sm
                                    ${emailError
                                      ? "border-red-500/50 focus:ring-red-500/30"
                                      : "border-brand-border focus:border-brand-primary/50 focus:ring-brand-primary/30"
                                    }`}
                      />
                    </div>
                    <AnimatePresence>
                      {emailError ? (
                        <motion.p
                          key="error"
                          id="email-error"
                          role="alert"
                          initial={{ opacity: 0, y: -4 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0 }}
                          className="mt-1.5 flex items-center gap-1.5 text-xs text-red-400"
                        >
                          <XCircle className="w-3.5 h-3.5 shrink-0" aria-hidden />
                          {emailError}
                        </motion.p>
                      ) : (
                        <p key="hint" id="email-hint" className="mt-1.5 text-xs text-slate-500">
                          Use the email you registered with in the LiftL0g app
                        </p>
                      )}
                    </AnimatePresence>
                  </div>

                  <button
                    type="submit"
                    disabled={state === "loading"}
                    aria-busy={state === "loading"}
                    className="btn-primary w-full py-3.5 disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {state === "loading" ? (
                      <span className="flex items-center justify-center gap-2">
                        <RefreshCw className="w-4 h-4 animate-spin" aria-hidden />
                        Looking up your account…
                      </span>
                    ) : (
                      <span className="flex items-center justify-center gap-2">
                        Access Customer Portal
                        <ArrowRight className="w-4 h-4" aria-hidden />
                      </span>
                    )}
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>

          {/* Feature tiles */}
          <div className="mt-6 grid grid-cols-3 gap-3 text-center">
            {portalTiles.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="p-4 rounded-xl border border-brand-border bg-brand-card/50">
                <Icon className="w-5 h-5 text-slate-500 mx-auto mb-2" aria-hidden />
                <p className="text-white text-xs font-semibold mb-0.5">{title}</p>
                <p className="text-slate-500 text-xs">{desc}</p>
              </div>
            ))}
          </div>

          <p className="mt-6 text-center text-slate-600 text-xs">
            Need help?{" "}
            <a
              href="mailto:support@liftl0g.com"
              className="text-slate-400 hover:text-brand-sky transition-colors underline underline-offset-2"
            >
              Contact support
            </a>
          </p>
        </AnimatedSection>
      </div>
    </div>
  );
}
