import { motion } from "framer-motion";
import { projects } from "../data/content";
import CaseStudyCard from "./CaseStudyCard";

export default function Projects() {
  return (
    <section id="projects" className="relative px-6 py-28">
      <div className="mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <h2 className="font-display text-3xl font-semibold text-paper sm:text-4xl">Projects</h2>
        </motion.div>

        <div className="flex flex-col gap-8">
          {projects.map((project, i) => (
            <CaseStudyCard key={project.title} item={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
