import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import { ToastProvider } from "./components/Toast";
import { AuthProvider } from "./context/AuthContext";
import ErrorBoundary from "./components/ErrorBoundary";
import PageMeta from "./components/PageMeta";
import SkipToContent from "./components/SkipToContent";
import MobileCTABar from "./components/MobileCTABar";

// ─── Route-level code splitting ───────────────────────────────────────────────
// Each page is a separate chunk — only loads when the user navigates to it.
// Home is eager (it's the entry point). Everything else is lazy.
import Home from "./pages/Home";
const Pricing            = lazy(() => import("./pages/Pricing"));
const AICredits          = lazy(() => import("./pages/AICredits"));
const CreditsSuccess     = lazy(() => import("./pages/CreditsSuccess"));
const ManageSubscription = lazy(() => import("./pages/ManageSubscription"));
const SignIn             = lazy(() => import("./pages/SignIn"));
const ForgotPassword     = lazy(() => import("./pages/ForgotPassword"));
const Success            = lazy(() => import("./pages/Success"));
const Cancel             = lazy(() => import("./pages/Cancel"));
const Privacy            = lazy(() => import("./pages/Privacy"));
const Terms              = lazy(() => import("./pages/Terms"));
const NotFound           = lazy(() => import("./pages/NotFound"));

// ─── Page loading fallback ────────────────────────────────────────────────────
function PageLoader() {
  return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <div className="flex flex-col items-center gap-4">
        <div className="w-10 h-10 rounded-full border-2 border-brand-primary/30 border-t-brand-primary animate-spin" />
        <p className="text-slate-500 text-sm">Loading...</p>
      </div>
    </div>
  );
}

// ─── Per-page meta definitions ────────────────────────────────────────────────
const PAGE_META: Record<string, { title: string; description: string }> = {
  "/": {
    title: "LiftL0g — Track Every Rep. Unlock Every Gain.",
    description:
      "The no-BS workout tracker that shows you exactly how hard you work — and proves you're getting stronger. Download free on iOS & Android.",
  },
  "/pricing": {
    title: "Pricing — LiftL0g Premium",
    description:
      "One simple plan. AI workouts, zero ads, 15 sessions/day, world-class plans. Cancel anytime.",
  },
  "/ai-credits": {
    title: "AI Credits — LiftL0g",
    description:
      "Buy AI credits to generate personalized workouts and get expert coaching. No subscription — credits never expire.",
  },
  "/credits-success": {
    title: "Credits Added! — LiftL0g",
    description: "Your AI credits are ready. Open the app to generate workouts and chat with your AI coach.",
  },
  "/manage-subscription": {
    title: "Manage Subscription — LiftL0g",
    description: "Access your Stripe billing portal to update your card, view invoices, or cancel.",
  },
  "/sign-in": {
    title: "Sign In — LiftL0g",
    description: "Sign in to manage your LiftL0g account.",
  },
  "/forgot-password": {
    title: "Forgot Password — LiftL0g",
    description: "Reset your LiftL0g password securely via the app.",
  },
  "/success": {
    title: "Welcome to Premium! — LiftL0g",
    description: "Your Premium membership is active. Open the app to unlock everything.",
  },
  "/cancel": {
    title: "Checkout Cancelled — LiftL0g",
    description: "No worries — nothing was charged. Come back whenever you're ready.",
  },
  "/privacy": {
    title: "Privacy Policy — LiftL0g",
    description: "How LiftL0g collects, uses, and protects your data.",
  },
  "/terms": {
    title: "Terms of Service — LiftL0g",
    description: "LiftL0g Terms of Service — subscriptions, usage limits, and your rights.",
  },
};

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function MetaUpdater() {
  const { pathname } = useLocation();
  const meta = PAGE_META[pathname] ?? {
    title: "LiftL0g — Track Every Rep. Unlock Every Gain.",
    description: "The premium workout tracker for serious athletes.",
  };
  return <PageMeta title={meta.title} description={meta.description} />;
}

function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col min-h-screen">
      <SkipToContent />
      <Navbar />
      <main id="main-content" className="flex-1" tabIndex={-1}>
        {children}
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ToastProvider>
        <AuthProvider>
        <ErrorBoundary>
          <ScrollToTop />
          <MetaUpdater />
          <MobileCTABar />
          <Layout>
            <Suspense fallback={<PageLoader />}>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/pricing" element={<Pricing />} />
                <Route path="/ai-credits" element={<AICredits />} />
                <Route path="/credits-success" element={<CreditsSuccess />} />
                <Route path="/manage-subscription" element={<ManageSubscription />} />
                <Route path="/sign-in" element={<SignIn />} />
                <Route path="/forgot-password" element={<ForgotPassword />} />
                <Route path="/success" element={<Success />} />
                <Route path="/cancel" element={<Cancel />} />
                <Route path="/privacy" element={<Privacy />} />
                <Route path="/terms" element={<Terms />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Suspense>
          </Layout>
        </ErrorBoundary>
        </AuthProvider>
      </ToastProvider>
    </BrowserRouter>
  );
}
