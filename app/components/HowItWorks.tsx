"use client";

import { motion } from "framer-motion";

const steps = [
  {
    number: "01",
    title: "Signal Ingestion Layer",
    description:
      "40+ heterogeneous data sources stream into the ingestion pipeline simultaneously — market feeds, SEC filings, patent databases, job postings, web crawls, and proprietary dark-web monitors. All normalized to a unified signal schema.",
    tech: ["Kafka Streams", "gRPC ingestion", "Schema Registry", "Vector normalization"],
    color: "from-amber-500/20 to-transparent",
  },
  {
    number: "02",
    title: "Multi-Vector Analysis Engine",
    description:
      "Each signal is decomposed into 23 feature vectors and cross-correlated against 18 months of historical signal behavior. Transformer-based models identify structural patterns invisible to linear analysis.",
    tech: ["Transformer models", "Feature decomposition", "Cross-correlation engine", "Temporal attention"],
    color: "from-amber-600/20 to-transparent",
  },
  {
    number: "03",
    title: "Opportunity Scoring & Ranking",
    description:
      "Signals are ranked on the 7-dimensional opportunity matrix in real-time. The scoring system adapts continuously based on outcome feedback — what you act on teaches the system what matters.",
    tech: ["Reinforcement learning", "7-axis scoring", "Real-time ranking", "Feedback loops"],
    color: "from-amber-500/20 to-transparent",
  },
  {
    number: "04",
    title: "Autonomous Delivery & Integration",
    description:
      "High-confidence signals trigger autonomous delivery across configured channels. Full provenance chain attached — every signal arrives with its source lineage, score rationale, and suggested response window.",
    tech: ["Webhook dispatch", "Sentinel API", "Provenance chain", "Decay modeling"],
    color: "from-amber-600/20 to-transparent",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="relative py-28 overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-40 pointer-events-none" />

      {/* Side glow */}
      <div className="absolute top-1/2 -left-40 w-80 h-80 bg-amber-500/6 blur-[100px] rounded-full pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center gap-2 mb-5">
            <div className="h-px w-8 bg-amber-500/50" />
            <span className="text-xs font-mono text-amber-500/70 uppercase tracking-widest">
              Technical Architecture
            </span>
            <div className="h-px w-8 bg-amber-500/50" />
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-5">
            How Signal Forge <span className="text-gradient">Works</span>
          </h2>
          <p className="text-lg text-white/50 max-w-2xl mx-auto leading-relaxed">
            A four-layer intelligence pipeline designed for throughput, accuracy, and
            autonomous action — built on the same infrastructure that powers the entire
            Sentinel suite.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="space-y-8">
          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, x: i % 2 === 0 ? -32 : 32 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: i * 0.1 }}
              className="relative"
            >
              <div className="glass rounded-2xl p-8 lg:p-10 hover:border-amber-500/25 transition-all duration-300 group">
                <div className="flex flex-col lg:flex-row gap-8 items-start">
                  {/* Number */}
                  <div className="flex-shrink-0">
                    <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${step.color} border border-amber-500/20 flex items-center justify-center`}>
                      <span className="text-xl font-bold font-mono text-amber-400">
                        {step.number}
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <h3 className="text-xl lg:text-2xl font-bold text-white mb-3">
                      {step.title}
                    </h3>
                    <p className="text-white/55 leading-relaxed mb-5 max-w-2xl">
                      {step.description}
                    </p>

                    {/* Tech tags */}
                    <div className="flex flex-wrap gap-2">
                      {step.tech.map((t) => (
                        <span
                          key={t}
                          className="px-3 py-1 rounded-full text-xs font-mono text-amber-500/70 bg-amber-500/8 border border-amber-500/15"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Arrow (except last) */}
                  {i < steps.length - 1 && (
                    <div className="hidden lg:flex items-center text-amber-500/30">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                      </svg>
                    </div>
                  )}
                </div>
              </div>

              {/* Connector line */}
              {i < steps.length - 1 && (
                <div className="absolute left-8 -bottom-4 w-px h-8 bg-gradient-to-b from-amber-500/30 to-transparent lg:hidden" />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
