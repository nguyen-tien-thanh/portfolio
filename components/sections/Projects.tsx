"use client";

import { AnimatedReveal } from "@/components/ui/AnimatedReveal";
import { Badge } from "@/components/ui/Badge";
import { SectionWrapper, SectionHeading } from "@/components/ui/SectionWrapper";
import { Card3D } from "@/components/ui/Card3D";

interface Challenge {
  label: string;
  description: string;
}

interface Project {
  index: string;
  title: string;
  subtitle: string;
  description: string;
  tech: string[];
  challenges: Challenge[];
  accent: string;
  accentBg: string;
}

const projects: Project[] = [
  {
    index: "01",
    title: "Fleet Management System",
    subtitle: "Nx · Microservices · Kubernetes",
    description:
      "Enterprise fleet tracking platform — vehicle telemetry, route assignment, maintenance scheduling. Decomposed into NestJS microservices behind an API gateway.",
    tech: ["NestJS", "Nx", "RabbitMQ", "PostgreSQL", "Kubernetes", "Pino", "Loki", "GitLab CI"],
    challenges: [
      {
        label: "Event ordering under load",
        description: "Out-of-order RabbitMQ telemetry caused bad location snapshots. Fixed with sequence IDs + a reorder buffer before state writes.",
      },
      {
        label: "K8s probe tuning",
        description: "Aggressive probes crashed services mid-migration. Added /health/ready checking migration state and tuned initialDelaySeconds.",
      },
    ],
    accent: "text-indigo-400",
    accentBg: "bg-indigo-500/5 border-indigo-500/20",
  },
  {
    index: "02",
    title: "Admin Dashboard System",
    subtitle: "Refine · Ant Design · Custom dataProvider",
    description:
      "Internal admin layer with complex filtering, sorting, and nested relation editing. Custom Refine dataProvider wired to an internal REST API.",
    tech: ["React", "Refine", "Ant Design", "TypeScript", "NestJS", "Prisma", "PostgreSQL"],
    challenges: [
      {
        label: "Custom dataProvider",
        description: "Default Refine assumptions didn't match our API. Wrote a full custom provider with batched mutations and rollback on failure.",
      },
      {
        label: "Permission-aware UI",
        description: "Role-based access layer on top of Refine's accessControl — conditionally renders actions without leaking routes.",
      },
    ],
    accent: "text-cyan-400",
    accentBg: "bg-cyan-500/5 border-cyan-500/20",
  },
  {
    index: "03",
    title: "Novel Publishing Platform",
    subtitle: "Next.js · Payload CMS · Auth · Media",
    description:
      "Web novel platform — authors publish chapters, readers follow series. Next.js App Router + Payload CMS for content, auth, and media management.",
    tech: ["Next.js", "Payload CMS", "TypeScript", "PostgreSQL", "MinIO", "Google OAuth", "Resend"],
    challenges: [
      {
        label: "Media pipeline",
        description: "Server-side resize via sharp, MinIO as S3-compatible store, presigned URLs for direct client uploads.",
      },
      {
        label: "Unified auth",
        description: "Google OAuth + email/password merged into one session model. Payload auth hooks handle the account-merge edge case.",
      },
    ],
    accent: "text-violet-400",
    accentBg: "bg-violet-500/5 border-violet-500/20",
  },
];

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <AnimatedReveal delay={index * 0.1}>
      <Card3D depth={10} shine className="h-full rounded-2xl">
        <div className="group relative h-full p-6 rounded-2xl border border-slate-800 bg-slate-900/40 hover:border-slate-700 transition-colors duration-300">
          <div className="flex items-start justify-between mb-4">
            <span className={`font-mono text-5xl font-bold opacity-[0.08] ${project.accent} select-none leading-none`}>
              {project.index}
            </span>
            <span className="text-xs font-mono text-slate-700">{project.subtitle}</span>
          </div>

          <h3 className="text-lg font-bold text-slate-100 mb-2 group-hover:text-white transition-colors">
            {project.title}
          </h3>

          <p className="text-sm text-slate-400 leading-relaxed mb-5">{project.description}</p>

          <div className="flex flex-wrap gap-1.5 mb-5">
            {project.tech.map((t) => (
              <Badge key={t} variant="outline">{t}</Badge>
            ))}
          </div>

          <div className={`rounded-xl border p-4 space-y-3 ${project.accentBg}`}>
            <p className="text-xs font-mono text-slate-600 uppercase tracking-wider">Challenges</p>
            {project.challenges.map((c) => (
              <div key={c.label} className="flex gap-2.5">
                <div className={`mt-1.5 w-1 h-1 rounded-full shrink-0 ${project.accent.replace("text-", "bg-")}`} />
                <div>
                  <p className="text-xs font-semibold text-slate-300">{c.label}</p>
                  <p className="text-xs text-slate-500 leading-relaxed mt-0.5">{c.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Card3D>
    </AnimatedReveal>
  );
}

export function Projects() {
  return (
    <section id="projects" className="relative py-24">
      <SectionWrapper>
        <AnimatedReveal>
          <SectionHeading
            label="// projects"
            title="Systems I've shipped"
            description="Real engineering problems, not side-project demos."
          />
        </AnimatedReveal>

        <div className="grid lg:grid-cols-3 gap-5">
          {projects.map((project, i) => (
            <ProjectCard key={project.index} project={project} index={i} />
          ))}
        </div>
      </SectionWrapper>
    </section>
  );
}
