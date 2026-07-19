import { motion } from "framer-motion";
import { SectionHeader } from "./SectionHeader";

const roles = [
  {
    company: "Zenlynx Technology",
    role: "SDE Intern (SDE-I)",
    tag: "Top Performer of the Month",
    period: "Jan 2026 — Present",
    location: "Remote, India",
    bullets: [
      "Architected & shipped 30+ production REST APIs for ZENESG (multi-tenant ESG platform) — 5 client orgs, ~100 active users.",
      "Killed N+1 patterns across 5+ modules via Prisma eager loading: 900ms → 250ms (72% faster).",
      "Zero-downtime AWS EC2 deploys: Docker, Nginx SSL reverse proxy, PM2. Reviewed 10+ parallel feature branches.",
      "Restructured API response contracts across 3+ modules, eliminating redundant DB calls.",
    ],
  },
  {
    company: "Printzet",
    role: "Full Stack SDE Intern",
    tag: "Promoted from Frontend",
    period: "Jul 2025 — Dec 2025",
    location: "Remote, India",
    bullets: [
      "Promoted for owning end-to-end feature delivery on a live Admin/Vendor/User platform processing 100+ real orders.",
      "20+ RESTful APIs with JWT auth, RBAC, and optimized MongoDB aggregation pipelines.",
      "20+ reusable React components — Lighthouse 60 → 88 — plus Jest/Supertest coverage for auth and order flows.",
      "Owned Docker production pipeline across 5+ zero-downtime releases.",
    ],
  },
];

export function Experience() {
  return (
    <section id="experience" className="relative py-28 md:py-40">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader index="03" title="Experience" subtitle="Two internships, two live products, one promotion." />

        <div className="relative mt-16 pl-8 md:pl-12">
          {/* vertical line */}
          <div className="absolute left-2 top-2 bottom-2 w-px bg-gradient-to-b from-primary/60 via-hairline to-transparent md:left-3" />

          <div className="space-y-20">
            {roles.map((r, i) => (
              <motion.article
                key={r.company}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-15%" }}
                transition={{ duration: 0.7, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
                className="relative"
              >
                {/* node */}
                <span className="absolute -left-[27px] top-2 md:-left-[35px]">
                  <span className="absolute inset-0 -m-1 rounded-full bg-primary/20 blur-md" />
                  <span className="relative block h-3 w-3 rounded-full border border-primary bg-background" />
                </span>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                  <div className="md:col-span-4">
                    <div className="font-mono text-xs uppercase tracking-widest text-primary/80">{r.period}</div>
                    <h3 className="mt-3 font-display text-2xl md:text-3xl font-semibold">{r.company}</h3>
                    <div className="mt-1 text-muted-foreground">{r.role}</div>
                    <div className="mt-3 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-2.5 py-1 font-mono text-[11px] text-primary">
                      ★ {r.tag}
                    </div>
                    <div className="mt-2 font-mono text-[11px] text-muted-foreground">{r.location}</div>
                  </div>

                  <ul className="md:col-span-8 space-y-3">
                    {r.bullets.map((b, bi) => (
                      <motion.li
                        key={bi}
                        initial={{ opacity: 0, x: 12 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.1 + bi * 0.06 }}
                        className="flex gap-3 text-foreground/90"
                      >
                        <span className="mt-2 h-px w-4 shrink-0 bg-primary/60" />
                        <span className="text-[15px] leading-relaxed">{b}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
