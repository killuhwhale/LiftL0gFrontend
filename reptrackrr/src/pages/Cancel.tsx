import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { XCircle, ArrowRight, MessageCircle } from "lucide-react";

export default function Cancel() {
  return (
    <div className="min-h-screen flex items-center justify-center pt-16 pb-20">
      <div className="max-w-lg w-full mx-auto px-4 sm:px-6 text-center">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 15 }}
          className="w-24 h-24 rounded-full bg-slate-800 border-2 border-slate-700 flex items-center justify-center mx-auto mb-8"
        >
          <XCircle className="w-12 h-12 text-slate-400" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <h1 className="text-4xl font-black text-white mb-4">
            No worries — nothing was charged.
          </h1>
          <p className="text-slate-400 text-lg mb-8 leading-relaxed">
            You cancelled checkout and your card was not charged.
            Whenever you're ready, we'll be here.
          </p>

          <div className="card p-6 mb-8 text-left">
            <p className="text-slate-400 text-sm mb-4">Still on the fence? Here's what Premium gives you:</p>
            <ul className="space-y-2">
              {[
                "🚫 Zero ads — ever",
                "🤖 AI workout generator",
                "📋 World-class training plans",
                "💪 Up to 15 workouts per day",
              ].map((item) => (
                <li key={item} className="text-slate-300 text-sm">{item}</li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/pricing" className="btn-primary">
              Try Premium Again
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a href="mailto:support@reptrackrr.com" className="btn-ghost">
              <MessageCircle className="w-4 h-4" />
              Ask a Question
            </a>
          </div>

          <div className="mt-8">
            <Link to="/" className="text-slate-500 hover:text-slate-300 text-sm transition-colors inline-flex items-center gap-2">
              <ArrowRight className="w-3.5 h-3.5 rotate-180" />
              Back to home
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
