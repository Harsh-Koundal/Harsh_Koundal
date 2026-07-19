import { motion, useScroll, useSpring } from "framer-motion";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const x = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.2 });
  return (
    <motion.div
      style={{ scaleX: x, transformOrigin: "0 0" }}
      className="fixed left-0 top-0 z-[60] h-[2px] w-full bg-primary/80"
    />
  );
}
