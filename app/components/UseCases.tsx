"use client";

import { motion } from "framer-motion";
import { useState } from "react";

const useCases = [
  {
    id: "pe",
    label: "Private Equity",
    icon: "📊",
    headline: "Source deals before they hit Pitchbook",
    description:
      "Track regulatory filings, patent activity, and executive movement patterns to identify acquisition targets 60–90 days before deal processes formally launch. Signal Forge flags structural distress and growth inflection points invisible to traditional sourcing.",
    signals: ["SEC Form 4 clustering", "Job posting velocity", "Patent filing spikes", "Executive LinkedIn movement"],
    outcome: "2.3× faster deal origination vs. traditional sourcing workflows",
  },
  {
    id: "vc",
    label: "Venture & Growth",
    icon: "🚀",
    headline: "Get to founders before term sheets do",
    description:
      "Surface breakthrough startups at the inflection point: product-market fit signals, team formation patterns, stealth hiring surges, and GitHub commit velocity spikes. Know which spaces are heating up before TechCrunch does.",
    signals: ["GitHub activity anomalies", "Stealth hiring patterns", "Domain registration clusters", "YC alumni velocity"],
    outcome: "Identify emerging categories 30–45 days before mainstream VC attention",
  },
  {
    id: "corp",
    label: "Corporate Strategy",
    icon: "🏛️",
    headline: "Competitive radar that never sleeps",
    description:
      "Monitor competitor strategic moves across 40+ signal sources simultaneously. Contract wins, key hires, regulatory approvals, technology partnerships, and supply chain shifts — triangulated into a coherent competitive picture.",
    signals: ["Contract award databases", "Regulatory approval feeds", "Partnership announcements", "Supply chain mapping"],
    outcome: "Full competitive signal coverage with zero analyst overhead",
  },
  {
    id: "trading",
    label: "Quantitative Trading",
    icon: "⚡",
    headline: "Alpha from non-consensus signal layers",
    description:
      "Build systematic edge from alternative data streams: satellite imagery, cargo vessel movement, credit card aggregates, weather-to-crop yield correlations, and social sentiment velocity normalized for noise.",
    signals: ["Satellite data feeds", "Vessel AIS tracking", "Alt-data normalization", "Sentiment velocity"],
    outcome: "Non-correlated alpha generation from 12+ alternative data categories",
  },
  {
    id: "gov",
    label: "Policy & Intelligence",
    icon: "🛡️",
    headline: "Geopolitical signal before mainstream awareness",
    description:
      "Track regulatory shifts, political risk indicators, and geopolitical stress signals across 180 jurisdictions. From sanctions pre-announcement patterns to supply chain disruption forecasting — intelligence infrastructure for critical decisions.",
    signals: ["Multi-jurisdiction regulatory feeds", "Diplomatic communication patterns", "Economic pressure indicators", "Trade flow anomalies"],
    outcome: "72-hour average lead time on major regulatory and geopolitical shifts",
  },
];

export default function UseCases() {
  const [active, setActive] = useState("pe");
  const current = useCases.find((u) => u.id === active)!;

  return (
    <section id="use-cases" className="relative py-28 overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-amber-500/4 blur-[120px] rounded-full pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 mb-5">
            <div className="h-px w-8 bg-amber-500/50" />
            <span className="text-xs font-mono text-amber-500/70 uppercase tracking-widest">
              Use Cases
            </span>
            <div className="h-px w-8 bg-amber-500/50" />
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-5">
            Built for <span className="text-gradient">Decision Makers</span>
          </h2>
          <p className="text-lg text-white/50 max-w-2xl mx-auto leading-relaxed">
            Signal Forge operates across industries where information asymmetry
            translates directly into competitive advantage.
          </p>
        </motion.div>

        {/* Tab bar */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {useCases.map((uc) => (
            <button
              key={uc.id}
              onClick={() => setActive(uc.id)}
              className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                active === uc.id
                  ? "bg-amber-500 text-black shadow-[0_0_20px_rgba(245,158,11,0.35)]"
                  : "glass text-white/60 hover:text-white hover:border-amber-500/30"
              }`}
            >
              <span className="mr-2">{uc.icon}</span>
              {uc.label}
            </button>
          ))}
        </div>

        {/* Content card */}
        <motion.div
          key={active}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="glass rounded-3xl p-8 lg:p-12 border border-amber-500/15"
        >
          <div className="grid lg:grid-cols-2 gap-10 items-start">
            <div>
              <div className="text-4xl mb-4">{current.icon}</div>
              <h3 className="text-2xl lg:text-3xl font-bold text-white mb-4">
                {current.headline}
              </h3>
              <p className="text-white/60 leading-relaxed mb-6">
                {current.description}
              </p>

              {/* Outcome */}
              <div className="p-4 rounded-xl bg-amber-500/8 border border-amber-500/20">
                <div className="text-[10px] font-mono text-amber-500/60 uppercase tracking-widest mb-1.5">
                  Measured Outcome
                </div>
                <p className="text-sm text-amber-300 font-medium">{current.outcome}</p>
              </div>
            </div>

            <div>
              <div className="text-xs font-mono text-amber-500/60 uppercase tracking-widest mb-4">
                Active Signal Sources
              </div>
              <div className="space-y-3">
                {current.signals.map((signal, i) => (
                  <motion.div
                    key={signal}
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.08 }}
                    className="flex items-center gap-3 p-3.5 rounded-xl bg-white/[0.03] border border-white/[0.06]"
                  >
                    <motion.div
                      className="w-2 h-2 rounded-full bg-amber-400 flex-shrink-0"
                      animate={{ opacity: [1, 0.3, 1] }}
                      transition={{ duration: 2, repeat: Infinity, delay: i * 0.4 }}
                    />
                    <span className="text-sm text-white/70 font-mono">{signal}</span>
                    <div className="ml-auto text-xs text-amber-500/40 font-mono">ACTIVE</div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
