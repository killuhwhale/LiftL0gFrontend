import { Star } from "lucide-react";
import AnimatedSection from "../components/AnimatedSection";
import { motion } from "framer-motion";

const testimonials = [
  {
    name: "Marcus T.",
    role: "Powerlifter · 3 years",
    initials: "MT",
    color: "from-brand-primary to-red-500",
    text: "I've tried every app out there. RepTrackrr is the first one that actually shows me my progress in a way that makes me want to push harder. The strength charts are addictive.",
    rating: 5,
  },
  {
    name: "Sarah K.",
    role: "CrossFit Coach · 5 years",
    initials: "SK",
    color: "from-purple-500 to-blue-500",
    text: "I use this for my entire class. Being able to create a workout and have all my athletes log it is a game changer. Premium is absolutely worth it for coaches.",
    rating: 5,
  },
  {
    name: "James R.",
    role: "Gym Bro · beginner",
    initials: "JR",
    color: "from-green-500 to-teal-500",
    text: "Started 8 months ago not knowing what I was doing. The AI gave me a plan, I followed it, and I've literally doubled my squat. The app makes it stupidly easy to stay consistent.",
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-radial from-brand-primary/3 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <AnimatedSection className="text-center mb-16">
          <span className="section-label mb-4">Real Athletes</span>
          <h2 className="text-4xl sm:text-5xl font-black text-white mb-4 mt-6">
            They track. They{" "}
            <span className="gradient-text">progress.</span>
          </h2>
        </AnimatedSection>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="card p-6 flex flex-col"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(t.rating)].map((_, j) => (
                  <Star key={j} className="w-4 h-4 fill-brand-sky text-brand-sky" />
                ))}
              </div>

              {/* Quote */}
              <p className="text-slate-300 text-sm leading-relaxed flex-1 mb-6">
                "{t.text}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${t.color} flex items-center justify-center text-white font-bold text-sm shrink-0`}>
                  {t.initials}
                </div>
                <div>
                  <p className="text-white font-semibold text-sm">{t.name}</p>
                  <p className="text-slate-500 text-xs">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
