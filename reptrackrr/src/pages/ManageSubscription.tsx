import { useState } from "react";
import { Mail, ArrowRight, RefreshCw, CheckCircle2, AlertCircle, CreditCard } from "lucide-react";
import AnimatedSection from "../components/AnimatedSection";
import { STRIPE_CONFIG } from "../config/stripe";
import axios from "axios";

type State = "idle" | "loading" | "success" | "error";

export default function ManageSubscription() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<State>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;

    setState("loading");
    setErrorMsg("");

    try {
      const response = await axios.post(
        `${STRIPE_CONFIG.backendUrl}/hooks/stripe/customer-portal/`,
        { email: email.trim() }
      );

      const { url } = response.data;

      if (url) {
        setState("success");
        setTimeout(() => {
          window.location.href = url;
        }, 1000);
      } else {
        throw new Error("No portal URL returned");
      }
    } catch (err: any) {
      setState("error");
      const msg = err?.response?.data?.detail || err?.response?.data?.error;
      if (err?.response?.status === 404) {
        setErrorMsg("No account found with that email address. Make sure to use the email you registered with in the app.");
      } else if (err?.response?.status === 400) {
        setErrorMsg(msg || "Invalid request. Please check your email and try again.");
      } else {
        setErrorMsg("Something went wrong. Please try again or contact support at support@reptrackrr.com");
      }
    }
  };

  return (
    <div className="min-h-screen pt-24 pb-20 flex items-center justify-center">
      <div className="max-w-lg w-full mx-auto px-4 sm:px-6">
        <AnimatedSection className="text-center mb-10">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-orange-500/20 to-amber-500/20 border border-orange-500/30 flex items-center justify-center mx-auto mb-6">
            <CreditCard className="w-8 h-8 text-orange-400" />
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-white mb-3">
            Manage Subscription
          </h1>
          <p className="text-slate-400 text-base leading-relaxed">
            Enter your account email to access the Stripe Customer Portal
            where you can update billing, view invoices, or cancel.
          </p>
        </AnimatedSection>

        <AnimatedSection delay={0.1}>
          <div className="card p-8">
            {state === "success" ? (
              <div className="text-center py-4">
                <div className="w-14 h-14 rounded-full bg-green-500/20 border border-green-500/30 flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="w-7 h-7 text-green-400" />
                </div>
                <h3 className="text-white font-bold text-lg mb-2">Redirecting to Stripe...</h3>
                <p className="text-slate-400 text-sm">
                  Opening your billing portal. If you aren't redirected in a few seconds,{" "}
                  <button onClick={() => setState("idle")} className="text-orange-400 underline">
                    try again
                  </button>
                  .
                </p>
                <div className="mt-4 flex justify-center">
                  <RefreshCw className="w-5 h-5 text-orange-400 animate-spin" />
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-slate-300 mb-2">
                    Account Email
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
                      <Mail className="w-4 h-4 text-slate-500" />
                    </div>
                    <input
                      id="email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full pl-10 pr-4 py-3 rounded-xl border border-brand-border bg-brand-card text-white placeholder-slate-500 focus:outline-none focus:border-orange-500/50 focus:ring-1 focus:ring-orange-500/30 transition-all text-sm"
                    />
                  </div>
                  <p className="mt-2 text-xs text-slate-500">
                    Use the email address associated with your RepTrackrr account
                  </p>
                </div>

                {state === "error" && (
                  <div className="flex items-start gap-3 p-4 rounded-xl bg-red-500/10 border border-red-500/20">
                    <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                    <p className="text-red-400 text-sm leading-relaxed">{errorMsg}</p>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={state === "loading" || !email.trim()}
                  className="btn-primary w-full py-3.5 disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {state === "loading" ? (
                    <span className="flex items-center justify-center gap-2">
                      <RefreshCw className="w-4 h-4 animate-spin" />
                      Looking up your account...
                    </span>
                  ) : (
                    <span className="flex items-center justify-center gap-2">
                      Access Customer Portal
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  )}
                </button>
              </form>
            )}
          </div>

          {/* Info cards */}
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3 text-center">
            {[
              { title: "Update Card", desc: "Change your payment method anytime" },
              { title: "View Invoices", desc: "Download receipts for your records" },
              { title: "Cancel Plan", desc: "No fees, keep access till period ends" },
            ].map((item) => (
              <div key={item.title} className="p-4 rounded-xl border border-brand-border bg-brand-card/50">
                <p className="text-white text-sm font-semibold mb-1">{item.title}</p>
                <p className="text-slate-500 text-xs">{item.desc}</p>
              </div>
            ))}
          </div>

          <p className="mt-6 text-center text-slate-600 text-xs">
            Need help?{" "}
            <a href="mailto:support@reptrackrr.com" className="text-slate-400 hover:text-orange-400 transition-colors underline">
              Contact support
            </a>
          </p>
        </AnimatedSection>
      </div>
    </div>
  );
}
