import { motion } from "framer-motion";
import { experience } from "../data/content";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15 } },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
};

export default function Experience() {
  return (
    <section id="experience" className="relative px-6 py-28">
      <div className="mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <p className="font-mono text-sm tracking-wide text-accent-soft">02 — Experience</p>
          <h2 className="mt-3 font-display text-3xl font-semibold text-paper sm:text-4xl">
            Where I&apos;ve worked
          </h2>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="relative flex flex-col gap-10 border-l border-white/10 pl-8"
        >
          {experience.map((role) => (
            <motion.div key={role.role + role.period} variants={item} className="relative">
              <span className="absolute -left-[2.35rem] top-1.5 h-3 w-3 rounded-full border-2 border-accent bg-ink" />
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="font-display text-lg font-semibold text-paper sm:text-xl">
                  {role.role}
                </h3>
                <span className="font-mono text-xs text-mute">{role.period}</span>
              </div>
              <p className="mt-1 text-sm text-accent-soft">{role.company}</p>
              <ul className="mt-4 space-y-1.5">
                {role.bullets.map((b) => (
                  <li key={b} className="flex gap-2 text-sm text-mute">
                    <span className="text-accent-soft">→</span>
                    {b}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
