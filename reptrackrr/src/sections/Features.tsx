import { motion } from "framer-motion";
import {
  BarChart3,
  Bot,
  ClipboardList,
  Flame,
  Building2,
  ShieldOff,
  CheckCircle2,
} from "lucide-react";
import AnimatedSection from "../components/AnimatedSection";

const features = [
  {
    icon: BarChart3,
    title: "Visualize Your Progress",
    description:
      "Beautiful charts that reveal your strength gains over time. Know exactly how much stronger you've gotten this month.",
    color: "text-blue-400",
    bg: "bg-blue-500/10",
    border: "border-blue-500/20",
  },
  {
    icon: Bot,
    title: "AI Workout Generator",
    description:
      "Tell the AI your goals, available equipment, and experience level. Get a perfectly tailored workout in seconds.",
    color: "text-purple-400",
    bg: "bg-purple-500/10",
    border: "border-purple-500/20",
    premium: true,
  },
  {
    icon: ClipboardList,
    title: "World-Class Plans",
    description:
      "Proven programs — 5×5, PPL, GZCLP, and more — built by coaches and backed by science. Just follow the plan.",
    color: "text-brand-sky",
    bg: "bg-brand-primary/10",
    border: "border-brand-primary/20",
    premium: true,
  },
  {
    icon: Flame,
    title: "15 Workouts Per Day",
    description:
      "Log every session, every split. Morning lift + evening run? No problem. Premium users get unlimited daily logs.",
    color: "text-red-400",
    bg: "bg-red-500/10",
    border: "border-red-500/20",
    premium: true,
  },
  {
    icon: Building2,
    title: "Gyms & Classes",
    description:
      "Create your own gym, post class workouts, and manage your crew. Perfect for coaches, boxes, and training partners.",
    color: "text-green-400",
    bg: "bg-green-500/10",
    border: "border-green-500/20",
    premium: true,
  },
  {
    icon: ShieldOff,
    title: "Zero Ads. Ever.",
    description:
      "No banners, no pop-ups, no distractions mid-set. Premium is ad-free for life — because your focus matters.",
    color: "text-amber-400",
    bg: "bg-brand-teal/10",
    border: "border-amber-500/20",
    premium: true,
  },
];

export default function Features() {
  return (
    <section id="features" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-16">
          <span className="section-label mb-4">Why RepTrackrr</span>
          <h2 className="text-4xl sm:text-5xl font-black text-white mb-4 mt-6">
            Everything you need.
            <br />
            <span className="gradient-text">Nothing you don't.</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Built by lifters, for lifters. No bloat, no confusion — just the tools
            you need to train harder and grow faster.
          </p>
        </AnimatedSection>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                whileHover={{ y: -6, transition: { duration: 0.2 } }}
                className={`feature-card border ${feature.border} group`}
              >
                <div className={`w-12 h-12 rounded-xl ${feature.bg} border ${feature.border} flex items-center justify-center mb-4`}>
                  <Icon className={`w-6 h-6 ${feature.color}`} />
                </div>

                <div className="flex items-start justify-between mb-2">
                  <h3 className="text-lg font-bold text-white">{feature.title}</h3>
                  {feature.premium && (
                    <span className="ml-2 mt-0.5 text-xs px-2 py-0.5 rounded-full font-semibold shrink-0"
                      style={{ background: "rgba(0,90,255,0.15)", color: "#38bdf8" }}>
                      Premium
                    </span>
                  )}
                </div>

                <p className="text-slate-400 text-sm leading-relaxed">{feature.description}</p>

                <div className="mt-4 flex items-center gap-2 text-xs text-slate-500 group-hover:text-slate-300 transition-colors">
                  <CheckCircle2 className={`w-3.5 h-3.5 ${feature.color}`} />
                  <span>
                    {feature.premium ? "Included in Premium" : "Free for everyone"}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
