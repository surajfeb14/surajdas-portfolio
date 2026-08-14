import { motion } from "framer-motion";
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

export default function Hero() {
  return (
    <section id="top" className="relative flex min-h-screen flex-col justify-center px-6">
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="mx-auto w-full max-w-4xl"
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
          className="mt-4 font-display text-2xl font-medium text-mute sm:text-3xl"
        >
          {profile.role} · {profile.location}
        </motion.h2>

        <motion.p
          variants={item}
          className="mt-8 max-w-xl text-lg leading-relaxed text-paper/80"
        >
          {profile.tagline}
        </motion.p>

        <motion.p variants={item} className="mt-3 max-w-xl text-base leading-relaxed text-mute">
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
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-mute transition-colors hover:text-accent"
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
