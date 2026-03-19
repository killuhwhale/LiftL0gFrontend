import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { XCircle, ArrowRight, RefreshCw } from "lucide-react";

export default function Cancel() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center pt-16 pb-20">
      <div className="max-w-lg w-full mx-auto px-4 sm:px-6 text-center">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 15 }}
          className="w-24 h-24 rounded-full bg-slate-500/20 border-2 border-slate-500/30 flex items-center justify-center mx-auto mb-8"
        >
          <XCircle className="w-12 h-12 text-slate-400" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h1 className="text-4xl font-black text-white mb-4">
            No worries!
          </h1>
          <p className="text-slate-400 text-lg mb-8 leading-relaxed">
            You cancelled before completing checkout. No charges were made.
            You can upgrade anytime you're ready.
          </p>

          <div className="card p-6 mb-8">
            <p className="text-slate-300 text-sm mb-4">
              Remember, Premium unlocks:
            </p>
            <ul className="text-slate-500 text-sm space-y-2 text-left max-w-xs mx-auto">
              <li>• Zero ads</li>
              <li>• AI workout generator</li>
              <li>• 15 workouts per day</li>
              <li>• World-class training plans</li>
              <li>• Gyms & Classes</li>
            </ul>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => navigate("/pricing")}
              className="btn-primary"
            >
              <RefreshCw className="w-4 h-4" />
              Try Again
            </button>
            <Link to="/" className="btn-ghost">
              Back to Home
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
