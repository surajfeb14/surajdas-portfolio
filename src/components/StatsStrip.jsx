import { useEffect, useRef, useState } from "react";
import { animate, motion, useReducedMotion } from "framer-motion";
import { stats } from "../data/content";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
};

// Counts up once the number scrolls into view.
//
// This deliberately uses a plain IntersectionObserver rather than framer-motion's
// useInView: that hook silently never reported the first stat as visible, so it
// sat at 0 forever while its siblings animated. A raw observer is predictable,
// and the timeout below guarantees a number is shown even if the observer never
// fires — a stat stuck at zero is far worse than one that skips its animation.
function CountUp({ value, prefix = "", suffix = "" }) {
  const ref = useRef(null);
  const hasRun = useRef(false);
  const reduceMotion = useReducedMotion();
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    let controls;

    const run = () => {
      if (hasRun.current) return;
      hasRun.current = true;
      if (reduceMotion) {
        setDisplay(value);
        return;
      }
      controls = animate(0, value, {
        duration: 1.6,
        ease: [0.16, 1, 0.3, 1],
        onUpdate: (v) => setDisplay(Math.round(v)),
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          run();
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(el);

    // Safety net: if the observer hasn't fired but the element is on screen,
    // show the number anyway.
    const fallback = window.setTimeout(() => {
      const r = el.getBoundingClientRect();
      if (r.top < window.innerHeight && r.bottom > 0) run();
    }, 1500);

    return () => {
      observer.disconnect();
      window.clearTimeout(fallback);
      if (controls) controls.stop();
    };
  }, [value, reduceMotion]);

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
