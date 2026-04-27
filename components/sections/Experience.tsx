"use client";

import { AnimatedReveal } from "@/components/ui/AnimatedReveal";
import { Badge } from "@/components/ui/Badge";
import { SectionHeading, SectionWrapper } from "@/components/ui/SectionWrapper";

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
    period: "Mar 2025 — Present",
    role: "Fullstack Developer",
    company: "VietMap",
    type: "Full-time · Ho Chi Minh",
    bullets: [
      "Built audio-to-text processing service using Hugging Face models for post-call transcription and analysis (Call Insight)",
      "Automated call workflows in n8n — audio ingestion, transcription, KPI scoring, and Nextcloud sync",
      "Integrated Dify for AI-powered script suggestions and agent performance evaluation",
      "Extended Chatwoot for omnichannel messaging across Zalo, Facebook, Email, and SMS",
      "Built n8n flows to parse incoming SMS bank transfers and auto-generate sales orders and customer records",
    ],
    tech: [
      "NestJS",
      "FastAPI",
      "n8n",
      "Dify",
      "Hugging Face",
      "RabbitMQ",
      "Firebase",
      "Chatwoot",
      "Docker",
      "Jenkins",
    ],
  },
  {
    period: "Feb 2025 — Present",
    role: "Collaborator",
    company: "Nexpando",
    type: "Part-time · Ho Chi Minh",
    bullets: [
      "Continue contributing to Nexbus and Miami projects on a part-time basis alongside VietMap",
      "Support infrastructure maintenance and feature development as needed",
    ],
    tech: ["Loopback 4", "Next.js", "Docker", "Cloudflare"],
  },
  {
    period: "Nov 2021 — Feb 2025",
    role: "Fullstack Developer",
    company: "Nexpando",
    type: "Full-time · Ho Chi Minh",
    bullets: [
      "Built real-time bus location tracking with GPS-based ETA calculations for BusNoiBai (Nexbus)",
      "Developed multi-tenant storefront platform (Miami) — reduced new tenant setup time from 30 min to under 5 min",
      "Engineered monolith backend in a monorepo, serving as API gateway for Nexbus, Miami, and SkinConnect",
      "Customized ERP workflows and Payload CMS for multi-tenant marketplace (Payload project)",
      "Managed infrastructure across multiple domains with Cloudflare, wildcard DNS, and Nginx reverse proxy",
      "Built Firebase functions for video upload processing, significantly reducing processing time",
    ],
    tech: [
      "Loopback 4",
      "Next.js",
      "React Admin",
      "Payload CMS",
      "Strapi",
      "Redis",
      "HocusPocus",
      "Cloudflare",
      "Docker",
      "Firebase",
    ],
  },
  {
    period: "Jul 2023 — Dec 2023",
    role: "Fullstack Developer",
    company: "Freelance",
    type: "Contract · Sweden",
    bullets: [
      "Built a mobile-first dermatology clinic web app with monolithic architecture (SkinConnect)",
      "Integrated MinIO for secure medical image storage — 100% compliance with data protection policies",
      "Implemented Meilisearch for fast fuzzy search across patient records",
      "Configured RabbitMQ and Redis for reliable async communication between services",
      "Used Makeplane to centralize medical records, patient profiles, and clinic workflows",
    ],
    tech: [
      "Svelte",
      "TypeScript",
      "Meilisearch",
      "MinIO",
      "RabbitMQ",
      "Redis",
      "PostgreSQL",
      "Pretix",
      "Makeplane",
    ],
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
                        <h3 className="text-base font-bold text-slate-100">
                          {exp.role}
                        </h3>
                        <span className="text-slate-600 text-sm">
                          @ {exp.company}
                        </span>
                        <Badge variant="outline">{exp.type}</Badge>
                      </div>

                      <ul className="space-y-2 mb-4">
                        {exp.bullets.map((bullet, bi) => (
                          <li
                            key={bi}
                            className="flex gap-3 text-sm text-slate-400"
                          >
                            <span className="text-indigo-500 mt-0.5 shrink-0 text-xs">
                              ▸
                            </span>
                            <span className="leading-relaxed">{bullet}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="flex flex-wrap gap-1.5">
                        {exp.tech.map((t) => (
                          <Badge key={t} variant="default">
                            {t}
                          </Badge>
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
