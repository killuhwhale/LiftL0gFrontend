import { AlertCircle, CheckCircle2 } from "lucide-react";
import AnimatedSection from "../components/AnimatedSection";

const problems = [
  "Cluttered UIs that interrupt your flow mid-set",
  "Apps that don't show real progress over time",
  "Paying for plans you never actually use",
  "Ads popping up right when you need to focus",
  "No way to see if you're actually getting stronger",
];

const solutions = [
  "Clean, distraction-free interface built for the gym floor",
  "Visual strength charts that prove your gains are real",
  "Curated expert plans you can start today",
  "Zero ads — premium is 100% ad-free",
  "Progress tracking that actually shows your trajectory",
];

export default function Problem() {
  return (
    <section className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-16">
          <span className="section-label mb-4">The Problem</span>
          <h2 className="text-4xl sm:text-5xl font-black text-white mb-4 mt-6">
            Most workout apps are{" "}
            <span className="text-red-400">holding you back</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Bloated interfaces, meaningless stats, and ads at every turn. Your training deserves better.
          </p>
        </AnimatedSection>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Problems */}
          <AnimatedSection direction="left" className="card p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center justify-center">
                <AlertCircle className="w-5 h-5 text-red-400" />
              </div>
              <h3 className="text-xl font-bold text-white">Other apps</h3>
            </div>
            <ul className="space-y-4">
              {problems.map((problem, i) => (
                <li key={i} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-red-500/20 flex items-center justify-center shrink-0 mt-0.5">
                    <span className="text-red-400 text-xs font-bold">✕</span>
                  </div>
                  <span className="text-slate-400 text-sm">{problem}</span>
                </li>
              ))}
            </ul>
          </AnimatedSection>

          {/* Solutions */}
          <AnimatedSection direction="right" className="rounded-2xl border border-brand-primary/30 p-8" style={{ background: "linear-gradient(135deg, rgba(0,90,255,0.05), rgba(30,41,59,0.8))" }}>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-brand-primary/10 border border-brand-primary/20 flex items-center justify-center">
                <CheckCircle2 className="w-5 h-5 text-brand-sky" />
              </div>
              <h3 className="text-xl font-bold text-white">RepTrackrr</h3>
            </div>
            <ul className="space-y-4">
              {solutions.map((solution, i) => (
                <li key={i} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-brand-primary/20 flex items-center justify-center shrink-0 mt-0.5">
                    <CheckCircle2 className="w-3 h-3 text-brand-sky" />
                  </div>
                  <span className="text-slate-200 text-sm">{solution}</span>
                </li>
              ))}
            </ul>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
