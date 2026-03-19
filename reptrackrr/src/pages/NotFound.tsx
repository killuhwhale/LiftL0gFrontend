import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Dumbbell, ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center pt-16 pb-20">
      <div className="text-center px-4">
        <motion.div
          animate={{ rotate: [0, -10, 10, -5, 5, 0] }}
          transition={{ duration: 1, delay: 0.5 }}
          className="flex justify-center mb-8"
        >
          <div className="w-24 h-24 rounded-3xl bg-gradient-to-br from-orange-500/20 to-amber-500/20 border border-orange-500/30 flex items-center justify-center">
            <Dumbbell className="w-12 h-12 text-orange-400" />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h1 className="text-8xl font-black gradient-text mb-4">404</h1>
          <h2 className="text-2xl font-bold text-white mb-4">
            You've gone off-program
          </h2>
          <p className="text-slate-400 mb-8 max-w-sm mx-auto">
            This page doesn't exist. Let's get you back on track.
          </p>

          <Link to="/" className="btn-primary inline-flex">
            Back to Home
            <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
