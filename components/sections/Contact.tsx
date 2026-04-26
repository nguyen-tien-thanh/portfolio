"use client";

import { motion } from "framer-motion";
import { AnimatedReveal } from "@/components/ui/AnimatedReveal";
import { SectionWrapper, SectionHeading } from "@/components/ui/SectionWrapper";

const contactLinks = [
  {
    label: "Email",
    value: "nguyentienthanh.contact@gmail.com",
    href: "mailto:nguyentienthanh.contact@gmail.com",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
      </svg>
    ),
  },
  {
    label: "GitHub",
    value: "github.com/nguyen-tien-thanh",
    href: "https://github.com/nguyen-tien-thanh",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
      </svg>
    ),
  },
];

export function Contact() {
  return (
    <section id="contact" className="relative py-24">
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-150 h-75 pointer-events-none opacity-[0.06]"
        style={{ background: "radial-gradient(ellipse, #6366f1 0%, transparent 70%)" }}
      />

      <SectionWrapper>
        <div className="max-w-xl mx-auto text-center">
          <AnimatedReveal>
            <SectionHeading label="// contact" title="Let's build something together" />
          </AnimatedReveal>

          <AnimatedReveal delay={0.1}>
            <p className="text-slate-400 text-sm leading-relaxed mb-10 -mt-8">
              Open to interesting engineering problems — full-time, contract, or just a conversation.
            </p>
          </AnimatedReveal>

          <AnimatedReveal delay={0.15} className="flex flex-row flex-wrap gap-3 justify-center mb-14">
            {contactLinks.map((link) => (
              <motion.a
                key={link.label}
                href={link.href}
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.97 }}
                transition={{ duration: 0.18 }}
                className="flex items-center gap-3 px-5 py-3.5 rounded-xl border border-slate-800 bg-slate-900/40 hover:border-indigo-500/30 hover:bg-slate-900/70 transition-colors group"
                target={link.href.startsWith("http") ? "_blank" : undefined}
                rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
              >
                <span className="text-slate-500 group-hover:text-indigo-400 transition-colors shrink-0">
                  {link.icon}
                </span>
                <div className="text-left">
                  <p className="text-xs text-slate-600 font-mono">{link.label}</p>
                  <p className="text-sm text-slate-300 group-hover:text-slate-100 transition-colors font-medium">
                    {link.value}
                  </p>
                </div>
              </motion.a>
            ))}
          </AnimatedReveal>

          <AnimatedReveal delay={0.3}>
            <div className="border-t border-slate-800/60 pt-8">
              <p className="font-mono text-xs text-slate-700">
                Nguyen Tien Thanh · Built with Next.js, Tailwind, Framer Motion
              </p>
            </div>
          </AnimatedReveal>
        </div>
      </SectionWrapper>
    </section>
  );
}
