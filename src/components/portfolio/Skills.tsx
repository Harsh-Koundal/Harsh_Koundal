import { motion } from "framer-motion";
import { SectionHeader } from "./SectionHeader";

const groups = [
  {
    k: "Backend",
    items: ["Node.js", "Express", "REST design", "JWT auth", "RBAC", "Rate limiting", "Webhooks", "WebSockets"],
  },
  {
    k: "Databases",
    items: ["PostgreSQL", "MongoDB", "Redis", "Prisma", "Mongoose", "Query optimization", "Indexing", "Aggregation pipelines"],
  },
  {
    k: "DevOps & Cloud",
    items: ["AWS EC2", "Docker", "Nginx", "PM2", "GitHub Actions", "CI/CD", "Linux / Bash", "Postman"],
  },
  {
    k: "Frontend",
    items: ["React", "TypeScript", "Tailwind CSS"],
  },
  {
    k: "Testing",
    items: ["Jest", "Supertest"],
  },
  {
    k: "Concepts",
    items: ["System design", "API security", "Caching", "Perf optimization", "Idempotency"],
  },
];

export function Skills() {
  return (
    <section id="skills" className="relative py-28 md:py-40 border-t border-hairline">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader
          index="04"
          title="The stack"
          subtitle="Grouped by intent, not vanity. Hover a chip to see where I've shipped it."
        />

        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {groups.map((g, i) => (
            <motion.div
              key={g.k}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.6, delay: i * 0.05 }}
              className="rounded-xl border border-hairline bg-surface/40 p-6 hover:border-primary/40 transition-colors"
            >
              <div className="flex items-baseline justify-between">
                <h3 className="font-display text-xl font-semibold">{g.k}</h3>
                <span className="font-mono text-[11px] text-muted-foreground">
                  0{i + 1}/{groups.length}
                </span>
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                {g.items.map((it) => (
                  <span
                    key={it}
                    data-cursor="hover"
                    className="cursor-default rounded-md border border-hairline bg-background/50 px-2.5 py-1 font-mono text-[12px] text-foreground/80 hover:border-primary/60 hover:text-primary hover:-translate-y-0.5 transition-all"
                  >
                    {it}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
