
import { Dumbbell, Twitter, Instagram, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-brand-border bg-brand-darker">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-primary to-brand-teal flex items-center justify-center">
                <Dumbbell className="w-4 h-4 text-white" />
              </div>
              <span className="font-bold text-lg text-white">
                Rep<span className="gradient-text">Trackrr</span>
              </span>
            </div>
            <p className="text-slate-400 text-sm max-w-xs leading-relaxed">
              The no-BS workout tracker that shows you exactly how hard you work — and proves you're getting stronger.
            </p>
            <div className="flex items-center gap-3 mt-4">
              <a href="#" className="text-slate-500 hover:text-brand-sky transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-slate-500 hover:text-brand-sky transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="mailto:support@reptrackrr.com" className="text-slate-500 hover:text-brand-sky transition-colors">
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Product</h3>
            <ul className="space-y-2">
              {[
                { label: "Features", href: "/#features" },
                { label: "Pricing", href: "/pricing" },
                { label: "Download App", href: "/#download" },
              ].map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-slate-400 hover:text-white text-sm transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Support</h3>
            <ul className="space-y-2">
              {[
                { label: "Manage Subscription", href: "/manage-subscription" },
                { label: "Privacy Policy", href: "/privacy" },
                { label: "Terms of Service", href: "/terms" },
                { label: "Contact Us", href: "mailto:support@reptrackrr.com" },
              ].map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-slate-400 hover:text-white text-sm transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-8 border-t border-brand-border flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-slate-500 text-sm">
            © {new Date().getFullYear()} RepTrackrr. All rights reserved.
          </p>
          <p className="text-slate-600 text-xs">
            Built with 🔥 for serious athletes
          </p>
        </div>
      </div>
    </footer>
  );
}
