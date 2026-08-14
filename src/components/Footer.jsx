import { motion } from "framer-motion";
import { FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import { profile } from "../data/content";

export default function Footer() {
  return (
    <footer className="relative border-t border-white/8 px-6 py-14">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.6 }}
        className="mx-auto flex max-w-4xl flex-col items-start justify-between gap-8 sm:flex-row sm:items-center"
      >
        <div>
          <p className="font-display text-lg font-semibold text-paper">
            Let&apos;s build something reliable.
          </p>
          <p className="mt-1 text-sm text-mute">
            Based in {profile.location} · Open to interesting problems.
          </p>
        </div>

        <div className="flex items-center gap-5">
          <a
            href={`mailto:${profile.email}`}
            className="flex items-center gap-2 text-sm text-paper/80 transition-colors hover:text-accent"
          >
            <FiMail size={16} />
            {profile.email}
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="text-mute transition-colors hover:text-paper"
          >
            <FiGithub size={18} />
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="text-mute transition-colors hover:text-paper"
          >
            <FiLinkedin size={18} />
          </a>
        </div>
      </motion.div>

      <p className="mx-auto mt-10 max-w-4xl text-xs text-mute/70">
        © {new Date().getFullYear()} {profile.name}. Built with React, Tailwind &amp; Framer Motion.
      </p>
    </footer>
  );
}
