import { useEffect, useRef, useState } from "react";
import { animate, motion, useInView, useReducedMotion } from "framer-motion";
import { stats } from "../data/content";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
};

function CountUp({ value, prefix = "", suffix = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const reduceMotion = useReducedMotion();
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return undefined;
    if (reduceMotion) {
      setDisplay(value);
      return undefined;
    }
    const controls = animate(0, value, {
      duration: 1.6,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setDisplay(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, value, reduceMotion]);

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {display}
      {suffix}
    </span>
  );
}

export default function StatsStrip() {
  return (
    <section className="relative px-6 py-4">
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-40px" }}
        className="mx-auto grid max-w-4xl grid-cols-2 gap-x-6 gap-y-9 border-y border-white/8 py-10 sm:grid-cols-4"
      >
        {stats.map((s) => (
          <motion.div key={s.label} variants={item}>
            <p
              className={`font-display font-semibold text-paper ${
                s.text ? "text-2xl" : "text-3xl"
              }`}
            >
              {s.text ? s.text : <CountUp value={s.value} prefix={s.prefix} suffix={s.suffix} />}
            </p>
            <p className="mt-2 text-sm leading-snug text-mute">{s.label}</p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
