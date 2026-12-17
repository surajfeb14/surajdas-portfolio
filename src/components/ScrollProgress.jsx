import { motion, useScroll, useSpring } from "framer-motion";

// Hairline progress bar pinned to the top of the viewport.
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed left-0 right-0 top-0 z-[65] h-[2px] origin-left bg-gradient-to-r from-accent via-accent-soft to-accent"
    />
  );
}
