import { motion } from "framer-motion";
import { principles } from "../data/content";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

const card = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
};

export default function Principles() {
  return (
    <section id="approach" className="relative px-6 py-28">
      <div className="mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <p className="font-mono text-sm tracking-wide text-accent-soft">05 — How I Work</p>
          <h2 className="mt-3 font-display text-3xl font-semibold text-paper sm:text-4xl">
            Beyond the code
          </h2>
          <p className="mt-4 max-w-lg text-pretty text-[0.95rem] leading-[1.75] text-paper/65">
            The themes that come up most consistently in three years of performance reviews.
          </p>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 gap-6 sm:grid-cols-2"
        >
          {principles.map((p, i) => (
            <motion.div
              key={p.title}
              variants={card}
              whileHover={{ y: -4, borderColor: "rgba(124,92,255,0.5)" }}
              className="rounded-2xl border border-white/8 bg-white/[0.02] p-7 transition-colors sm:p-8"
            >
              <span className="font-mono text-xs text-accent-soft">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-3 text-balance font-display text-xl font-semibold leading-snug tracking-tight text-paper">
                {p.title}
              </h3>
              <p className="mt-3.5 text-pretty text-[0.95rem] leading-[1.75] text-paper/65">
                {p.body}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
