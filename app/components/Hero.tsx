"use client";

import { motion, type Variants } from "framer-motion";
import RadarAnimation from "./RadarAnimation";

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.2,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
};

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden grid-bg">
      {/* Background radial glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] rounded-full bg-amber-500/5 blur-[120px]" />
        <div className="absolute top-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-amber-600/4 blur-[80px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 pt-28 pb-20">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Copy */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="text-center lg:text-left"
          >
            {/* Suite badge */}
            <motion.div variants={itemVariants} className="inline-flex items-center gap-2 mb-6">
              <span className="px-3 py-1.5 rounded-full glass border border-amber-500/25 text-xs font-mono text-amber-400 uppercase tracking-widest">
                🛡️ Sentinel Suite · Intelligence & Data Systems
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              variants={itemVariants}
              className="text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight leading-[1.05] mb-6"
            >
              <span className="text-white">See the Signal</span>
              <br />
              <span className="text-gradient">Before the Noise.</span>
            </motion.h1>

            {/* Sub */}
            <motion.p
              variants={itemVariants}
              className="text-lg lg:text-xl text-white/55 leading-relaxed mb-4 max-w-xl mx-auto lg:mx-0"
            >
              Signal Forge is an AI-accelerating opportunity radar that surfaces deals,
              trends, and market signals before mainstream detection — powering the
              intelligence backbone of autonomous decision-making.
            </motion.p>

            <motion.p
              variants={itemVariants}
              className="text-sm text-white/35 mb-10 max-w-xl mx-auto lg:mx-0"
            >
              Built by{" "}
              <a
                href="https://idc.io"
                className="text-amber-500/70 hover:text-amber-400 transition-colors"
              >
                Island Development Crew LLC
              </a>{" "}
              — industry-leading technology across 15 applications in 7 industries.
            </motion.p>

            {/* CTAs */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <a
                href="#early-access"
                className="group relative px-8 py-4 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-bold text-base transition-all duration-200 hover:shadow-[0_0_40px_rgba(245,158,11,0.45)] overflow-hidden"
              >
                <span className="relative z-10">Activate Your Radar</span>
              </a>
              <a
                href="#how-it-works"
                className="px-8 py-4 rounded-xl glass border border-amber-500/20 text-white/70 hover:text-white hover:border-amber-500/40 font-medium text-base transition-all duration-200"
              >
                See How It Works →
              </a>
            </motion.div>

            {/* Stats */}
            <motion.div
              variants={itemVariants}
              className="mt-14 grid grid-cols-3 gap-6 max-w-sm mx-auto lg:mx-0"
            >
              {[
                { value: "200ms", label: "Detection latency" },
                { value: "40+", label: "Signal sources" },
                { value: "99.9%", label: "Uptime SLA" },
              ].map((stat) => (
                <div key={stat.label} className="text-center lg:text-left">
                  <div className="text-2xl font-bold text-amber-400">{stat.value}</div>
                  <div className="text-xs text-white/40 mt-0.5 font-mono">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right: Radar */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
            className="hidden lg:block"
          >
            <div className="relative">
              {/* Data readout overlay */}
              <div className="absolute -top-4 -right-4 z-10 glass rounded-xl px-4 py-3 border border-amber-500/20">
                <div className="text-[10px] font-mono text-amber-500/60 uppercase tracking-widest mb-1">
                  Live Signal
                </div>
                <div className="text-sm font-mono text-amber-400 flex items-center gap-2">
                  <motion.div
                    className="w-2 h-2 rounded-full bg-amber-400"
                    animate={{ opacity: [1, 0.2, 1] }}
                    transition={{ duration: 1, repeat: Infinity }}
                  />
                  3 New Signals
                </div>
              </div>

              <div className="absolute -bottom-4 -left-4 z-10 glass rounded-xl px-4 py-3 border border-amber-500/20">
                <div className="text-[10px] font-mono text-amber-500/60 uppercase tracking-widest mb-1">
                  Detection Score
                </div>
                <div className="text-sm font-mono text-white">
                  <span className="text-amber-400">94.2</span> / 100
                </div>
              </div>

              <RadarAnimation />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/30"
      >
        <span className="text-xs font-mono uppercase tracking-widest">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </motion.div>
      </motion.div>
    </section>
  );
}
