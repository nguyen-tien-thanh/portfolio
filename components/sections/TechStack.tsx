"use client";

import { motion } from "framer-motion";
import { AnimatedReveal } from "@/components/ui/AnimatedReveal";
import { SectionWrapper, SectionHeading } from "@/components/ui/SectionWrapper";
import { Card3D } from "@/components/ui/Card3D";

interface Skill {
  name: string;
  note?: string;
}

interface SkillGroup {
  category: string;
  color: string;
  dotColor: string;
  skills: Skill[];
}

const skillGroups: SkillGroup[] = [
  {
    category: "Backend",
    color: "text-indigo-400",
    dotColor: "bg-indigo-500",
    skills: [
      { name: "NestJS", note: "primary framework" },
      { name: "FastAPI" },
      { name: "Loopback 4" },
      { name: "Strapi", note: "headless CMS" },
      { name: "Prisma", note: "ORM + migrations" },
      { name: "PostgreSQL", note: "relational data" },
      { name: "MySQL" },
      { name: "ClickHouse", note: "analytics" },
      { name: "SQL Server" },
      { name: "MongoDB", note: "document store" },
      { name: "Firebase", note: "realtime database" },
      { name: "REST + OpenAPI" },
    ],
  },
  {
    category: "Frontend",
    color: "text-cyan-400",
    dotColor: "bg-cyan-500",
    skills: [
      { name: "Next.js", note: "App Router" },
      { name: "React" },
      { name: "TypeScript" },
      { name: "Shadcn UI" },
      { name: "Leaflet", note: "maps" },
      { name: "HocusPocus", note: "collaborative editing" },
      { name: "Refine", note: "admin framework" },
      { name: "Ant Design" },
      { name: "Tailwind CSS" },
    ],
  },
  {
    category: "DevOps & Infra",
    color: "text-orange-400",
    dotColor: "bg-orange-500",
    skills: [
      { name: "Docker", note: "containerization" },
      { name: "Kubernetes", note: "orchestration" },
      { name: "Cloudflare", note: "DNS · wildcard · multi-tenant proxy" },
      { name: "GitLab CI/CD" },
      { name: "Jenkins" },
      { name: "Nginx" },
    ],
  },
  {
    category: "AI & Automation",
    color: "text-violet-400",
    dotColor: "bg-violet-500",
    skills: [
      { name: "Dify", note: "AI app builder" },
      { name: "N8n", note: "workflow automation" },
      { name: "Langfuse", note: "LLM observability" },
      { name: "Open WebUI", note: "self-hosted LLM UI" },
    ],
  },
  {
    category: "Systems & Observability",
    color: "text-emerald-400",
    dotColor: "bg-emerald-500",
    skills: [
      { name: "RabbitMQ", note: "message broker" },
      { name: "Redis", note: "cache · pub/sub" },
      { name: "Meilisearch", note: "full-text search" },
      { name: "Metabase", note: "BI & analytics" },
      { name: "ELK Stack", note: "search & analytics" },
      { name: "Grafana", note: "dashboards & alerts" },
      { name: "Pino", note: "structured logging" },
      { name: "Loki", note: "log aggregation" },
      { name: "MinIO / S3" },
    ],
  },
  {
    category: "Platforms & CRM",
    color: "text-rose-400",
    dotColor: "bg-rose-500",
    skills: [
      { name: "Chatwoot", note: "Zalo · Facebook" },
      { name: "Pretix", note: "event ticketing" },
      { name: "Bitrix24" },
      { name: "Odoo" },
      { name: "Makeplane", note: "project management" },
    ],
  },
];

function SkillCard({ group, delay }: { group: SkillGroup; delay: number }) {
  return (
    <AnimatedReveal delay={delay} direction="up">
      <Card3D depth={12} shine className="h-full rounded-xl">
        <div className="h-full p-6 rounded-xl border bg-slate-900/40 backdrop-blur-sm transition-all duration-300 border-slate-800 group">
          <div className="flex items-start gap-3 mb-5 min-h-8">
            <div
              className={`w-2 h-2 rounded-full mt-0.5 shrink-0 ${group.dotColor}`}
            />
            <h3
              className={`text-sm font-semibold font-mono leading-snug ${group.color}`}
            >
              {group.category}
            </h3>
          </div>

          <ul className="space-y-2.5">
            {group.skills.map((skill, i) => (
              <motion.li
                key={skill.name}
                initial={{ opacity: 0, x: -8 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: delay + 0.05 * i, duration: 0.3 }}
                className="flex items-baseline gap-2"
              >
                <span className="text-sm text-slate-300 font-medium shrink-0">
                  {skill.name}
                </span>
                {skill.note && (
                  <span className="text-xs text-slate-600 font-mono truncate">
                    {skill.note}
                  </span>
                )}
              </motion.li>
            ))}
          </ul>
        </div>
      </Card3D>
    </AnimatedReveal>
  );
}

export function TechStack() {
  return (
    <section id="stack" className="relative py-24 bg-slate-900/20">
      <SectionWrapper>
        <AnimatedReveal>
          <SectionHeading
            label="// tech stack"
            title="Tools I trust in production"
            description="Not a checklist of buzzwords — these are the technologies I've used to build and operate real systems."
          />
        </AnimatedReveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {skillGroups.map((group, i) => (
            <SkillCard key={group.category} group={group} delay={0.05 * i} />
          ))}
        </div>

        <AnimatedReveal delay={0.3} className="mt-12">
          <div className="p-5 rounded-xl border border-slate-800 bg-slate-900/30">
            <p className="text-xs font-mono text-slate-500 leading-relaxed">
              <span className="text-slate-400">$ </span>
              also familiar with: Payload CMS · Google OAuth · Resend / SMTP ·
              Nx Monorepo · Swagger UI · Postman · GitHub Actions
            </p>
          </div>
        </AnimatedReveal>
      </SectionWrapper>
    </section>
  );
}
