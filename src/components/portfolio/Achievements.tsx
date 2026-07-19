import { motion } from "framer-motion";
import { SectionHeader } from "./SectionHeader";
import { Trophy, TrendingUp, GraduationCap } from "lucide-react";

const items = [
  {
    icon: Trophy,
    tag: "Recognition",
    title: "Top Performer of the Month",
    org: "Zenlynx Technology · 2026",
    body: "Recognised for end-to-end ESG module delivery and driving a 72% API response-time improvement in production.",
  },
  {
    icon: TrendingUp,
    tag: "Promotion",
    title: "Promoted mid-internship",
    org: "Printzet · Frontend → Full Stack SDE",
    body: "Promoted for independently owning feature delivery and production deployments on a live multi-role commerce platform.",
  },
  {
    icon: GraduationCap,
    tag: "Education",
    title: "BCA, Himachal Pradesh University",
    org: "Shimla · 2023 – 2026",
    body: "Bachelor of Computer Applications. CGPA 7.95 / 10. Available immediately for full-time roles.",
  },
];

export function Achievements() {
  return (
    <section className="relative py-28 md:py-40">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader index="05" title="Signal" subtitle="Recognition, growth, and where I studied." />
        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {items.map((it, i) => (
            <motion.div
              key={it.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className="group relative overflow-hidden rounded-xl border border-hairline bg-surface/40 p-6 hover:border-primary/40 transition-colors"
            >
              <div className="grid h-10 w-10 place-items-center rounded-md border border-hairline bg-background/60 text-primary">
                <it.icon className="h-4 w-4" />
              </div>
              <div className="mt-6 font-mono text-[11px] uppercase tracking-widest text-primary/80">
                {it.tag}
              </div>
              <h3 className="mt-2 font-display text-xl font-semibold leading-snug">{it.title}</h3>
              <div className="mt-1 font-mono text-xs text-muted-foreground">{it.org}</div>
              <p className="mt-4 text-sm text-muted-foreground leading-relaxed">{it.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
