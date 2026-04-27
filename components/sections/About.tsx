"use client";

import { AnimatedReveal } from "@/components/ui/AnimatedReveal";
import { SectionWrapper, SectionHeading } from "@/components/ui/SectionWrapper";
import { Card3D } from "@/components/ui/Card3D";

const highlights = [
  {
    icon: "⬡",
    title: "System Architecture",
    body: "Nx monorepo, clear service boundaries, independently deployable units.",
  },
  {
    icon: "⇌",
    title: "Microservices & Messaging",
    body: "RabbitMQ event pipelines, dead-letter queues, schema contracts.",
  },
  {
    icon: "◎",
    title: "Production Debugging",
    body: "Pino + Loki structured logging. Query plans, traces, queue depth.",
  },
  {
    icon: "⚙",
    title: "DevOps Ownership",
    body: "Docker → Kubernetes → GitLab CI → Cloudflare Tunnel. End to end.",
  },
];

export function About() {
  return (
    <section id="about" className="relative py-24">
      <div
        className="absolute right-0 top-1/2 -translate-y-1/2 w-125 h-125 opacity-[0.035] rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, #6366f1 0%, transparent 70%)",
        }}
      />

      <SectionWrapper>
        <AnimatedReveal>
          <SectionHeading
            label="// about"
            title="Backend-first, full-stack fluent"
          />
        </AnimatedReveal>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          <AnimatedReveal delay={0.1}>
            <div className="space-y-4 text-slate-400 leading-relaxed text-sm md:text-base">
              <p>
                Fullstack engineer with a{" "}
                <span className="text-slate-200 font-medium">
                  backend-first mindset
                </span>{" "}
                and 4+ years building systems for real users. I live in the
                intersection of NestJS APIs, Prisma, and the infrastructure that
                keeps them running.
              </p>
              <p>
                I work daily inside an{" "}
                <span className="text-slate-200 font-medium">Nx monorepo</span>{" "}
                — services, shared libraries, and frontends as discrete,
                independently deployable units. When something breaks in
                production, I go deeper: query plan, trace, queue depth.
              </p>
              <p className="text-slate-500 italic text-sm">
                "Clarity in architecture. Clarity in code. No 2am mysteries."
              </p>
            </div>
          </AnimatedReveal>

          <div className="grid sm:grid-cols-2 gap-3 auto-rows-fr">
            {highlights.map((h, i) => (
              <AnimatedReveal
                key={h.title}
                delay={0.1 + i * 0.07}
                direction="left"
                className="h-full"
              >
                <Card3D depth={12} shine className="h-full rounded-xl">
                  <div className="h-full p-4 rounded-xl border border-slate-800 bg-slate-900/40 cursor-default">
                    <span className="text-indigo-400 text-lg mb-2 block">
                      {h.icon}
                    </span>
                    <h3 className="text-sm font-semibold text-slate-200 mb-1">
                      {h.title}
                    </h3>
                    <p className="text-xs text-slate-500 leading-relaxed">
                      {h.body}
                    </p>
                  </div>
                </Card3D>
              </AnimatedReveal>
            ))}
          </div>
        </div>
      </SectionWrapper>
    </section>
  );
}
