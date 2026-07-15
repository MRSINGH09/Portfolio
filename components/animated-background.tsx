"use client";

import { motion } from "framer-motion";

const particles = Array.from({ length: 34 }, (_, index) => ({
  id: index,
  left: `${(index * 37) % 100}%`,
  top: `${(index * 53) % 100}%`,
  delay: (index % 9) * 0.35,
  size: 2 + (index % 4),
}));

export function AnimatedBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#050814]">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(148,163,184,0.045)_1px,transparent_1px),linear-gradient(to_bottom,rgba(148,163,184,0.045)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_at_top,black_28%,transparent_76%)]" />
      <div className="absolute left-1/2 top-[-18rem] size-[44rem] -translate-x-1/2 rounded-full bg-indigo-500/14 blur-3xl animate-aurora" />
      <div className="absolute right-[-14rem] top-1/4 size-[34rem] rounded-full bg-teal-400/12 blur-3xl animate-aurora" />
      <div className="absolute bottom-[-18rem] left-[-10rem] size-[38rem] rounded-full bg-sky-400/8 blur-3xl animate-aurora" />
      {particles.map((particle) => (
        <motion.span
          key={particle.id}
          className="absolute rounded-full bg-teal-100/40 shadow-[0_0_16px_rgba(94,234,212,0.42)]"
          style={{ left: particle.left, top: particle.top, width: particle.size, height: particle.size }}
          animate={{ y: [-10, -34, -10], opacity: [0.2, 0.9, 0.2], scale: [1, 1.6, 1] }}
          transition={{ duration: 5 + (particle.id % 5), repeat: Infinity, delay: particle.delay, ease: "easeInOut" }}
        />
      ))}
    </div>
  );
}
