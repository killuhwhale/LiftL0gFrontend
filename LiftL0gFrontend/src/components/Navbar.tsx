import { useState, useEffect, useId } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Dumbbell } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const menuId = useId();
  const { isLoggedIn, isPremium, logout } = useAuth();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setMenuOpen(false); }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setMenuOpen(false); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  // Build nav links based on auth state
  const navLinks = [
    { label: "Features",     href: "/#features" },
    ...(!isPremium ? [{ label: "Pricing", href: "/pricing" }] : []),
    { label: "AI Credits",   href: "/ai-credits" },
    { label: "Manage Plan",  href: "/manage-subscription" },
  ];

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "glass-nav" : "bg-transparent"
      }`}
      role="banner"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-2 group rounded-lg focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2 focus-visible:ring-offset-transparent focus-visible:outline-none"
            aria-label="LiftL0g — home"
          >
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-primary to-brand-teal flex items-center justify-center shadow-lg group-hover:shadow-brand-primary/40 transition-shadow">
              <Dumbbell className="w-4 h-4 text-white" aria-hidden />
            </div>
            <span className="font-bold text-lg text-white tracking-tight">
              Lift<span className="gradient-text">L0g</span>
            </span>
          </Link>

          {/* Desktop nav */}
          <nav aria-label="Main navigation" className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => {
              const isActive = pathname === link.href || (link.href.startsWith("/#") && pathname === "/");
              return (
                <a
                  key={link.label}
                  href={link.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`text-sm transition-colors hover:text-white focus-visible:outline-none focus-visible:text-brand-sky ${
                    isActive ? "text-white" : "text-slate-400"
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
            {isLoggedIn ? (
              <button
                onClick={handleLogout}
                className="text-sm text-slate-400 hover:text-white transition-colors focus-visible:outline-none focus-visible:text-brand-sky"
              >
                Sign Out
              </button>
            ) : (
              <a
                href="/sign-in"
                aria-current={pathname === "/sign-in" ? "page" : undefined}
                className={`text-sm transition-colors hover:text-white focus-visible:outline-none focus-visible:text-brand-sky ${
                  pathname === "/sign-in" ? "text-white" : "text-slate-400"
                }`}
              >
                Sign In
              </a>
            )}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center">
            {isPremium ? (
              <button
                onClick={() => navigate("/manage-subscription")}
                className="btn-ghost text-sm px-5 py-2.5"
                aria-label="Manage your Premium membership"
              >
                Manage Plan
              </button>
            ) : (
              <button
                onClick={() => navigate("/pricing")}
                className="btn-primary text-sm px-5 py-2.5"
                aria-label="Get Premium membership"
              >
                Get Premium
              </button>
            )}
          </div>

          {/* Mobile menu toggle */}
          <button
            className="md:hidden text-slate-400 hover:text-white transition-colors p-2 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls={menuId}
          >
            {menuOpen
              ? <X className="w-6 h-6" aria-hidden />
              : <Menu className="w-6 h-6" aria-hidden />
            }
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id={menuId}
            role="navigation"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="md:hidden glass-nav border-t border-brand-border"
          >
            <div className="px-4 pt-2 pb-4 space-y-1">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="block py-3 text-slate-300 hover:text-white transition-colors border-b border-brand-border/50 text-sm focus-visible:outline-none focus-visible:text-brand-sky"
                >
                  {link.label}
                </a>
              ))}
              {isLoggedIn ? (
                <button
                  onClick={() => { setMenuOpen(false); handleLogout(); }}
                  className="block w-full text-left py-3 text-slate-300 hover:text-white transition-colors border-b border-brand-border/50 text-sm"
                >
                  Sign Out
                </button>
              ) : (
                <a
                  href="/sign-in"
                  onClick={() => setMenuOpen(false)}
                  className="block py-3 text-slate-300 hover:text-white transition-colors border-b border-brand-border/50 text-sm"
                >
                  Sign In
                </a>
              )}
              {isPremium ? (
                <button
                  onClick={() => { setMenuOpen(false); navigate("/manage-subscription"); }}
                  className="btn-ghost w-full mt-3"
                  aria-label="Manage your Premium membership"
                >
                  Manage Plan
                </button>
              ) : (
                <button
                  onClick={() => { setMenuOpen(false); navigate("/pricing"); }}
                  className="btn-primary w-full mt-3"
                  aria-label="Get Premium membership"
                >
                  Get Premium
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
