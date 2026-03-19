import { Smartphone } from "lucide-react";
import AnimatedSection from "../components/AnimatedSection";
import { APP_CONFIG } from "../config/stripe";

export default function Download() {
  return (
    <section id="download" className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className="rounded-3xl p-10 sm:p-16 relative overflow-hidden text-center"
          style={{
            background: "linear-gradient(135deg, #1A1A2E, #111118)",
            border: "1px solid rgba(249,115,22,0.2)",
          }}
        >
          {/* Background glow */}
          <div className="absolute inset-0 bg-orange-glow opacity-50" />

          <AnimatedSection className="relative">
            <div className="flex justify-center mb-6">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-orange-500 to-amber-400 flex items-center justify-center shadow-lg"
                style={{ boxShadow: "0 0 40px rgba(249,115,22,0.4)" }}>
                <Smartphone className="w-8 h-8 text-white" />
              </div>
            </div>

            <h2 className="text-4xl sm:text-5xl font-black text-white mb-4">
              Start free.{" "}
              <span className="gradient-text">Upgrade when you're ready.</span>
            </h2>
            <p className="text-slate-400 text-lg max-w-xl mx-auto mb-10">
              Download RepTrackrr now on iOS or Android. No credit card required.
              Upgrade to Premium whenever you want to unlock everything.
            </p>

            <div className="flex flex-wrap justify-center gap-4">
              {/* App Store */}
              <a
                href={APP_CONFIG.appStoreUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 px-6 py-3.5 rounded-2xl border border-brand-border bg-white/5 hover:bg-white/10 hover:border-white/20 transition-all group"
              >
                <svg className="w-7 h-7 text-white" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
                </svg>
                <div className="text-left">
                  <div className="text-xs text-slate-400 leading-none">Download on the</div>
                  <div className="text-base font-semibold text-white leading-tight">App Store</div>
                </div>
              </a>

              {/* Google Play */}
              <a
                href={APP_CONFIG.playStoreUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 px-6 py-3.5 rounded-2xl border border-brand-border bg-white/5 hover:bg-white/10 hover:border-white/20 transition-all group"
              >
                <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none">
                  <path d="M3.18 23.92a2.06 2.06 0 001.09-.32l.06-.03 12.18-7.01-2.64-2.65L3.18 23.92z" fill="#EA4335"/>
                  <path d="M22.45 10.42l-.01-.01-2.62-1.51-2.93 2.61 2.93 2.93 2.6-1.5a1.47 1.47 0 00.03-2.52z" fill="#FBBC04"/>
                  <path d="M3.27.1a1.47 1.47 0 00-.09.52v22.76l.09.1 10.91-11.19L3.27.1z" fill="#4285F4"/>
                  <path d="M13.87 12.29L16.82 9.3 4.33.07l-.06-.04L13.87 12.29z" fill="#34A853"/>
                </svg>
                <div className="text-left">
                  <div className="text-xs text-slate-400 leading-none">Get it on</div>
                  <div className="text-base font-semibold text-white leading-tight">Google Play</div>
                </div>
              </a>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
