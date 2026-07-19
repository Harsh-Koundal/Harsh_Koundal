import { motion } from "framer-motion";
import { ArrowUpRight, Github, Code2 } from "lucide-react";
import { SectionHeader } from "./SectionHeader";

const GITHUB_USER = "Harsh-Koundal";
const LEETCODE_USER = "Harsh_Koundal";

// GitHub's own contribution green — matches github.com exactly.
const CHART_COLOR = "39d353";

export function Activity() {
  return (
    <section id="activity" className="relative py-28 md:py-40 border-t border-hairline">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader
          index="05"
          title="Consistency"
          subtitle="Shipping in public. Practicing in public. The graphs speak for themselves."
        />

        <div className="mt-16 grid gap-6 lg:grid-cols-1">
          {/* GitHub contributions */}
          <motion.a
            href={`https://github.com/${GITHUB_USER}`}
            target="_blank"
            rel="noreferrer"
            data-cursor="hover"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="group relative overflow-hidden rounded-2xl border border-hairline bg-surface/40 p-6 md:p-10 hover:border-primary/50 transition-colors"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="font-mono text-[11px] uppercase tracking-widest text-primary/80">
                  Open Source · GitHub
                </div>
                <h3 className="mt-2 font-display text-2xl md:text-3xl font-semibold">
                  @{GITHUB_USER}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground max-w-md">
                  Every commit is a production system, a side project, or a
                  refactor I couldn't stop thinking about.
                </p>
              </div>
              <div className="flex items-center gap-2 text-primary">
                <Github className="h-5 w-5" />
                <ArrowUpRight className="h-5 w-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </div>
            </div>

            <div className="mt-8 rounded-lg border border-hairline bg-background/40 p-4 overflow-x-auto">
              <img
                src={`https://ghchart.rshah.org/${CHART_COLOR}/${GITHUB_USER}`}
                alt={`GitHub contribution graph for ${GITHUB_USER}`}
                loading="lazy"
                className="w-full min-w-[900px] opacity-95"
              />
            </div>

            <div className="mt-6 grid grid-cols-3 gap-3 font-mono text-[11px]">
              <Stat label="focus" value="backend" />
              <Stat label="cadence" value="daily" />
              <Stat label="scope" value="prod + oss" />
            </div>
          </motion.a>

          {/* LeetCode card */}
          <motion.a
            href={`https://leetcode.com/u/${LEETCODE_USER}/`}
            target="_blank"
            rel="noreferrer"
            data-cursor="hover"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="group relative overflow-hidden rounded-2xl border border-hairline bg-surface/40 p-6 md:p-10 hover:border-primary/50 transition-colors"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="font-mono text-[11px] uppercase tracking-widest text-primary/80">
                  DSA · LeetCode
                </div>
                <h3 className="mt-2 font-display text-2xl md:text-3xl font-semibold">
                  {LEETCODE_USER}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground max-w-xs">
                  Algorithms sharpened weekly — because good API design
                  starts with clean data structures.
                </p>
              </div>
              <div className="flex items-center gap-2 text-primary">
                <Code2 className="h-5 w-5" />
                <ArrowUpRight className="h-5 w-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </div>
            </div>

            <div className="mt-8 rounded-lg border border-hairline bg-background/40 p-6 flex justify-center">
              <img
                src={`https://leetcard.jacoblin.cool/${LEETCODE_USER}?theme=dark&font=JetBrains%20Mono&ext=heatmap&border=0`}
                alt={`LeetCode stats for ${LEETCODE_USER}`}
                loading="lazy"
                className="w-full max-w-2xl"
              />
            </div>
          </motion.a>
        </div>
      </div>
    </section>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-md border border-hairline bg-background/40 p-3">
      <div className="text-primary/80">{label}</div>
      <div className="mt-1 text-foreground">{value}</div>
    </div>
  );
}
