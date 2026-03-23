"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";

const INITIAL_SIGNALS = [
  {
    id: 1,
    type: "M&A",
    category: "deal",
    score: 94,
    title: "Unusual option volume detected — $CLOV puts 3.2× avg",
    source: "Options Flow Monitor",
    age: "14s ago",
    urgency: "high",
  },
  {
    id: 2,
    type: "PATENT",
    category: "tech",
    score: 87,
    title: "NVIDIA files 3 new LLM inference patents in 72h",
    source: "USPTO Live Feed",
    age: "2m ago",
    urgency: "medium",
  },
  {
    id: 3,
    type: "HIRING",
    category: "intel",
    score: 81,
    title: "Stripe surges 40 ML infra roles — stealth product signal",
    source: "Job Posting Aggregator",
    age: "7m ago",
    urgency: "medium",
  },
  {
    id: 4,
    type: "REG",
    category: "policy",
    score: 76,
    title: "SEC comment period closing — crypto ETF window opens",
    source: "Regulatory Watch",
    age: "22m ago",
    urgency: "medium",
  },
  {
    id: 5,
    type: "SUPPLY",
    category: "macro",
    score: 72,
    title: "Taiwan Strait vessel dwell time +18% — chip shortage precursor",
    source: "AIS Marine Tracker",
    age: "41m ago",
    urgency: "low",
  },
  {
    id: 6,
    type: "EXEC",
    category: "intel",
    score: 68,
    title: "4 OpenAI VP departures in 30 days — leadership rotation signal",
    source: "LinkedIn Intelligence",
    age: "1h ago",
    urgency: "low",
  },
];

const urgencyColors: Record<string, string> = {
  high: "text-red-400 border-red-500/30 bg-red-500/10",
  medium: "text-amber-400 border-amber-500/30 bg-amber-500/10",
  low: "text-blue-400 border-blue-500/30 bg-blue-500/10",
};

const categoryColors: Record<string, string> = {
  deal: "bg-emerald-500/15 text-emerald-400",
  tech: "bg-purple-500/15 text-purple-400",
  intel: "bg-amber-500/15 text-amber-400",
  policy: "bg-blue-500/15 text-blue-400",
  macro: "bg-rose-500/15 text-rose-400",
};

function ScoreRing({ score }: { score: number }) {
  const circumference = 2 * Math.PI * 20;
  const offset = circumference - (score / 100) * circumference;

  return (
    <div className="relative w-12 h-12 flex-shrink-0">
      <svg className="w-full h-full -rotate-90" viewBox="0 0 44 44">
        <circle cx="22" cy="22" r="20" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="2.5" />
        <circle
          cx="22"
          cy="22"
          r="20"
          fill="none"
          stroke="#f59e0b"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-[10px] font-bold font-mono text-amber-400">{score}</span>
      </div>
    </div>
  );
}

export default function SignalFeed() {
  const [signals, setSignals] = useState(INITIAL_SIGNALS);
  const [newSignalFlash, setNewSignalFlash] = useState(false);

  // Simulate incoming signals
  useEffect(() => {
    const interval = setInterval(() => {
      const newSignals = [
        "Goldman upgrades 3 LATAM banks — EM rotation forming",
        "Anthropic files data center lease in 2 new regions",
        "SpaceX Starlink rural coverage crosses 90% threshold",
        "Reddit organic search traffic +340% post-IPO",
        "Treasury yield curve flattening — recession signal reactivated",
      ];
      const types = ["MACRO", "EXEC", "PATENT", "HIRING", "M&A"];
      const categories = ["deal", "tech", "intel", "policy", "macro"];

      const newSignal = {
        id: Date.now(),
        type: types[Math.floor(Math.random() * types.length)],
        category: categories[Math.floor(Math.random() * categories.length)],
        score: Math.floor(Math.random() * 30) + 65,
        title: newSignals[Math.floor(Math.random() * newSignals.length)],
        source: "Signal Forge Engine",
        age: "just now",
        urgency: (["high", "medium", "low"] as const)[Math.floor(Math.random() * 3)],
      };

      setSignals((prev) => [newSignal, ...prev.slice(0, 5)]);
      setNewSignalFlash(true);
      setTimeout(() => setNewSignalFlash(false), 800);
    }, 7000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section id="signal-feed" className="relative py-28 overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-amber-500/4 blur-[100px] rounded-full pointer-events-none" />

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
              Live Preview
            </span>
            <div className="h-px w-8 bg-amber-500/50" />
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-5">
            Real-Time <span className="text-gradient">Signal Feed</span>
          </h2>
          <p className="text-lg text-white/50 max-w-2xl mx-auto leading-relaxed">
            A live preview of what Signal Forge surfaces — updated autonomously
            across your configured signal sources. Every 7 seconds, the feed refreshes.
          </p>
        </motion.div>

        {/* Feed container */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7 }}
          className="glass-strong rounded-3xl overflow-hidden border border-amber-500/20"
        >
          {/* Header bar */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-amber-500/10">
            <div className="flex items-center gap-3">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-500/60" />
                <div className="w-3 h-3 rounded-full bg-amber-500/60" />
                <div className="w-3 h-3 rounded-full bg-emerald-500/60" />
              </div>
              <span className="text-sm font-mono text-white/40">signal-forge / live-feed</span>
            </div>
            <div className="flex items-center gap-2">
              <motion.div
                className="w-2 h-2 rounded-full bg-emerald-400"
                animate={{ opacity: [1, 0.3, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              />
              <span className="text-xs font-mono text-emerald-400">
                {newSignalFlash ? "NEW SIGNAL" : "STREAMING"}
              </span>
            </div>
          </div>

          {/* Signals */}
          <div className="divide-y divide-white/[0.04]">
            {signals.map((signal, i) => (
              <motion.div
                key={signal.id}
                initial={i === 0 ? { opacity: 0, backgroundColor: "rgba(245,158,11,0.08)" } : { opacity: 1 }}
                animate={{ opacity: 1, backgroundColor: "transparent" }}
                transition={{ duration: 0.6 }}
                className="flex items-center gap-4 px-6 py-4 hover:bg-white/[0.02] transition-colors"
              >
                <ScoreRing score={signal.score} />

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1 flex-wrap">
                    <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded ${categoryColors[signal.category] || "bg-white/10 text-white/60"}`}>
                      {signal.type}
                    </span>
                    <span className={`text-[10px] font-mono px-2 py-0.5 rounded border ${urgencyColors[signal.urgency]}`}>
                      {signal.urgency.toUpperCase()}
                    </span>
                  </div>
                  <p className="text-sm text-white/80 font-medium truncate">{signal.title}</p>
                  <p className="text-xs text-white/35 mt-0.5 font-mono">{signal.source}</p>
                </div>

                <div className="text-xs font-mono text-white/30 flex-shrink-0 text-right">
                  {signal.age}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Footer */}
          <div className="px-6 py-3 border-t border-amber-500/10 flex items-center justify-between">
            <span className="text-xs font-mono text-white/30">
              Showing 6 of 2,847 active signals
            </span>
            <a
              href="#early-access"
              className="text-xs font-mono text-amber-500/70 hover:text-amber-400 transition-colors"
            >
              Activate full access →
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
