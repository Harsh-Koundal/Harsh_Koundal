import { motion } from "framer-motion";
import { ArrowUpRight, Github, Linkedin, Code2, Mail, Phone } from "lucide-react";

export function Contact() {
  return (
    <section id="contact" className="relative border-t border-hairline pt-28 md:pt-40 pb-16">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="font-mono text-xs uppercase tracking-widest text-primary/80">
            06 — Let's build
          </div>
          <h2 className="mt-6 font-display text-5xl md:text-8xl font-semibold tracking-tight leading-[0.95]">
            Got a backend that
            <br />
            <span className="italic font-normal text-muted-foreground">needs to scale</span>?
          </h2>
          <p className="mt-8 max-w-xl text-lg text-muted-foreground">
            I'm available immediately for full-time backend / full-stack roles. If you're shipping
            something real, I'd love to hear about it.
          </p>
        </motion.div>

        <div className="mt-14 grid gap-8 md:grid-cols-2">
          <motion.a
            href="mailto:aharsh3039@gmail.com"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            data-cursor="hover"
            className="group relative flex items-center justify-between rounded-2xl border border-hairline bg-surface/40 p-8 hover:border-primary/60 transition-colors"
          >
            <div className="min-w-0">
              <div className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
                Email
              </div>
              <div className="mt-2 font-display text-2xl md:text-3xl font-semibold truncate">
                aharsh3039@gmail.com
              </div>
            </div>
            <ArrowUpRight className="h-6 w-6 text-primary transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
          </motion.a>

          <motion.a
            href="tel:+919736054697"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.05 }}
            data-cursor="hover"
            className="group relative flex items-center justify-between rounded-2xl border border-hairline bg-surface/40 p-8 hover:border-primary/60 transition-colors"
          >
            <div className="min-w-0">
              <div className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
                Phone
              </div>
              <div className="mt-2 font-display text-2xl md:text-3xl font-semibold">
                +91 97360 54697
              </div>
            </div>
            <ArrowUpRight className="h-6 w-6 text-primary transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
          </motion.a>
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-3">
          {[
            { icon: Github, href: "https://github.com/Harsh-Koundal", label: "GitHub" },
            { icon: Linkedin, href: "https://www.linkedin.com/in/harsh-koundal/", label: "LinkedIn" },
            { icon: Code2, href: "https://leetcode.com/u/Harsh_Koundal/", label: "LeetCode" },
            { icon: Mail, href: "mailto:aharsh3039@gmail.com", label: "Email" },
            { icon: Phone, href: "tel:+919736054697", label: "Call" },
          ].map((x) => (
            <a
              key={x.label}
              href={x.href}
              target={x.href.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-hairline bg-background/50 px-4 py-2 font-mono text-xs text-muted-foreground hover:text-primary hover:border-primary/50 transition-colors"
            >
              <x.icon className="h-3.5 w-3.5" />
              {x.label}
            </a>
          ))}
        </div>

        <footer className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-6 pt-10 border-t border-hairline font-mono text-xs text-muted-foreground">
          <div>
            <span className="text-foreground">© {new Date().getFullYear()} Harsh Koundal</span>
            <div className="mt-1">Backend-focused Full Stack Engineer</div>
          </div>
          <div className="md:text-center">
            <span className="inline-flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              Available immediately
            </span>
          </div>
          <div className="md:text-right">
            Built with React · TanStack · Framer Motion · Lenis
          </div>
        </footer>
      </div>
    </section>
  );
}
