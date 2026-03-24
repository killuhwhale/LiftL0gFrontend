import { useState } from "react";
import { Mail, Lock, ArrowRight, RefreshCw, CheckCircle2, XCircle, Eye, EyeOff } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate, Link } from "react-router-dom";
import AnimatedSection from "../components/AnimatedSection";
import { useToast } from "../components/Toast";
import { useAuth } from "../context/AuthContext";
import { STRIPE_CONFIG } from "../config/stripe";
import { consumeReturnTo } from "../utils/authRedirect";
import axios from "axios";

type State = "idle" | "loading" | "success";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function SignIn() {
  const [email, setEmail]         = useState("");
  const [password, setPassword]   = useState("");
  const [emailError, setEmailError]       = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [showPassword, setShowPassword]   = useState(false);
  const [state, setState] = useState<State>("idle");
  const { error: toastError } = useToast();
  const { refetch } = useAuth();
  const navigate = useNavigate();

  const validateEmail = (value: string): boolean => {
    if (!value.trim()) {
      setEmailError("Email is required.");
      return false;
    }
    if (!EMAIL_RE.test(value.trim())) {
      setEmailError("Please enter a valid email address.");
      return false;
    }
    setEmailError("");
    return true;
  };

  const validatePassword = (value: string): boolean => {
    if (!value) {
      setPasswordError("Password is required.");
      return false;
    }
    setPasswordError("");
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const emailOk    = validateEmail(email);
    const passwordOk = validatePassword(password);
    if (!emailOk || !passwordOk) return;

    setState("loading");

    try {
      const response = await axios.post(
        `${STRIPE_CONFIG.backendUrl}/api/v1/token/`,
        { email: email.trim().toLowerCase(), password }
      );

      const { access, refresh } = response.data;
      localStorage.setItem("liftl0g_access",  access);
      localStorage.setItem("liftl0g_refresh", refresh);

      await refetch();

      setState("success");
      const returnTo = consumeReturnTo();
      setTimeout(() => navigate(returnTo ?? "/manage-subscription"), 1400);

    } catch (err: any) {
      setState("idle");
      const status = err?.response?.status;

      if (status === 401) {
        toastError(
          "Invalid credentials",
          "The email or password you entered is incorrect. Please try again."
        );
      } else if (status === 429) {
        toastError("Too many attempts", "Please wait a moment and try again.");
      } else {
        toastError(
          "Something went wrong",
          "Unable to sign in. Please try again or contact support@liftl0g.com"
        );
      }
    }
  };

  return (
    <div className="min-h-screen pt-24 pb-20 flex items-center justify-center">
      <div className="max-w-md w-full mx-auto px-4 sm:px-6">

        {/* Header */}
        <AnimatedSection className="text-center mb-10">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-brand-primary/20 to-brand-teal/20 border border-brand-primary/30 flex items-center justify-center mx-auto mb-6">
            <Lock className="w-8 h-8 text-brand-sky" aria-hidden />
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-white mb-3">
            Welcome back
          </h1>
          <p className="text-slate-400 text-base leading-relaxed">
            Sign in to manage your LiftL0g account.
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
                  <h3 className="text-white font-bold text-lg mb-2">Signed in!</h3>
                  <p className="text-slate-400 text-sm mb-4">
                    Taking you to your account…
                  </p>
                  <div className="flex justify-center">
                    <RefreshCw className="w-5 h-5 text-brand-sky animate-spin" aria-label="Loading" />
                  </div>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit}
                  className="space-y-5"
                  noValidate
                >
                  {/* Email */}
                  <div>
                    <label htmlFor="signin-email" className="block text-sm font-medium text-slate-300 mb-2">
                      Email
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
                        <Mail className="w-4 h-4 text-slate-500" aria-hidden />
                      </div>
                      <input
                        id="signin-email"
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
                        aria-describedby={emailError ? "signin-email-error" : undefined}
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
                      {emailError && (
                        <motion.p
                          key="email-error"
                          id="signin-email-error"
                          role="alert"
                          initial={{ opacity: 0, y: -4 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0 }}
                          className="mt-1.5 flex items-center gap-1.5 text-xs text-red-400"
                        >
                          <XCircle className="w-3.5 h-3.5 shrink-0" aria-hidden />
                          {emailError}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Password */}
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <label htmlFor="signin-password" className="block text-sm font-medium text-slate-300">
                        Password
                      </label>
                      <Link
                        to="/forgot-password"
                        className="text-xs text-slate-500 hover:text-brand-sky transition-colors"
                      >
                        Forgot password?
                      </Link>
                    </div>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
                        <Lock className="w-4 h-4 text-slate-500" aria-hidden />
                      </div>
                      <input
                        id="signin-password"
                        type={showPassword ? "text" : "password"}
                        autoComplete="current-password"
                        required
                        value={password}
                        onChange={(e) => {
                          setPassword(e.target.value);
                          if (passwordError) validatePassword(e.target.value);
                        }}
                        onBlur={() => validatePassword(password)}
                        placeholder="••••••••"
                        aria-describedby={passwordError ? "signin-password-error" : undefined}
                        aria-invalid={!!passwordError}
                        className={`w-full pl-10 pr-10 py-3 rounded-xl border bg-brand-card text-white placeholder-slate-500
                                    focus:outline-none focus:ring-2 transition-all text-sm
                                    ${passwordError
                                      ? "border-red-500/50 focus:ring-red-500/30"
                                      : "border-brand-border focus:border-brand-primary/50 focus:ring-brand-primary/30"
                                    }`}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((v) => !v)}
                        aria-label={showPassword ? "Hide password" : "Show password"}
                        className="absolute inset-y-0 right-3 flex items-center text-slate-500 hover:text-slate-300 transition-colors"
                      >
                        {showPassword
                          ? <EyeOff className="w-4 h-4" aria-hidden />
                          : <Eye    className="w-4 h-4" aria-hidden />
                        }
                      </button>
                    </div>
                    <AnimatePresence>
                      {passwordError && (
                        <motion.p
                          key="password-error"
                          id="signin-password-error"
                          role="alert"
                          initial={{ opacity: 0, y: -4 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0 }}
                          className="mt-1.5 flex items-center gap-1.5 text-xs text-red-400"
                        >
                          <XCircle className="w-3.5 h-3.5 shrink-0" aria-hidden />
                          {passwordError}
                        </motion.p>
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
                        Signing in…
                      </span>
                    ) : (
                      <span className="flex items-center justify-center gap-2">
                        Sign In
                        <ArrowRight className="w-4 h-4" aria-hidden />
                      </span>
                    )}
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>

          <p className="mt-6 text-center text-slate-500 text-sm">
            Don't have an account?{" "}
            <a
              href="/#download"
              className="text-slate-300 hover:text-brand-sky transition-colors underline underline-offset-2"
            >
              Download the app
            </a>{" "}
            to get started.
          </p>

          <p className="mt-3 text-center text-slate-600 text-xs">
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
