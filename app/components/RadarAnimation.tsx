"use client";

import { motion } from "framer-motion";

interface BlipProps {
  angle: number;
  distance: number;
  delay: number;
  size?: number;
}

function Blip({ angle, distance, delay, size = 4 }: BlipProps) {
  const rad = (angle * Math.PI) / 180;
  const x = 50 + distance * Math.cos(rad);
  const y = 50 + distance * Math.sin(rad);

  return (
    <motion.div
      className="absolute rounded-full bg-amber-400"
      style={{
        width: size,
        height: size,
        left: `${x}%`,
        top: `${y}%`,
        transform: "translate(-50%, -50%)",
        boxShadow: `0 0 ${size * 2}px rgba(245, 158, 11, 0.8)`,
      }}
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: [0, 1, 0.8, 0], scale: [0, 1.5, 1, 0] }}
      transition={{
        duration: 4,
        delay,
        repeat: Infinity,
        repeatDelay: 8,
        ease: "easeOut",
      }}
    />
  );
}

export default function RadarAnimation() {
  return (
    <div className="relative w-full aspect-square max-w-[520px] mx-auto">
      {/* Outer glow */}
      <div className="absolute inset-0 rounded-full bg-amber-500/5 blur-3xl" />

      {/* Rings */}
      {[1, 0.75, 0.5, 0.25].map((scale, i) => (
        <motion.div
          key={i}
          className="absolute inset-0 rounded-full border border-amber-500/20"
          style={{ transform: `scale(${scale})`, margin: "auto" }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: i * 0.15 }}
        />
      ))}

      {/* Cross hairs */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-full h-px bg-amber-500/15" />
      </div>
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="h-full w-px bg-amber-500/15" />
      </div>
      <div
        className="absolute inset-0 flex items-center justify-center"
        style={{ transform: "rotate(45deg)" }}
      >
        <div className="w-full h-px bg-amber-500/08" />
      </div>
      <div
        className="absolute inset-0 flex items-center justify-center"
        style={{ transform: "rotate(-45deg)" }}
      >
        <div className="w-full h-px bg-amber-500/08" />
      </div>

      {/* Sweep arm */}
      <motion.div
        className="absolute inset-0 origin-center"
        animate={{ rotate: 360 }}
        transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
      >
        <div
          className="absolute left-1/2 top-1/2 origin-left"
          style={{
            width: "50%",
            height: "2px",
            background:
              "linear-gradient(90deg, rgba(245, 158, 11, 0.9) 0%, rgba(245, 158, 11, 0) 100%)",
            marginTop: "-1px",
          }}
        />
        {/* Sweep cone */}
        <div
          className="absolute left-1/2 top-1/2 origin-top-left"
          style={{
            width: "50%",
            height: "50%",
            background:
              "conic-gradient(from 0deg, rgba(245,158,11,0.12), transparent 60deg)",
            transformOrigin: "0% 0%",
          }}
        />
      </motion.div>

      {/* Pulse rings */}
      {[0, 0.8, 1.6].map((delay, i) => (
        <motion.div
          key={i}
          className="absolute inset-[15%] rounded-full border border-amber-500/30"
          initial={{ scale: 0.3, opacity: 0.8 }}
          animate={{ scale: 1.4, opacity: 0 }}
          transition={{
            duration: 2.4,
            delay,
            repeat: Infinity,
            ease: "easeOut",
          }}
        />
      ))}

      {/* Blips */}
      <Blip angle={-30} distance={18} delay={1.2} size={5} />
      <Blip angle={60} distance={32} delay={2.4} size={4} />
      <Blip angle={145} distance={22} delay={3.1} size={6} />
      <Blip angle={200} distance={35} delay={0.8} size={3} />
      <Blip angle={280} distance={28} delay={1.9} size={5} />
      <Blip angle={330} distance={15} delay={3.6} size={4} />

      {/* Center dot */}
      <div className="absolute inset-0 flex items-center justify-center">
        <motion.div
          className="w-3 h-3 rounded-full bg-amber-500"
          animate={{ scale: [1, 1.4, 1] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          style={{ boxShadow: "0 0 16px rgba(245, 158, 11, 0.8)" }}
        />
      </div>

      {/* Corner labels */}
      <div className="absolute top-2 left-2 text-xs font-mono text-amber-500/40">N</div>
      <div className="absolute top-2 right-2 text-xs font-mono text-amber-500/40">E</div>
      <div className="absolute bottom-2 left-2 text-xs font-mono text-amber-500/40">W</div>
      <div className="absolute bottom-2 right-2 text-xs font-mono text-amber-500/40">S</div>
    </div>
  );
}
