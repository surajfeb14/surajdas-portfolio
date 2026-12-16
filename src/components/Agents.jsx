import { motion } from "framer-motion";
import { agents } from "../data/content";
import CaseStudyCard from "./CaseStudyCard";

export default function Agents() {
  return (
    <section id="agents" className="relative px-6 py-28">
      <div className="mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <h2 className="font-display text-3xl font-semibold text-paper sm:text-4xl">AI agents</h2>
          <p className="mt-4 max-w-lg text-pretty text-[0.95rem] leading-[1.75] text-paper/65">
            Retrieval and automation agents built for the team&apos;s reporting and delivery
            workflows — shipped into production, not demos.
          </p>
        </motion.div>

        <div className="flex flex-col gap-8">
          {agents.map((agent, i) => (
            <CaseStudyCard key={agent.title} item={agent} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
