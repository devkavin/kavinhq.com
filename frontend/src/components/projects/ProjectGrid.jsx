import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import useReducedMotion from "../../hooks/useReducedMotionPreference";
import ProjectCard from "./ProjectCard";

export default function ProjectGrid({ projects }) {
  const reduced = useReducedMotion();
  if (!projects.length) return <div className="empty-state"><p>No projects match this filter.</p></div>;

  return (
    <motion.div className="portfolio-grid" layout={!reduced}>
      <AnimatePresence mode={reduced ? "sync" : "popLayout"}>
        {projects.map((project) => (
          <motion.div
            key={project.id}
            layout={!reduced}
            initial={reduced ? false : { opacity: 0, scale: .97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={reduced ? undefined : { opacity: 0, scale: .97 }}
          >
            <ProjectCard project={project} />
          </motion.div>
        ))}
      </AnimatePresence>
    </motion.div>
  );
}
