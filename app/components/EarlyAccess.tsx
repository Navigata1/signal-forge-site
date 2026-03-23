"use client";

import { motion } from "framer-motion";
import { useState } from "react";

export default function EarlyAccess() {
  const [email, setEmail] = useState("");
  const [org, setOrg] = useState("");
  const [useCase, setUseCase] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !org) return;
    setLoading(true);
    // Simulate submission
    await new Promise((r) => setTimeout(r, 1200));
    setSubmitted(true);
    setLoading(false);
  };

  return (
    <section id="early-access" className="relative py-28 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 grid-bg opacity-50" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] bg-amber-500/6 blur-[120px] rounded-full" />
      </div>

      <div className="relative max-w-3xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.8 }}
          className="glass-strong rounded-3xl p-8 lg:p-12 border border-amber-500/25 amber-glow"
        >
          {!submitted ? (
            <>
              {/* Header */}
              <div className="text-center mb-10">
                <div className="inline-flex items-center gap-2 mb-5">
                  <div className="h-px w-8 bg-amber-500/50" />
                  <span className="text-xs font-mono text-amber-500/70 uppercase tracking-widest">
                    Early Access
                  </span>
                  <div className="h-px w-8 bg-amber-500/50" />
                </div>
                <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
                  Activate Your <span className="text-gradient">Radar</span>
                </h2>
                <p className="text-white/55 leading-relaxed max-w-xl mx-auto">
                  Signal Forge is in selective early access. We&apos;re onboarding
                  organizations where signal intelligence creates measurable
                  competitive advantage.
                </p>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono text-white/40 uppercase tracking-widest mb-2">
                      Work Email *
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="w-full px-4 py-3 rounded-xl bg-white/[0.05] border border-white/[0.08] text-white placeholder-white/25 text-sm focus:outline-none focus:border-amber-500/50 focus:bg-white/[0.07] transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-mono text-white/40 uppercase tracking-widest mb-2">
                      Organization *
                    </label>
                    <input
                      type="text"
                      required
                      value={org}
                      onChange={(e) => setOrg(e.target.value)}
                      placeholder="Firm or company name"
                      className="w-full px-4 py-3 rounded-xl bg-white/[0.05] border border-white/[0.08] text-white placeholder-white/25 text-sm focus:outline-none focus:border-amber-500/50 focus:bg-white/[0.07] transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono text-white/40 uppercase tracking-widest mb-2">
                    Primary Use Case
                  </label>
                  <select
                    value={useCase}
                    onChange={(e) => setUseCase(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-white/[0.05] border border-white/[0.08] text-white text-sm focus:outline-none focus:border-amber-500/50 transition-all appearance-none"
                    style={{ colorScheme: "dark" }}
                  >
                    <option value="" className="bg-[#1a1a2e]">Select your primary use case</option>
                    <option value="pe" className="bg-[#1a1a2e]">Private Equity / M&A Sourcing</option>
                    <option value="vc" className="bg-[#1a1a2e]">Venture / Growth Investing</option>
                    <option value="corp" className="bg-[#1a1a2e]">Corporate Strategy / Competitive Intel</option>
                    <option value="trading" className="bg-[#1a1a2e]">Quantitative Trading / Alt Data</option>
                    <option value="gov" className="bg-[#1a1a2e]">Policy / Government Intelligence</option>
                    <option value="other" className="bg-[#1a1a2e]">Other</option>
                  </select>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-4 rounded-xl bg-amber-500 hover:bg-amber-400 disabled:opacity-60 text-black font-bold text-base transition-all duration-200 hover:shadow-[0_0_40px_rgba(245,158,11,0.4)] flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <>
                      <motion.div
                        className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full"
                        animate={{ rotate: 360 }}
                        transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
                      />
                      Activating...
                    </>
                  ) : (
                    "Request Early Access →"
                  )}
                </button>
              </form>

              {/* Fine print */}
              <p className="text-center text-xs text-white/25 mt-5 font-mono">
                No pricing tiers. No sales calls. We&apos;ll reach out if Signal Forge is
                a fit for your intelligence workflow.
              </p>
            </>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="text-center py-8"
            >
              <div className="w-20 h-20 rounded-full bg-amber-500/15 border border-amber-500/30 flex items-center justify-center mx-auto mb-6">
                <svg className="w-10 h-10 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">Radar Activated</h3>
              <p className="text-white/55 max-w-sm mx-auto leading-relaxed">
                You&apos;re on the list. Our team reviews every request and reaches out
                to organizations where Signal Forge creates meaningful intelligence edge.
              </p>
              <div className="mt-6 text-xs font-mono text-amber-500/50">
                Expected response: 3–5 business days
              </div>
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
