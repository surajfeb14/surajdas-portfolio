import { useRef } from "react";
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import { FiArrowDown, FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import { profile } from "../data/content";
import MagneticButton from "./MagneticButton";

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.09, delayChildren: 0.15 },
  },
};

const item = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
};

// Layered fades that dissolve the photo into the page instead of leaving a
// hard rectangle sitting on top of it.
const FADE_LEFT =
  "linear-gradient(90deg, #0a0a0b 0%, #0a0a0b 14%, rgba(10,10,11,0.9) 32%, rgba(10,10,11,0.55) 52%, rgba(10,10,11,0.14) 76%, rgba(10,10,11,0) 92%)";
const FADE_BOTTOM =
  "linear-gradient(0deg, #0a0a0b 0%, rgba(10,10,11,0.55) 12%, rgba(10,10,11,0) 34%)";
const FADE_TOP = "linear-gradient(180deg, #0a0a0b 0%, rgba(10,10,11,0) 22%)";
const FADE_RIGHT = "linear-gradient(270deg, #0a0a0b 0%, rgba(10,10,11,0) 14%)";
const ACCENT_TINT =
  "linear-gradient(130deg, rgba(124,92,255,0.16) 0%, rgba(124,92,255,0.04) 45%, rgba(124,92,255,0) 70%)";

export default function Hero() {
  const sectionRef = useRef(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const scrollY = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const scrollFade = useTransform(scrollYProgress, [0, 0.85], [1, 0]);

  // Cursor parallax — the photo drifts against the pointer for a sense of depth.
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const driftX = useSpring(useTransform(pointerX, [-0.5, 0.5], [22, -22]), {
    stiffness: 70,
    damping: 20,
  });
  const driftY = useSpring(useTransform(pointerY, [-0.5, 0.5], [16, -16]), {
    stiffness: 70,
    damping: 20,
  });

  const handlePointerMove = (e) => {
    if (reduceMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    pointerX.set((e.clientX - rect.left) / rect.width - 0.5);
    pointerY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  return (
    <section
      ref={sectionRef}
      id="top"
      onMouseMove={handlePointerMove}
      className="portrait-reveal relative flex min-h-screen flex-col justify-center overflow-hidden px-6"
    >
      <motion.div
        style={{ y: reduceMotion ? 0 : scrollY, opacity: scrollFade }}
        className="pointer-events-none absolute inset-y-0 right-0 w-full overflow-hidden lg:w-[47%]"
      >
        <motion.div
          style={{ x: reduceMotion ? 0 : driftX, y: reduceMotion ? 0 : driftY }}
          className="h-full w-full"
        >
          <img
            src="/portrait.webp"
            alt="Suraj Das looking up at the Himalayan skyline in Spiti"
            className="portrait-img h-full w-full scale-[1.12] object-cover object-[52%_38%]"
            loading="eager"
            decoding="async"
          />
        </motion.div>

        <div className="absolute inset-0" style={{ background: ACCENT_TINT, mixBlendMode: "soft-light" }} />
        <div className="absolute inset-0" style={{ background: FADE_LEFT }} />
        <div className="absolute inset-0" style={{ background: FADE_BOTTOM }} />
        <div className="absolute inset-0" style={{ background: FADE_TOP }} />
        <div className="absolute inset-0 hidden lg:block" style={{ background: FADE_RIGHT }} />
        <div className="absolute inset-0 bg-ink/75 lg:hidden" />
      </motion.div>

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 mx-auto w-full max-w-4xl"
      >
        <motion.p
          variants={item}
          className="mb-6 font-mono text-sm tracking-wide text-accent-soft"
        >
          01 — Introduction
        </motion.p>

        <motion.h1
          variants={item}
          className="font-display text-5xl font-semibold leading-[1.05] tracking-tight text-paper sm:text-7xl"
        >
          {profile.name}
        </motion.h1>

        <motion.h2
          variants={item}
          className="mt-4 text-base font-medium tracking-wide text-mute sm:text-lg"
        >
          {profile.role} <span className="text-mute/50">·</span> {profile.location}
        </motion.h2>

        <motion.p
          variants={item}
          className="mt-9 max-w-[37rem] text-balance font-display text-[1.65rem] font-medium leading-[1.28] tracking-tight text-paper sm:text-[2.05rem]"
        >
          {profile.tagline}
        </motion.p>

        <motion.p
          variants={item}
          className="mt-5 max-w-lg text-pretty text-[0.95rem] leading-[1.75] text-paper/65"
        >
          {profile.subTagline}
        </motion.p>

        <motion.div variants={item} className="mt-10 flex flex-wrap items-center gap-4">
          <MagneticButton
            href="#projects"
            className="rounded-full bg-accent px-6 py-3 text-sm font-medium text-white shadow-[0_0_0_1px_rgba(124,92,255,0.4)] hover:shadow-[0_0_30px_rgba(124,92,255,0.45)]"
          >
            See my work
          </MagneticButton>
          <MagneticButton
            href={`mailto:${profile.email}`}
            className="rounded-full border border-white/15 px-6 py-3 text-sm font-medium text-paper hover:border-accent hover:text-accent"
          >
            Get in touch
          </MagneticButton>

          <div className="ml-2 flex items-center gap-4 text-mute">
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="transition-colors hover:text-paper"
            >
              <FiGithub size={20} />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="transition-colors hover:text-paper"
            >
              <FiLinkedin size={20} />
            </a>
            <a
              href={`mailto:${profile.email}`}
              aria-label="Email"
              className="transition-colors hover:text-paper"
            >
              <FiMail size={20} />
            </a>
          </div>
        </motion.div>
      </motion.div>

      <motion.a
        href="#skills"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.8 }}
        aria-label="Scroll down"
        className="absolute bottom-10 left-1/2 z-10 -translate-x-1/2 text-mute transition-colors hover:text-accent"
      >
        <motion.span
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          className="block"
        >
          <FiArrowDown size={18} />
        </motion.span>
      </motion.a>
    </section>
  );
}
