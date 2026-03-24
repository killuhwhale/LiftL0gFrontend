import { Smartphone, ArrowRight, Lock } from "lucide-react";
import { Link } from "react-router-dom";
import AnimatedSection from "../components/AnimatedSection";

export default function ForgotPassword() {
  return (
    <div className="min-h-screen pt-24 pb-20 flex items-center justify-center">
      <div className="max-w-md w-full mx-auto px-4 sm:px-6">

        {/* Header */}
        <AnimatedSection className="text-center mb-10">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-brand-primary/20 to-brand-teal/20 border border-brand-primary/30 flex items-center justify-center mx-auto mb-6">
            <Lock className="w-8 h-8 text-brand-sky" aria-hidden />
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-white mb-3">
            Forgot your password?
          </h1>
          <p className="text-slate-400 text-base leading-relaxed">
            Password resets are handled securely inside the LiftL0g app.
          </p>
        </AnimatedSection>

        {/* Card */}
        <AnimatedSection delay={0.1}>
          <div className="card p-8 text-center space-y-6">
            <div className="w-14 h-14 rounded-2xl bg-brand-card border border-brand-border flex items-center justify-center mx-auto">
              <Smartphone className="w-7 h-7 text-slate-400" aria-hidden />
            </div>

            <div className="space-y-2">
              <h2 className="text-white font-bold text-lg">Reset via the app</h2>
              <p className="text-slate-400 text-sm leading-relaxed">
                Open LiftL0g on your device, go to{" "}
                <span className="text-slate-300 font-medium">Settings → Account → Reset Password</span>,
                and we'll send a secure code to your email.
              </p>
            </div>

            <a
              href="/#download"
              className="btn-primary w-full py-3.5 flex items-center justify-center gap-2"
            >
              Get the App
              <ArrowRight className="w-4 h-4" aria-hidden />
            </a>
          </div>

          <p className="mt-6 text-center text-slate-600 text-xs">
            Already have the app?{" "}
            <Link
              to="/sign-in"
              className="text-slate-400 hover:text-brand-sky transition-colors underline underline-offset-2"
            >
              Back to sign in
            </Link>
          </p>

          <p className="mt-3 text-center text-slate-600 text-xs">
            Still stuck?{" "}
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
