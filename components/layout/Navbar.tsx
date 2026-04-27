"use client";

import {
  motion,
  useScroll,
  useMotionValue,
  useMotionValueEvent,
  AnimatePresence,
} from "framer-motion";
import { useState, useEffect } from "react";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Stack", href: "#stack" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const { scrollY } = useScroll();
  // Use a motion value for bg opacity to avoid state-driven re-renders (eliminates flash)
  const bgOpacity = useMotionValue(0);
  const [mobileOpen, setMobileOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const target = latest > 40 ? 1 : 0;
    bgOpacity.set(target);
  });

  // Close menu on resize to desktop
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) setMobileOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="fixed top-0 left-0 right-0 z-50"
      >
        {/* Scrolled background — driven by motion value, no React re-render */}
        <motion.div
          className="absolute inset-0 bg-[#080c14]/90 backdrop-blur-md border-b border-slate-800/60"
          style={{ opacity: bgOpacity }}
        />

        <div className="relative max-w-6xl mx-auto px-6 md:px-12 lg:px-24 h-16 flex items-center justify-between">
          <a
            href="#hero"
            className="font-mono text-sm text-indigo-400 hover:text-indigo-300 transition-colors tracking-wider"
          >
            <span className="text-slate-500">~/</span>ntt
          </a>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-slate-400 hover:text-slate-100 transition-colors duration-200 font-medium"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <a
              href="mailto:nguyentienthanh.contact@gmail.com"
              className="hidden md:inline-flex items-center gap-2 px-4 py-1.5 rounded-lg border border-indigo-500/40 text-indigo-300 text-sm font-medium hover:bg-indigo-500/10 hover:border-indigo-400/60 transition-all duration-200"
            >
              Hire me
            </a>

            {/* Mobile hamburger */}
            <button
              onClick={() => setMobileOpen((v) => !v)}
              className="md:hidden flex flex-col justify-center items-center w-9 h-9 gap-1.5 rounded-md hover:bg-slate-800/60 transition-colors"
              aria-label="Toggle menu"
            >
              <motion.span
                className="block w-5 h-px bg-slate-300 origin-center"
                animate={
                  mobileOpen ? { rotate: 45, y: 3 } : { rotate: 0, y: 0 }
                }
                transition={{ duration: 0.2 }}
              />
              <motion.span
                className="block w-5 h-px bg-slate-300 origin-center"
                animate={
                  mobileOpen
                    ? { opacity: 0, scaleX: 0 }
                    : { opacity: 1, scaleX: 1 }
                }
                transition={{ duration: 0.2 }}
              />
              <motion.span
                className="block w-5 h-px bg-slate-300 origin-center"
                animate={
                  mobileOpen ? { rotate: -45, y: -5 } : { rotate: 0, y: 0 }
                }
                transition={{ duration: 0.2 }}
              />
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile dropdown */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="fixed top-16 left-0 right-0 z-40 md:hidden bg-[#080c14]/95 backdrop-blur-md border-b border-slate-800/60"
          >
            <nav className="max-w-6xl mx-auto px-6 py-4 flex flex-col gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="text-sm text-slate-300 hover:text-slate-100 hover:bg-slate-800/50 transition-colors px-3 py-2.5 rounded-lg font-medium"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="mailto:nguyentienthanh.contact@gmail.com"
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex items-center justify-center px-4 py-2.5 rounded-lg border border-indigo-500/40 text-indigo-300 text-sm font-medium hover:bg-indigo-500/10 transition-all duration-200"
              >
                Hire me
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
