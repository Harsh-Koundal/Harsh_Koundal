import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { ArrowDown, Download, Github, Linkedin, Code2 } from "lucide-react";
import { BackendFlow } from "./BackendFlow";
import { MagneticButton } from "./MagneticButton";

const stack = ["Node.js", "TypeScript", "PostgreSQL", "Redis", "Docker", "AWS EC2"];

function useTypewriter(words: string[], speed = 90, hold = 1600) {
  const [i, setI] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);
  useEffect(() => {
    const word = words[i % words.length];
    let t: ReturnType<typeof setTimeout>;
    if (!deleting && text === word) {
      t = setTimeout(() => setDeleting(true), hold);
    } else if (deleting && text === "") {
      setDeleting(false);
      setI((v) => (v + 1) % words.length);
    } else {
      t = setTimeout(
        () => setText(deleting ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1)),
        deleting ? speed / 2 : speed,
      );
    }
    return () => clearTimeout(t);
  }, [text, deleting, i, words, speed, hold]);
  return text;
}

const easeOut = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const typed = useTypewriter(stack);

  return (
    <section id="top" className="relative min-h-screen overflow-hidden pt-28 pb-24">
      {/* faint grid backdrop */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(var(--foreground) 1px, transparent 1px), linear-gradient(90deg, var(--foreground) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage: "radial-gradient(ellipse at 50% 30%, black 40%, transparent 75%)",
        }}
      />
      <div
        className="pointer-events-none absolute -top-40 left-1/2 h-[500px] w-[900px] -translate-x-1/2 rounded-full opacity-30"
        style={{ background: "radial-gradient(closest-side, var(--primary), transparent 70%)" }}
      />

      <div className="relative mx-auto max-w-6xl px-6">
        {/* status badge */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: easeOut }}
          className="mb-8 inline-flex items-center gap-2 rounded-full border border-hairline bg-surface/60 px-3 py-1 font-mono text-xs text-muted-foreground backdrop-blur"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
          </span>
          Available immediately — open to full-time roles
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 min-w-0">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05, duration: 0.6, ease: easeOut }}
              className="font-mono text-sm text-primary/90"
            >
              <span className="text-muted-foreground">01</span> — Harsh Koundal
            </motion.p>

            <h1 className="mt-4 font-display font-semibold leading-[0.95] tracking-tight text-[clamp(2.75rem,7vw,5.75rem)]">
              {["Backend-focused", "Full Stack", "Engineer."].map((line, i) => (
                <motion.span
                  key={line}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 + i * 0.09, duration: 0.7, ease: easeOut }}
                  className="block"
                >
                  {i === 2 ? (
                    <>
                      <span className="italic font-normal text-muted-foreground">Engineer</span>
                      <span className="text-primary">.</span>
                    </>
                  ) : (
                    line
                  )}
                </motion.span>
              ))}
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6, ease: easeOut }}
              className="mt-8 max-w-xl text-lg text-muted-foreground leading-relaxed"
            >
              Full stack engineer with a backend bias. I design APIs, model
              schemas, cut p95 latency, and ship the React that talks to it —
              end to end, in production. Currently building{" "}
              <span className="text-foreground">ZENESG</span> at Zenlynx.
            </motion.p>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7, duration: 0.5 }}
              className="mt-6 font-mono text-sm text-muted-foreground"
            >
              <span className="text-primary/80">$</span>{" "}
              <span className="text-foreground">whoami --stack</span>{" "}
              <span className="text-foreground caret">{typed}</span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.85, duration: 0.6, ease: easeOut }}
              className="mt-10 flex flex-wrap items-center gap-3"
            >
              <MagneticButton
                as="a"
                href="#work"
                className="group inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground"
              >
                View Work
                <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
              </MagneticButton>
              <MagneticButton
                as="a"
                href="/Harsh-Koundal-Resume.pdf"
                download
                className="inline-flex items-center gap-2 rounded-full border border-hairline bg-surface/60 px-6 py-3 text-sm text-foreground hover:border-primary/50"
              >
                <Download className="h-4 w-4" /> Resume
              </MagneticButton>

              <div className="ml-1 flex items-center gap-1">
                {[
                  { icon: Github, href: "https://github.com/Harsh-Koundal", label: "GitHub" },
                  { icon: Linkedin, href: "https://www.linkedin.com/in/harsh-koundal/", label: "LinkedIn" },
                  { icon: Code2, href: "https://leetcode.com/u/Harsh_Koundal/", label: "LeetCode" },
                ].map(({ icon: Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    aria-label={label}
                    target="_blank"
                    rel="noreferrer"
                    className="grid h-10 w-10 place-items-center rounded-full text-muted-foreground hover:text-primary hover:bg-surface transition-colors"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 0.9, ease: easeOut }}
            className="lg:col-span-5"
          >
            <div className="relative rounded-2xl border border-hairline bg-surface/50 p-5 backdrop-blur">
              <div className="flex items-center justify-between font-mono text-[11px] text-muted-foreground">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-red-500/70" />
                  <span className="h-2.5 w-2.5 rounded-full bg-yellow-500/70" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/70" />
                </div>
                <span>request-flow.svc</span>
                <span className="text-primary">↑ 100%</span>
              </div>
              <div className="mt-4">
                <BackendFlow />
              </div>
              <div className="mt-4 grid grid-cols-3 gap-2 font-mono text-[11px] text-muted-foreground">
                <div className="rounded-md border border-hairline p-2">
                  <div className="text-primary/80">p50</div>
                  <div className="text-foreground">62ms</div>
                </div>
                <div className="rounded-md border border-hairline p-2">
                  <div className="text-primary/80">p95</div>
                  <div className="text-foreground">248ms</div>
                </div>
                <div className="rounded-md border border-hairline p-2">
                  <div className="text-primary/80">err</div>
                  <div className="text-foreground">0.00%</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.6 }}
        className="pointer-events-none absolute bottom-8 left-1/2 -translate-x-1/2 font-mono text-[10px] tracking-widest text-muted-foreground"
      >
        SCROLL ↓
      </motion.div>
    </section>
  );
}
