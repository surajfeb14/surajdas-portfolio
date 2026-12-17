import { motion } from "framer-motion";

// Two large, slow-drifting gradient blobs behind everything.
// Subtle at rest, but reads as "alive" once you notice it — the "mindblowing but subtle" ask.
export default function AnimatedBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      <motion.div
        className="absolute -top-40 -left-40 h-[32rem] w-[32rem] rounded-full blur-[120px]"
        style={{ background: "radial-gradient(circle, rgba(45,212,191,0.35), transparent 70%)" }}
        animate={{
          x: [0, 60, -20, 0],
          y: [0, 40, 80, 0],
        }}
        transition={{ duration: 26, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute top-1/2 -right-40 h-[28rem] w-[28rem] rounded-full blur-[120px]"
        style={{ background: "radial-gradient(circle, rgba(45,212,191,0.22), transparent 70%)" }}
        animate={{
          x: [0, -50, 30, 0],
          y: [0, -60, 20, 0],
        }}
        transition={{ duration: 30, repeat: Infinity, ease: "easeInOut" }}
      />
      <div
        className="absolute inset-0 opacity-[0.4]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />
    </div>
  );
}
