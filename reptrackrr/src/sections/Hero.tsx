import { motion } from "framer-motion";
import { ArrowRight, Star, TrendingUp, Zap } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { APP_CONFIG } from "../config/stripe";

export default function Hero() {
  const navigate = useNavigate();

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Background effects */}
      <div className="absolute inset-0 bg-hero-glow" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-orange-500/5 blur-3xl animate-pulse-slow" />
      <div className="absolute bottom-1/4 right-1/4 w-64 h-64 rounded-full bg-amber-500/5 blur-3xl animate-pulse-slow" style={{ animationDelay: "2s" }} />
      
      {/* Grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(249,115,22,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(249,115,22,0.5) 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Copy */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <span className="section-label mb-6 inline-flex">
                <Zap className="w-3 h-3" />
                Track. Progress. Dominate.
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-5xl sm:text-6xl lg:text-7xl font-black leading-[1.05] tracking-tight mb-6"
            >
              Track Every Rep.{" "}
              <span className="gradient-text">Unlock Every</span>{" "}
              Gain.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-xl text-slate-400 leading-relaxed mb-8 max-w-xl"
            >
              The no-BS workout tracker that shows you exactly how hard you work —
              and <em className="text-slate-200 not-italic font-medium">proves</em> you're getting stronger.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap gap-4 mb-10"
            >
              <button
                onClick={() => navigate("/pricing")}
                className="btn-primary text-base px-8 py-4 text-lg"
              >
                Get Premium <ArrowRight className="w-5 h-5" />
              </button>
              <a
                href={APP_CONFIG.appStoreUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost text-base px-8 py-4 text-lg"
              >
                Download Free
              </a>
            </motion.div>

            {/* Social proof */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-wrap items-center gap-6"
            >
              <div className="flex items-center gap-2">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-orange-400 text-orange-400" />
                  ))}
                </div>
                <span className="text-sm text-slate-400">4.8 App Store</span>
              </div>
              <div className="h-4 w-px bg-brand-border" />
              <div className="flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-green-400" />
                <span className="text-sm text-slate-400">10,000+ athletes</span>
              </div>
            </motion.div>
          </div>

          {/* Right: Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex justify-center lg:justify-end"
          >
            <PhoneMockup />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function PhoneMockup() {
  const workouts = [
    { name: "Bench Press", sets: "5×5", weight: "225 lbs", pr: true },
    { name: "Squat", sets: "3×8", weight: "315 lbs", pr: false },
    { name: "Deadlift", sets: "1×5", weight: "405 lbs", pr: true },
    { name: "OHP", sets: "4×6", weight: "145 lbs", pr: false },
  ];

  return (
    <div className="relative">
      {/* Glow behind phone */}
      <div className="absolute inset-0 bg-orange-500/20 blur-3xl rounded-full scale-75" />
      
      {/* Phone frame */}
      <motion.div
        animate={{ y: [0, -12, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="relative w-72 rounded-[2.5rem] border-2 border-brand-border overflow-hidden"
        style={{
          background: "linear-gradient(145deg, #111118, #1A1A2E)",
          boxShadow: "0 0 60px rgba(249,115,22,0.2), 0 40px 80px rgba(0,0,0,0.5)",
        }}
      >
        {/* Status bar */}
        <div className="flex justify-between items-center px-6 pt-4 pb-2">
          <span className="text-xs text-slate-500">9:41</span>
          <div className="w-24 h-1 bg-brand-border rounded-full" />
          <div className="flex gap-1">
            <div className="w-1 h-3 bg-slate-500 rounded-sm" />
            <div className="w-1 h-4 bg-slate-400 rounded-sm" />
            <div className="w-1 h-5 bg-orange-400 rounded-sm" />
          </div>
        </div>

        {/* App header */}
        <div className="px-4 py-3 flex items-center justify-between border-b border-brand-border">
          <div>
            <p className="text-xs text-slate-500">TODAY'S WORKOUT</p>
            <p className="text-white font-bold">Push Day 💪</p>
          </div>
          <div className="px-3 py-1 rounded-full text-xs font-semibold"
            style={{ background: "rgba(249,115,22,0.2)", color: "#FB923C" }}>
            LIVE
          </div>
        </div>

        {/* Workout list */}
        <div className="p-4 space-y-3">
          {workouts.map((w, i) => (
            <motion.div
              key={w.name}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 + i * 0.1 }}
              className="flex items-center justify-between p-3 rounded-xl"
              style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(42,42,62,0.8)" }}
            >
              <div>
                <p className="text-sm font-medium text-white">{w.name}</p>
                <p className="text-xs text-slate-500">{w.sets} · {w.weight}</p>
              </div>
              {w.pr && (
                <span className="text-xs font-bold px-2 py-0.5 rounded-full"
                  style={{ background: "rgba(249,115,22,0.2)", color: "#F97316" }}>
                  PR 🔥
                </span>
              )}
            </motion.div>
          ))}
        </div>

        {/* Progress bar */}
        <div className="px-4 pb-4">
          <div className="flex justify-between text-xs text-slate-500 mb-1.5">
            <span>Progress</span>
            <span>3/4 exercises</span>
          </div>
          <div className="h-2 bg-brand-border rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: "75%" }}
              transition={{ duration: 1.5, delay: 1 }}
              className="h-full rounded-full"
              style={{ background: "linear-gradient(90deg, #F97316, #FB923C)" }}
            />
          </div>
        </div>

        {/* Bottom chart preview */}
        <div className="px-4 pb-6">
          <p className="text-xs text-slate-500 mb-2">STRENGTH TREND</p>
          <div className="flex items-end gap-1 h-12">
            {[40, 55, 48, 65, 62, 75, 80, 70, 85, 90, 88, 95].map((h, i) => (
              <motion.div
                key={i}
                initial={{ height: 0 }}
                animate={{ height: `${h}%` }}
                transition={{ delay: 1.2 + i * 0.05, duration: 0.4 }}
                className="flex-1 rounded-t-sm"
                style={{
                  background: i === 11
                    ? "linear-gradient(180deg, #F97316, #FB923C)"
                    : "rgba(249,115,22,0.3)",
                }}
              />
            ))}
          </div>
        </div>
      </motion.div>

      {/* Floating badges */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1 }}
        className="absolute -right-4 top-1/4 card px-3 py-2 text-xs"
        style={{ boxShadow: "0 0 20px rgba(34,197,94,0.2)" }}
      >
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          <span className="text-green-400 font-semibold">New PR! 🎉</span>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.2 }}
        className="absolute -left-4 bottom-1/3 card px-3 py-2 text-xs"
      >
        <div className="text-slate-400">Volume</div>
        <div className="text-orange-400 font-bold">+23% this month</div>
      </motion.div>
    </div>
  );
}
