"use client";

import { motion } from "framer-motion";

const sentinelApps = [
  { name: "Signal Forge", desc: "Opportunity radar", href: "#", current: true },
  { name: "Cipher Watch", desc: "Threat intelligence", href: "#" },
  { name: "Vector Map", desc: "Network topology", href: "#" },
  { name: "Pulse Index", desc: "Market sentiment", href: "#" },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-amber-500/10 overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-20 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* Suite strip */}
        <div className="py-8 border-b border-white/[0.04]">
          <div className="flex items-center gap-3 mb-4">
            <span className="text-xs font-mono text-white/30 uppercase tracking-widest">
              🛡️ Sentinel Suite — Intelligence & Data Systems
            </span>
          </div>
          <div className="flex flex-wrap gap-3">
            {sentinelApps.map((app) => (
              <a
                key={app.name}
                href={app.href}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all duration-200 ${
                  app.current
                    ? "bg-amber-500/15 border border-amber-500/30 text-amber-400"
                    : "glass text-white/40 hover:text-white/60 opacity-50"
                }`}
              >
                <span className="font-medium">{app.name}</span>
                <span className="text-xs opacity-60">— {app.desc}</span>
                {app.current && (
                  <span className="text-[9px] font-mono bg-amber-500/20 px-1.5 py-0.5 rounded text-amber-400">
                    HERE
                  </span>
                )}
              </a>
            ))}
          </div>
        </div>

        {/* Main footer */}
        <div className="py-10 grid md:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="relative w-7 h-7">
                <div className="absolute inset-0 rounded-full border-2 border-amber-500 opacity-60" />
                <div className="absolute inset-[3px] rounded-full border border-amber-500 opacity-40" />
                <div className="absolute inset-[5px] rounded-full bg-amber-500 opacity-90" />
              </div>
              <span className="font-semibold text-white">
                Signal<span className="text-gradient">Forge</span>
              </span>
            </div>
            <p className="text-sm text-white/40 leading-relaxed max-w-xs">
              Opportunity radar for organizations that act on intelligence, not news.
              Part of the Sentinel suite by Island Development Crew.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <div className="text-xs font-mono text-white/30 uppercase tracking-widest mb-4">
              Navigation
            </div>
            <ul className="space-y-2.5">
              {[
                { label: "Signal Detection", href: "#features" },
                { label: "Technical Architecture", href: "#how-it-works" },
                { label: "Use Cases", href: "#use-cases" },
                { label: "Signal Feed Preview", href: "#signal-feed" },
                { label: "Request Early Access", href: "#early-access" },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-white/45 hover:text-amber-400 transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* IDC */}
          <div>
            <div className="text-xs font-mono text-white/30 uppercase tracking-widest mb-4">
              Island Development Crew
            </div>
            <p className="text-sm text-white/40 leading-relaxed mb-4">
              A holding company building AI-accelerating technology across 15 applications
              in 7 industries. Industry-leading. Earth-moving. Cutting-edge.
            </p>
            <a
              href="https://idc.io"
              className="inline-flex items-center gap-2 text-sm text-amber-500/70 hover:text-amber-400 transition-colors"
            >
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              Back to IDC
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="py-5 border-t border-white/[0.04] flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs font-mono text-white/25">
            © {new Date().getFullYear()} Island Development Crew LLC. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            {["Privacy", "Terms", "Security"].map((link) => (
              <a key={link} href="#" className="text-xs font-mono text-white/25 hover:text-white/50 transition-colors">
                {link}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
