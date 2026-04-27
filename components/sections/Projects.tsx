"use client";

import { AnimatedReveal } from "@/components/ui/AnimatedReveal";
import { Badge } from "@/components/ui/Badge";
import { Card3D } from "@/components/ui/Card3D";
import { SectionHeading, SectionWrapper } from "@/components/ui/SectionWrapper";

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
    title: "Call Insight",
    subtitle: "Mar 2025 – Present",
    description:
      "Post-call analysis platform that transcribes customer support calls, scores agent KPIs, and delivers AI-driven script suggestions and monthly reports.",
    tech: [
      "NestJS",
      "FastAPI",
      "RabbitMQ",
      "Firebase",
      "Hugging Face",
      "n8n",
      "Dify",
      "React Admin",
      "TypeScript",
      "Docker",
      "Jenkins",
      "SFTP",
      "Nextcloud",
    ],
    challenges: [
      {
        label: "Reliable async pipeline",
        description:
          "Used RabbitMQ to decouple transcription, analysis, and scoring stages — each step retries independently without blocking the call ingestion flow.",
      },
      {
        label: "AI scoring consistency",
        description:
          "Dify prompt chains with structured output schemas kept KPI scoring deterministic across different call lengths and agent styles.",
      },
    ],
    accent: "text-indigo-400",
    accentBg: "bg-indigo-500/5 border-indigo-500/20",
  },
  {
    index: "02",
    title: "Payload — Multi-tenant Marketplace",
    subtitle: "Mar 2025 – Present",
    description:
      "Headless CMS-powered marketplace where each tenant manages storefront content independently while sharing a common backend and access-control layer.",
    tech: [
      "Payload CMS",
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "ShadCN",
      "Docker",
    ],
    challenges: [
      {
        label: "Per-tenant access control",
        description:
          "Configured Payload collections with tenant-scoped hooks so content reads and writes are isolated without separate database instances.",
      },
      {
        label: "Dynamic content rendering",
        description:
          "Fetched tenant config at request time via Payload APIs and conditionally rendered storefront layouts — zero shared state leakage.",
      },
    ],
    accent: "text-cyan-400",
    accentBg: "bg-cyan-500/5 border-cyan-500/20",
  },
  {
    index: "03",
    title: "Nexbus",
    subtitle: "Nov 2022 – Mar 2025",
    description:
      "Backend API gateway serving merchants like Dam Sen Water Park and Nha Hat Phuong Nam — ticket sales, check-in management, and real-time bus tracking.",
    tech: [
      "Loopback 4",
      "React Admin",
      "Redis",
      "HocusPocus",
      "MDX",
      "Makeplane",
      "Docker",
    ],
    challenges: [
      {
        label: "Real-time GPS tracking",
        description:
          "Used HocusPocus to broadcast live location and ETA updates for BusNoiBai — speed calculations derived from GPS delta with server-side smoothing.",
      },
      {
        label: "Dynamic merchant templates",
        description:
          "MDX-based template engine let each merchant customize API responses and storefront layouts without code deploys.",
      },
    ],
    accent: "text-orange-400",
    accentBg: "bg-orange-500/5 border-orange-500/20",
  },
  {
    index: "04",
    title: "Miami — Merchant Storefront",
    subtitle: "Nov 2022 – Mar 2025",
    description:
      "Flexible multi-language storefront solution built on Strapi CMS, letting merchants customize their online presence without touching code.",
    tech: [
      "Next.js",
      "TypeScript",
      "Strapi CMS",
      "Tailwind CSS",
      "ShadCN",
      "i18n",
      "Docker",
    ],
    challenges: [
      {
        label: "CMS-driven layouts",
        description:
          "Strapi content types mapped to configurable page sections — merchants rearrange blocks via the CMS UI with no frontend deploys.",
      },
      {
        label: "i18n at scale",
        description:
          "Locale switching at the route level with Strapi localization fields; fallback chains prevent blank content when translations are missing.",
      },
    ],
    accent: "text-violet-400",
    accentBg: "bg-violet-500/5 border-violet-500/20",
  },
  {
    index: "05",
    title: "Tiralix",
    subtitle: "Jan 2026 - Present",
    description:
      "Community-driven Chinese novel translation platform — readers submit and follow fan translations, with content seeded via crawling from existing sources.",
    tech: ["Payload CMS", "Next.js", "TypeScript", "PostgreSQL"],
    challenges: [
      {
        label: "Content crawling pipeline",
        description:
          "Scraped and normalized novel chapters from external sources — handled encoding differences in Chinese text and mapped foreign data structures into Payload collections.",
      },
      {
        label: "Community submission flow",
        description:
          "Built a contributor workflow inside Payload where community translators submit chapters through draft/review states before going public.",
      },
    ],
    accent: "text-rose-400",
    accentBg: "bg-rose-500/5 border-rose-500/20",
  },
  {
    index: "06",
    title: "SkinConnect",
    subtitle: "Jul – Dec 2023",
    description:
      "Mobile-optimized web app for dermatology clinics — patient management, fast medical record search, secure image storage, and async notifications.",
    tech: [
      "Svelte",
      "TypeScript",
      "Meilisearch",
      "MinIO",
      "Redis",
      "RabbitMQ",
      "PostgreSQL",
      "Pretix",
      "Makeplane",
    ],
    challenges: [
      {
        label: "Fast patient search",
        description:
          "Meilisearch index synced from Postgres via RabbitMQ events — sub-50ms fuzzy search across 100k+ patient records.",
      },
      {
        label: "Secure image storage",
        description:
          "Medical images stored in MinIO with presigned URLs; access scoped to the treating physician's session to meet data-privacy requirements.",
      },
    ],
    accent: "text-emerald-400",
    accentBg: "bg-emerald-500/5 border-emerald-500/20",
  },
];

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <AnimatedReveal delay={index * 0.1}>
      <Card3D depth={10} shine className="h-full rounded-2xl">
        <div className="group relative h-full p-6 rounded-2xl border border-slate-800 bg-slate-900/40 hover:border-slate-700 transition-colors duration-300">
          <div className="flex items-start justify-between mb-4">
            <span
              className={`font-mono text-5xl font-bold opacity-[0.8] ${project.accent} select-none leading-none`}
            >
              {project.index}
            </span>
            <span className="text-xs font-mono text-slate-700">
              {project.subtitle}
            </span>
          </div>

          <h3 className="text-lg font-bold text-slate-100 mb-2 group-hover:text-white transition-colors">
            {project.title}
          </h3>

          <p className="text-sm text-slate-400 leading-relaxed mb-5">
            {project.description}
          </p>

          <div className="flex flex-wrap gap-1.5 mb-5">
            {project.tech.map((t) => (
              <Badge key={t} variant="outline">
                {t}
              </Badge>
            ))}
          </div>

          <div
            className={`rounded-xl border p-4 space-y-3 ${project.accentBg}`}
          >
            <p className="text-xs font-mono text-slate-600 uppercase tracking-wider">
              Challenges
            </p>
            {project.challenges.map((c) => (
              <div key={c.label} className="flex gap-2.5">
                <div
                  className={`mt-1.5 w-1 h-1 rounded-full shrink-0 ${project.accent.replace("text-", "bg-")}`}
                />
                <div>
                  <p className="text-xs font-semibold text-slate-300">
                    {c.label}
                  </p>
                  <p className="text-xs text-slate-500 leading-relaxed mt-0.5">
                    {c.description}
                  </p>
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
