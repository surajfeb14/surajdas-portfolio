import { motion } from "framer-motion";
import { FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import { profile } from "../data/content";
import MagneticButton from "./MagneticButton";

export default function Footer() {
  return (
    <footer id="contact" className="relative border-t border-white/8 px-6 pb-12 pt-24">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="contact-block mx-auto flex max-w-4xl flex-col items-center gap-4 text-center sm:flex-row sm:items-end sm:gap-12 sm:text-left"
      >
        <div className="relative w-[176px] shrink-0 sm:w-[184px]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-2 bottom-2 top-8 rounded-full bg-accent/25 blur-3xl"
          />
          <div className="contact-photo-mask relative">
            <img
              src="/headshot.webp"
              alt="Suraj Das"
              width="560"
              height="625"
              loading="lazy"
              decoding="async"
              className="contact-photo"
            />
          </div>
        </div>

        <div className="sm:pb-3">
          <p className="font-mono text-sm tracking-wide text-accent-soft">06 — Get in touch</p>
          <h2 className="mt-3 text-balance font-display text-2xl font-semibold leading-snug tracking-tight text-paper sm:text-3xl">
            Let&apos;s build something reliable.
          </h2>
          <p className="mx-auto mt-4 max-w-md text-pretty text-[0.95rem] leading-[1.75] text-paper/65 sm:mx-0">
            Based in {profile.location} — always happy to talk about automation, healthcare
            systems, or an interesting problem you&apos;re stuck on.
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-4 sm:justify-start">
            <MagneticButton
              href={`mailto:${profile.email}`}
              className="rounded-full bg-accent px-6 py-3 text-sm font-medium text-white shadow-[0_0_0_1px_rgba(124,92,255,0.4)] hover:shadow-[0_0_30px_rgba(124,92,255,0.45)]"
            >
              {profile.email}
            </MagneticButton>

            <div className="flex items-center gap-4 text-mute">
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
          </div>
        </div>
      </motion.div>

      <p className="mx-auto mt-16 max-w-4xl border-t border-white/8 pt-6 text-center text-xs text-mute sm:text-left">
        © {new Date().getFullYear()} {profile.name}. Built with React, Tailwind &amp; Framer Motion.
      </p>
    </footer>
  );
}
