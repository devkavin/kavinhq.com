import React, { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import PageTransition from "../components/layout/PageTransition";
import Seo from "../components/layout/Seo";
import ProjectGrid from "../components/projects/ProjectGrid";
import useReducedMotion from "../hooks/useReducedMotionPreference";
import { apiRequest } from "../lib/api";

const testId = (value) => value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export default function PortfolioPage() {
  const [projects, setProjects] = useState([]);
  const [filter, setFilter] = useState("All");
  const [error, setError] = useState("");
  const reduced = useReducedMotion();
  useEffect(() => {
    apiRequest("/api/projects").then(setProjects).catch((reason) => setError(reason.message));
  }, []);
  const categories = useMemo(() => ["All", ...new Set(projects.map((project) => project.category))], [projects]);
  const filtered = filter === "All" ? projects : projects.filter((project) => project.category === filter);

  return (
    <PageTransition>
      <Seo title="Portfolio" description="Selected websites, stores and custom applications designed and built by KAVINHQ." />
      <main className="portfolio-page page-shell">
        <header className="page-hero">
          <span className="eyebrow">Selected work</span>
          <h1>Work that earns <span className="text-gradient">attention.</span></h1>
          <p>Each project starts with a real business problem and ends with a website built to make the next decision easier.</p>
        </header>
        <div className="filter-row" role="group" aria-label="Filter projects">
          {categories.map((category) => {
            const selected = category === filter;
            return (
              <button key={category} type="button" className={selected ? "active" : ""} aria-pressed={selected} onClick={() => setFilter(category)} data-testid={`portfolio-filter-${testId(category)}`}>
                {category}
                {selected && !reduced && <motion.span aria-hidden="true" layoutId="filter-pill" transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }} />}
              </button>
            );
          })}
        </div>
        {error ? <div className="empty-state"><p>{error}</p></div> : <ProjectGrid projects={filtered} />}
      </main>
    </PageTransition>
  );
}
