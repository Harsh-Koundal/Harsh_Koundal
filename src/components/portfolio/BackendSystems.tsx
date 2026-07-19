import { motion } from "framer-motion";
import { Database, Gauge, Layers, Radio, ShieldCheck, Workflow, ArrowUpRight } from "lucide-react";
import { SectionHeader } from "./SectionHeader";

type System = {
  n: string;
  title: string;
  domain: string;
  icon: React.ComponentType<{ className?: string }>;
  problem: string;
  approach: string;
  metrics: { k: string; v: string }[];
  stack: string[];
  link?: { href: string; label: string };
};

const systems: System[] = [
  {
    n: "S01",
    title: "Redis-backed read caching",
    domain: "Performance",
    icon: Gauge,
    problem:
      "ESG reporting endpoints fanned out N+1 across tenants — 900ms cold, unpredictable under concurrent report generation.",
    approach:
      "Introduced a keyed Redis cache with tenant + department scoping, TTL + explicit invalidation on writes, and Prisma eager-loading rewrites on 5 hot routes.",
    metrics: [
      { k: "p95 latency", v: "900ms → 250ms" },
      { k: "reduction", v: "72%" },
      { k: "cache hit", v: "~86%" },
    ],
    stack: ["Redis", "Prisma", "PostgreSQL", "Node.js"],
    link: { href: "https://github.com/Harsh-Koundal", label: "See on GitHub" },
  },
  {
    n: "S02",
    title: "Rate limiting & abuse control",
    domain: "Reliability",
    icon: ShieldCheck,
    problem:
      "Public-facing auth + report routes were exposed to burst traffic and credential stuffing — no per-IP / per-token throttling.",
    approach:
      "Token-bucket limiter in Redis with per-route budgets, sliding window for auth, and 429 responses with Retry-After. Idempotency keys on mutating routes.",
    metrics: [
      { k: "uptime", v: "100%" },
      { k: "abuse 4xx", v: "-94%" },
      { k: "routes covered", v: "30+" },
    ],
    stack: ["Redis", "Express", "JWT", "RBAC"],
  },
  {
    n: "S03",
    title: "Async jobs & webhook fan-out",
    domain: "Throughput",
    icon: Workflow,
    problem:
      "Report generation and third-party syncs blocked HTTP threads; retries were ad-hoc and lost on crashes.",
    approach:
      "Moved long-running work to a queue with exponential backoff, dead-letter handling, and idempotent consumers. Webhooks verified with HMAC + replay window.",
    metrics: [
      { k: "avg job", v: "< 1.2s" },
      { k: "retry success", v: "99.3%" },
      { k: "sync p99", v: "-61%" },
    ],
    stack: ["Node.js", "Redis", "Webhooks", "HMAC"],
  },
  {
    n: "S04",
    title: "Query & index optimization",
    domain: "Databases",
    icon: Database,
    problem:
      "Aggregation-heavy dashboards issued sequential scans over multi-tenant tables — > 1.4s at 100 users.",
    approach:
      "Composite indexes on (tenant_id, created_at), covering indexes for hot filters, and pre-aggregated materialized rows refreshed on write.",
    metrics: [
      { k: "dashboard p95", v: "1.4s → 320ms" },
      { k: "seq scans", v: "-100%" },
      { k: "rows scanned", v: "-88%" },
    ],
    stack: ["PostgreSQL", "Prisma", "SQL"],
  },
  {
    n: "S05",
    title: "Observability & health",
    domain: "Ops",
    icon: Radio,
    problem:
      "Prod incidents were diagnosed by SSH-ing into EC2 and tailing PM2 logs. No SLOs, no request tracing.",
    approach:
      "Structured JSON logs with request IDs, /healthz + /readyz endpoints, latency histograms per route, and CI-gated deploys via GitHub Actions.",
    metrics: [
      { k: "MTTR", v: "-70%" },
      { k: "deploy time", v: "~90s" },
      { k: "traced routes", v: "100%" },
    ],
    stack: ["PM2", "Nginx", "GitHub Actions", "AWS EC2"],
  },
  {
    n: "S06",
    title: "Multi-tenant data model",
    domain: "Architecture",
    icon: Layers,
    problem:
      "5 client orgs shared a single schema; leaking a row across tenants was one missing where-clause away.",
    approach:
      "Tenant-scoped Prisma middleware enforcing tenant_id on every query, department-level RBAC, and integration tests that fail on cross-tenant reads.",
    metrics: [
      { k: "tenants", v: "5" },
      { k: "cross-tenant leaks", v: "0" },
      { k: "coverage", v: "auth + data" },
    ],
    stack: ["Prisma", "PostgreSQL", "RBAC", "Jest"],
  },
];

export function BackendSystems() {
  return (
    <section id="systems" className="relative py-28 md:py-40 border-t border-hairline">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader
          index="03"
          title="Backend systems"
          subtitle="The infra work behind the products — caching, limits, queues, indexes, observability. Numbers are from production, not benchmarks."
        />

        <div className="mt-16 grid gap-5 md:grid-cols-2">
          {systems.map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.article
                key={s.n}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10%" }}
                transition={{ duration: 0.6, delay: (i % 2) * 0.06, ease: [0.22, 1, 0.36, 1] }}
                className="group relative flex flex-col rounded-2xl border border-hairline bg-surface/40 p-6 md:p-8 hover:border-primary/50 transition-colors"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="grid h-10 w-10 place-items-center rounded-lg border border-hairline bg-background/60 text-primary">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="font-mono text-[11px] uppercase tracking-widest text-primary/80">
                        {s.n} · {s.domain}
                      </div>
                      <h3 className="mt-1 font-display text-xl md:text-2xl font-semibold leading-tight">
                        {s.title}
                      </h3>
                    </div>
                  </div>
                  {s.link && (
                    <a
                      href={s.link.href}
                      target="_blank"
                      rel="noreferrer"
                      data-cursor="hover"
                      aria-label={s.link.label}
                      className="text-primary/80 hover:text-primary transition-colors"
                    >
                      <ArrowUpRight className="h-5 w-5" />
                    </a>
                  )}
                </div>

                <div className="mt-6 space-y-3 text-sm">
                  <p>
                    <span className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
                      problem —{" "}
                    </span>
                    <span className="text-foreground/85">{s.problem}</span>
                  </p>
                  <p>
                    <span className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
                      approach —{" "}
                    </span>
                    <span className="text-foreground/85">{s.approach}</span>
                  </p>
                </div>

                <div className="mt-6 grid grid-cols-3 gap-2">
                  {s.metrics.map((m) => (
                    <div
                      key={m.k}
                      className="rounded-md border border-hairline bg-background/50 p-3"
                    >
                      <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                        {m.k}
                      </div>
                      <div className="mt-1 font-display text-base font-semibold text-foreground">
                        {m.v}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {s.stack.map((t) => (
                    <span
                      key={t}
                      className="rounded-md border border-hairline bg-background/40 px-2 py-1 font-mono text-[11px] text-foreground/70"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
