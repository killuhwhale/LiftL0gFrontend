import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Home, Dumbbell } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center text-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-md"
      >
        <div className="text-8xl font-black gradient-text mb-6">404</div>
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-brand-primary/20 to-brand-teal/20 border border-brand-primary/30 flex items-center justify-center mx-auto mb-6">
          <Dumbbell className="w-8 h-8 text-brand-sky" />
        </div>
        <h1 className="text-2xl font-bold text-white mb-3">Page not found</h1>
        <p className="text-slate-400 mb-8">
          Looks like this page skipped leg day. Let's get you back on track.
        </p>
        <Link to="/" className="btn-primary inline-flex">
          <Home className="w-4 h-4" />
          Back to home
        </Link>
      </motion.div>
    </div>
  );
}
