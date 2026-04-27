"use client";

import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  type Variants,
} from "framer-motion";
import { useRef } from "react";
import { ThreeBackground } from "@/components/ui/ThreeBackground";

const container: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.15 },
  },
};

const item: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.25, 0.46, 0.45, 0.94] as const },
  },
};

const stats = [
  { value: "4+", label: "Years exp." },
  { value: "3+", label: "Systems shipped" },
  { value: "K8s", label: "Production" },
];

export function Hero() {
  const cardRef = useRef<HTMLDivElement>(null);

  // 3-D tilt on the content block
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const springConfig = { stiffness: 120, damping: 20 };
  const rotateX = useSpring(useTransform(rawY, [-1, 1], [6, -6]), springConfig);
  const rotateY = useSpring(useTransform(rawX, [-1, 1], [-6, 6]), springConfig);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    rawX.set(((e.clientX - rect.left) / rect.width - 0.5) * 2);
    rawY.set(((e.clientY - rect.top) / rect.height - 0.5) * 2);
  };

  const handleMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-center px-6 md:px-12 lg:px-24 max-w-6xl mx-auto w-full overflow-hidden"
    >
      {/* Three.js canvas fills the viewport */}
      <ThreeBackground />

      {/* Left accent line */}
      <div className="absolute left-0 top-1/4 bottom-1/4 w-px bg-linear-to-b from-transparent via-indigo-500/25 to-transparent hidden lg:block" />

      {/* 3-D tilt wrapper */}
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
          perspective: 800,
        }}
        variants={container}
        initial="hidden"
        animate="show"
        className="max-w-3xl cursor-default"
      >
        <motion.div variants={item} className="mb-5 flex items-center gap-3">
          <motion.div
            className="w-2 h-2 rounded-full bg-emerald-400"
            animate={{
              boxShadow: [
                "0 0 4px rgba(52,211,153,0.4)",
                "0 0 14px rgba(52,211,153,0.9)",
                "0 0 4px rgba(52,211,153,0.4)",
              ],
            }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          />
          <span className="font-mono text-xs text-slate-500 tracking-widest uppercase">
            Available for opportunities
          </span>
        </motion.div>

        {/* Name with depth layers */}
        <motion.div variants={item} style={{ transformStyle: "preserve-3d" }}>
          <h1
            className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-slate-100 leading-[1.05]"
            style={{ transform: "translateZ(20px)" }}
          >
            Nguyen Tien Thanh
          </h1>
        </motion.div>

        <motion.div
          variants={item}
          className="mt-3"
          style={{ transform: "translateZ(12px)" }}
        >
          <span className="text-xl md:text-2xl font-mono text-indigo-400">
            Backend-heavy Fullstack Developer
          </span>
        </motion.div>

        <motion.p
          variants={item}
          className="mt-5 text-base md:text-lg text-slate-400 leading-relaxed max-w-xl"
          style={{ transform: "translateZ(8px)" }}
        >
          I build distributed systems that survive production. Microservices,
          message queues, Kubernetes — engineering that{" "}
          <span className="text-slate-200">actually scales</span>.
        </motion.p>

        <motion.div
          variants={item}
          className="mt-8 flex flex-wrap gap-3"
          style={{ transform: "translateZ(16px)" }}
        >
          <motion.a
            href="#projects"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-medium text-sm transition-colors shadow-[0_0_24px_rgba(99,102,241,0.4)] hover:shadow-[0_0_40px_rgba(99,102,241,0.6)]"
          >
            View Projects
            <svg
              className="w-4 h-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </motion.a>
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-slate-700 hover:border-indigo-500/60 text-slate-300 hover:text-slate-100 font-medium text-sm transition-all hover:bg-indigo-500/5"
          >
            Get in touch
          </motion.a>
        </motion.div>

        <motion.div
          variants={item}
          className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-3"
          style={{ transform: "translateZ(6px)" }}
        >
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              className="flex items-baseline gap-2"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 + i * 0.1, duration: 0.4 }}
            >
              <span className="text-2xl font-bold text-slate-100 font-mono">
                {stat.value}
              </span>
              <span className="text-xs text-slate-600">{stat.label}</span>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 0.6 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs text-slate-700 font-mono tracking-widest uppercase">
          scroll
        </span>
        <motion.div
          animate={{ y: [0, 7, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          className="w-px h-8 bg-linear-to-b from-slate-600 to-transparent"
        />
      </motion.div>
    </section>
  );
}
