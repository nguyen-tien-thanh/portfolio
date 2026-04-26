"use client";

import { AnimatedReveal } from "@/components/ui/AnimatedReveal";
import { Badge } from "@/components/ui/Badge";
import { SectionWrapper, SectionHeading } from "@/components/ui/SectionWrapper";

interface ExperienceItem {
  period: string;
  role: string;
  company: string;
  type: string;
  bullets: string[];
  tech: string[];
}

const experiences: ExperienceItem[] = [
  {
    period: "2024 — Present",
    role: "Fullstack Engineer",
    company: "Current Position",
    type: "Full-time",
    bullets: [
      "Designed Nx monorepo with 4 NestJS microservices, 2 frontend apps, 6 shared libraries",
      "RabbitMQ pipeline for vehicle telemetry — dead-letter queues, fault-tolerant replay",
      "Migrated Docker Compose → Kubernetes with Helm charts, HPA, GitLab CI rollouts",
      "Pino + Loki log aggregation — incident MTTR from hours to under 15 min",
      "Cut p95 query time from 4s → 120ms via composite indices and Prisma rewrite",
    ],
    tech: ["NestJS", "Nx", "RabbitMQ", "PostgreSQL", "Kubernetes", "GitLab CI", "Pino", "Loki"],
  },
  {
    period: "2022 — 2024",
    role: "Backend Developer",
    company: "Previous Role",
    type: "Full-time",
    bullets: [
      "Built REST APIs with NestJS for both admin dashboard and mobile app",
      "Designed multi-tenant PostgreSQL schema with row-level security",
      "Delivered Refine + Ant Design admin dashboard with custom dataProvider",
      "Set up GitLab CI/CD + Docker environments; eliminated environment drift bugs",
      "Integrated Google OAuth, MinIO media uploads, and Resend email in Payload CMS platform",
    ],
    tech: ["NestJS", "PostgreSQL", "Prisma", "Refine", "Ant Design", "Next.js", "Docker", "Payload CMS"],
  },
];

export function Experience() {
  return (
    <section id="experience" className="relative py-24 bg-slate-900/20">
      <SectionWrapper>
        <AnimatedReveal>
          <SectionHeading
            label="// experience"
            title="Where I've done the work"
          />
        </AnimatedReveal>

        <div className="relative">
          <div className="absolute left-0 top-0 bottom-0 w-px bg-linear-to-b from-indigo-500/50 via-indigo-500/20 to-transparent hidden md:block" />

          <div className="space-y-10">
            {experiences.map((exp, i) => (
              <AnimatedReveal key={exp.period} delay={i * 0.1}>
                <div className="md:pl-10 relative">
                  <div className="absolute -left-1.25 top-1.5 w-2.5 h-2.5 rounded-full bg-indigo-500 border-2 border-[#080c14] hidden md:block" />

                  <div className="flex flex-col sm:flex-row sm:items-start sm:gap-8 mb-3">
                    <span className="font-mono text-xs text-indigo-400 tracking-wider shrink-0 mb-2 sm:mb-0 sm:pt-0.5">
                      {exp.period}
                    </span>
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 mb-4">
                        <h3 className="text-base font-bold text-slate-100">{exp.role}</h3>
                        <span className="text-slate-600 text-sm">@ {exp.company}</span>
                        <Badge variant="outline">{exp.type}</Badge>
                      </div>

                      <ul className="space-y-2 mb-4">
                        {exp.bullets.map((bullet, bi) => (
                          <li key={bi} className="flex gap-3 text-sm text-slate-400">
                            <span className="text-indigo-500 mt-0.5 shrink-0 text-xs">▸</span>
                            <span className="leading-relaxed">{bullet}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="flex flex-wrap gap-1.5">
                        {exp.tech.map((t) => (
                          <Badge key={t} variant="default">{t}</Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </AnimatedReveal>
            ))}
          </div>
        </div>
      </SectionWrapper>
    </section>
  );
}
