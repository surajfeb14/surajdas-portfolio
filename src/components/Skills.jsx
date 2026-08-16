import { motion } from "framer-motion";
import { skillGroups } from "../data/content";

const groupVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
};

export default function Skills() {
  return (
    <section id="skills" className="relative px-6 py-28">
      <div className="mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <p className="font-mono text-sm tracking-wide text-accent-soft">04 — Core Competencies</p>
          <h2 className="mt-3 font-display text-3xl font-semibold text-paper sm:text-4xl">
            Skills &amp; Tools
          </h2>
        </motion.div>

        <motion.div
          variants={groupVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 gap-6 sm:grid-cols-2"
        >
          {skillGroups.map((group) => (
            <motion.div
              key={group.label}
              variants={cardVariants}
              whileHover={{ y: -4, borderColor: "rgba(124,92,255,0.5)" }}
              className="rounded-2xl border border-white/8 bg-white/[0.02] p-6 transition-colors"
            >
              <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-accent-soft">
                {group.label}
              </h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-sm text-paper/85"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
