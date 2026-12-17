import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from "framer-motion";

// The tilting case-study card used by the Projects section. Kept as its own
// component so any future section can reuse the exact same treatment.
export default function CaseStudyCard({ item, index = 0 }) {
  const reduceMotion = useReducedMotion();

  // Normalised pointer position (-0.5 … 0.5) drives the tilt.
  const nx = useMotionValue(0);
  const ny = useMotionValue(0);
  // Raw pixel position drives the spotlight.
  const px = useMotionValue(-500);
  const py = useMotionValue(-500);

  const spring = { stiffness: 150, damping: 18, mass: 0.5 };
  const rotateX = useSpring(useTransform(ny, [-0.5, 0.5], [6.5, -6.5]), spring);
  const rotateY = useSpring(useTransform(nx, [-0.5, 0.5], [-6.5, 6.5]), spring);

  const spotlight = useTransform(
    [px, py],
    ([x, y]) =>
      `radial-gradient(460px circle at ${x}px ${y}px, rgba(45,212,191,0.13), transparent 62%)`
  );

  const handleMove = (e) => {
    if (reduceMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    px.set(e.clientX - rect.left);
    py.set(e.clientY - rect.top);
    nx.set((e.clientX - rect.left) / rect.width - 0.5);
    ny.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleLeave = () => {
    nx.set(0);
    ny.set(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      style={{ perspective: 1200 }}
    >
      <motion.div
        data-cursor-hot
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        style={{
          rotateX: reduceMotion ? 0 : rotateX,
          rotateY: reduceMotion ? 0 : rotateY,
          transformStyle: "preserve-3d",
        }}
        whileHover={{ y: -6 }}
        transition={{ type: "spring", stiffness: 200, damping: 20 }}
        className="group relative overflow-hidden rounded-2xl border border-white/8 bg-white/[0.02] p-8 transition-colors hover:border-accent/50 sm:p-10"
      >
        <div style={{ transform: "translateZ(40px)" }}>
          <div className="flex flex-wrap items-center gap-3">
            <h3 className="font-display text-xl font-semibold text-paper sm:text-2xl">
              {item.title}
            </h3>
            <span className="font-mono text-xs text-mute">{item.year}</span>
            {item.status && (
              <span className="rounded-full border border-accent/30 bg-accent/10 px-2.5 py-0.5 font-mono text-[0.68rem] uppercase tracking-wider text-accent-soft">
                {item.status}
              </span>
            )}
          </div>

          {item.stat && (
            <div className="mt-5 inline-flex flex-wrap items-baseline gap-2 rounded-xl border border-accent/30 bg-accent/5 px-4 py-2">
              <span className="font-display text-2xl font-semibold text-accent-soft sm:text-3xl">
                {item.stat.value}
              </span>
              <span className="text-sm text-mute">{item.stat.label}</span>
            </div>
          )}

          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-3">
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-mute">The problem</p>
              <p className="mt-2 text-sm leading-relaxed text-paper/80">{item.problem}</p>
            </div>
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-mute">What I built</p>
              <p className="mt-2 text-sm leading-relaxed text-paper/80">{item.approach}</p>
            </div>
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-mute">The result</p>
              <p className="mt-2 text-sm leading-relaxed text-paper/80">{item.result}</p>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            {item.tags.map((tag) => (
              <span key={tag} className="rounded-full bg-white/5 px-3 py-1 text-xs text-paper/70">
                {tag}
              </span>
            ))}
          </div>
        </div>

        <motion.div
          aria-hidden="true"
          style={{ background: spotlight }}
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        />
      </motion.div>
    </motion.div>
  );
}
