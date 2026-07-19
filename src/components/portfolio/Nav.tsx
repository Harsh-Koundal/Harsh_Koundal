import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const links = [
  { href: "#work", label: "Work" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

export function Nav() {
  const [visible, setVisible] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      if (Math.abs(y - last) < 6) return;
      setVisible(y < last || y < 120);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -80 }}
        animate={{ y: visible ? 0 : -80 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed inset-x-0 top-0 z-50 transition-colors ${
          scrolled ? "backdrop-blur-md bg-background/70 hairline-b" : ""
        }`}
      >
        <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <a href="#top" className="group flex items-center gap-2 font-mono text-sm">
            <span className="inline-block h-2 w-2 rounded-full bg-primary shadow-[0_0_12px_var(--primary)]" />
            <span className="text-foreground/90">Harsh Koundal</span>
          </a>
          <ul className="hidden md:flex items-center gap-1 font-mono text-[13px]">
            {links.map((l, i) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="relative px-3 py-2 text-muted-foreground hover:text-foreground transition-colors"
                >
                  <span className="text-primary/70 mr-1">0{i + 1}.</span>
                  {l.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href="/Harsh-Koundal-Resume.pdf"
                download
                className="ml-2 rounded-full border border-primary/40 bg-primary/10 px-4 py-1.5 text-primary hover:bg-primary hover:text-primary-foreground transition-colors"
              >
                Resume ↓
              </a>
            </li>
          </ul>
          <button
            className="md:hidden font-mono text-sm text-muted-foreground"
            onClick={() => setOpen((v) => !v)}
            aria-label="Menu"
          >
            {open ? "close" : "menu"}
          </button>
        </nav>
      </motion.header>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-background md:hidden pt-24 px-6"
          >
            <ul className="flex flex-col gap-4 font-display text-3xl">
              {links.map((l, i) => (
                <li key={l.href}>
                  <a
                    onClick={() => setOpen(false)}
                    href={l.href}
                    className="flex items-baseline gap-3"
                  >
                    <span className="font-mono text-xs text-primary">0{i + 1}</span>
                    {l.label}
                  </a>
                </li>
              ))}
              <li className="mt-6">
                <a
                  href="/Harsh-Koundal-Resume.pdf"
                  download
                  className="inline-flex rounded-full border border-primary/40 bg-primary/10 px-5 py-2 text-primary font-mono text-sm"
                >
                  Resume ↓
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
