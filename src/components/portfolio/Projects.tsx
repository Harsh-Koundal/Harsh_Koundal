import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { ExternalLink, Github, Plus, Minus } from "lucide-react";
import { SectionHeader } from "./SectionHeader";

type Project = {
  n: string;
  name: string;
  tagline: string;
  status: "Live" | "Freelance · Live" | "Live";
  problem: string;
  solution: string;
  stack: string[];
  metrics: { k: string; v: string }[];
  live?: string;
  github?: string;
};

const projects: Project[] = [
  {
    n: "01",
    name: "ZENESG",
    tagline: "Multi-tenant ESG compliance platform",
    status: "Live",
    problem:
      "5 client orgs and ~100 users hit report endpoints that suffered N+1 fan-out across ESG modules — 900ms cold path, brittle under load.",
    solution:
      "Multi-tenant Prisma schema with department-scoped RBAC, Redis-backed caching + rate limiting, and eager-loading rewrites on 5+ reporting routes.",
    stack: ["Node.js", "TypeScript", "Prisma", "PostgreSQL", "Redis", "AWS EC2", "Docker", "Nginx"],
    metrics: [
      { k: "Latency", v: "900ms → 250ms" },
      { k: "Uptime", v: "100%" },
      { k: "Client orgs", v: "5" },
    ],
    live: "#",
  },
  {
    n: "02",
    name: "Printzet",
    tagline: "Multi-role e-commerce platform",
    status: "Live",
    problem:
      "Admin/Vendor/User workflows sharing a single Mongo cluster with hot query paths on orders and inventory — needed real RBAC and predictable p95s.",
    solution:
      "JWT + role scopes, MongoDB compound indexes on high-frequency lookups, and a Jest/Supertest suite guarding critical API flows.",
    stack: ["Node.js", "React", "MongoDB", "JWT", "Docker", "Nginx"],
    metrics: [
      { k: "Orders", v: "100+" },
      { k: "Lighthouse", v: "60 → 88" },
      { k: "Releases", v: "5+ zero-downtime" },
    ],
    live: "#",
  },
  {
    n: "03",
    name: "Dental Clinic Ops",
    tagline: "Freelance clinic management system",
    status: "Freelance · Live",
    problem:
      "Real paying client — 50+ patients, appointment collisions, and Admin/Doctor/Receptionist workflows on the same schedule surface.",
    solution:
      "Full-stack ops platform with role-scoped scheduling, compound-index tuned Mongo queries, PM2-managed EC2 deployment.",
    stack: ["Node.js", "React", "MongoDB", "JWT", "AWS EC2", "Docker"],
    metrics: [
      { k: "Query time", v: "1,500ms → 300ms" },
      { k: "Patients", v: "50+" },
      { k: "Roles", v: "3 RBAC" },
    ],
  },
  {
    n: "04",
    name: "Aifinity Academy",
    tagline: "Online learning platform",
    status: "Live",
    problem:
      "A JWT race condition was silently blocking onboarding and payment webhooks were duplicating transactions under retry storms.",
    solution:
      "Rewrote the auth handshake to close the race, added idempotency keys on payment webhooks, and hardened the course/auth API surface.",
    stack: ["Node.js", "TypeScript", "PostgreSQL", "Docker"],
    metrics: [
      { k: "Onboarding", v: "unblocked" },
      { k: "Duplicate txns", v: "→ 0" },
      { k: "Webhook", v: "idempotent" },
    ],
    live: "#",
  },
];

function ProjectCard({ p, i }: { p: Project; i: number }) {
  const [open, setOpen] = useState(i === 0);
  const flip = i % 2 === 1;

  return (
    <motion.article
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="group relative overflow-hidden rounded-2xl border border-hairline bg-surface/40 backdrop-blur"
    >
      {/* accent halo */}
      <div
        className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity"
        style={{
          background:
            "radial-gradient(600px circle at var(--mx,50%) var(--my,50%), color-mix(in oklab, var(--primary) 12%, transparent), transparent 40%)",
        }}
        onMouseMove={(e) => {
          const t = e.currentTarget as HTMLDivElement;
          const r = t.getBoundingClientRect();
          t.style.setProperty("--mx", `${e.clientX - r.left}px`);
          t.style.setProperty("--my", `${e.clientY - r.top}px`);
        }}
      />

      <div className={`grid grid-cols-1 lg:grid-cols-12 gap-8 p-8 md:p-12 ${flip ? "lg:[&>*:first-child]:order-2" : ""}`}>
        <div className="lg:col-span-7 min-w-0">
          <div className="flex items-center gap-3 font-mono text-xs text-muted-foreground">
            <span className="text-primary">{p.n}</span>
            <span className="h-px w-6 bg-hairline" />
            <span className="uppercase tracking-widest">{p.status}</span>
          </div>
          <h3 className="mt-4 font-display text-3xl md:text-5xl font-semibold tracking-tight">
            {p.name}
          </h3>
          <p className="mt-2 text-lg text-muted-foreground">{p.tagline}</p>

          <button
            onClick={() => setOpen((v) => !v)}
            data-cursor="hover"
            className="mt-6 inline-flex items-center gap-2 font-mono text-xs text-primary hover:text-foreground transition-colors"
          >
            {open ? <Minus className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
            {open ? "hide breakdown" : "read the breakdown"}
          </button>

          <AnimatePresence initial={false}>
            {open && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="overflow-hidden"
              >
                <div className="mt-6 grid gap-6 sm:grid-cols-2">
                  <div>
                    <div className="font-mono text-[11px] uppercase tracking-widest text-primary/80">Problem</div>
                    <p className="mt-2 text-[15px] leading-relaxed text-foreground/90">{p.problem}</p>
                  </div>
                  <div>
                    <div className="font-mono text-[11px] uppercase tracking-widest text-primary/80">Solution</div>
                    <p className="mt-2 text-[15px] leading-relaxed text-foreground/90">{p.solution}</p>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap gap-2">
                  {p.stack.map((s) => (
                    <span
                      key={s}
                      className="rounded-full border border-hairline bg-background/60 px-3 py-1 font-mono text-[11px] text-muted-foreground"
                    >
                      {s}
                    </span>
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  {p.live && (
                    <a
                      href={p.live}
                      className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm text-primary-foreground hover:bg-primary/90 transition-colors"
                    >
                      Visit live <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                  {p.github && (
                    <a
                      href={p.github}
                      className="inline-flex items-center gap-2 rounded-full border border-hairline px-4 py-2 text-sm text-foreground hover:border-primary/50 transition-colors"
                    >
                      GitHub <Github className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* metrics panel */}
        <div className="lg:col-span-5">
          <div className="rounded-xl border border-hairline bg-background/50 p-5">
            <div className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
              Shipped metrics
            </div>
            <ul className="mt-4 divide-y divide-hairline">
              {p.metrics.map((m) => (
                <li key={m.k} className="flex items-baseline justify-between gap-4 py-3">
                  <span className="font-mono text-xs text-muted-foreground">{m.k}</span>
                  <span className="font-display text-lg font-semibold tracking-tight text-foreground">
                    {m.v}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export function Projects() {
  return (
    <section id="work" className="relative py-28 md:py-40">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader
          index="02"
          title="Selected work"
          subtitle="Four production systems. Real users, real uptime, real numbers."
        />
        <div className="mt-16 space-y-8">
          {projects.map((p, i) => (
            <ProjectCard key={p.name} p={p} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
