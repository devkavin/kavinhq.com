import React, { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { ArrowLeft, ArrowRight, BookOpen, CalendarDays, Timer } from "lucide-react";
import { Link } from "react-router-dom";
import { apiRequest } from "../../lib/api";
import useReducedMotion from "../../hooks/useReducedMotionPreference";
import ProjectPreview from "../media/ProjectPreview";
import Reveal from "../motion/Reveal";

function WorkHeading({ children }) {
  return (
    <div className="ui-section-heading">
      <h2 id="selected-work-heading">Selected work</h2>
      <div className="work-heading-actions">
        <Link className="ui-link" to="/portfolio" data-testid="home-view-all">
          View all work <ArrowRight size={17} aria-hidden="true" />
        </Link>
        {children}
      </div>
    </div>
  );
}

function ProjectCarousel({ projects }) {
  const [active, setActive] = useState(0);
  const trackRef = useRef(null);
  const loadPreviews = useInView(trackRef, { once: true, margin: "180px 0px" });
  const reduced = useReducedMotion();
  const project = projects[active];

  const goTo = (index) => {
    const track = trackRef.current;
    const slide = track.children[index];
    if (!slide) return;
    setActive(index);
    track.scrollTo?.({
      left: slide.offsetLeft + (slide.offsetWidth - track.clientWidth) / 2,
      behavior: reduced ? "instant" : "smooth",
    });
  };

  const onScroll = (event) => {
    const track = event.currentTarget;
    const center = track.scrollLeft + track.clientWidth / 2;
    let closest = 0;
    let distance = Infinity;
    Array.from(track.children).forEach((slide, index) => {
      const gap = Math.abs(slide.offsetLeft + slide.offsetWidth / 2 - center);
      if (gap < distance) {
        closest = index;
        distance = gap;
      }
    });
    setActive(closest);
  };

  const onKeyDown = (event) => {
    if (event.target !== event.currentTarget) return;
    const last = projects.length - 1;
    const destinations = { ArrowLeft: Math.max(0, active - 1), ArrowRight: Math.min(last, active + 1), Home: 0, End: last };
    if (!Object.hasOwn(destinations, event.key)) return;
    event.preventDefault();
    goTo(destinations[event.key]);
  };

  return (
    <section className="work-carousel" aria-label="Featured projects" aria-roledescription="carousel">
      <WorkHeading>
        {projects.length > 1 && (
          <div className="work-controls">
            <button type="button" className="ui-icon-button" aria-label="Previous project" aria-disabled={active === 0} onClick={() => goTo(active - 1)}><ArrowLeft size={18} aria-hidden="true" /></button>
            <span className="ui-label">{active + 1} / {projects.length}</span>
            <button type="button" className="ui-icon-button" aria-label="Next project" aria-disabled={active === projects.length - 1} onClick={() => goTo(active + 1)}><ArrowRight size={18} aria-hidden="true" /></button>
          </div>
        )}
      </WorkHeading>
      <ol ref={trackRef} className="work-track" role="list" aria-label="Project slides" tabIndex={projects.length > 1 ? 0 : undefined} onScroll={onScroll} onKeyDown={onKeyDown}>
        {projects.map((item, index) => (
          <li key={item.slug} className="work-slide" data-current={index === active}>
            <Link to={`/portfolio/${item.slug}`} aria-label={`Open ${item.title} case study`} data-testid={`featured-project-${item.slug}`}>
              {loadPreviews && <ProjectPreview src={item.image_url} sizes="(max-width: 620px) 80vw, (max-width: 1334px) 70vw, 940px" alt={`${item.title} website preview`} loading="lazy" decoding="async" />}
            </Link>
          </li>
        ))}
      </ol>
      <div className="work-caption">
        <div className="work-project-copy" aria-live="polite" aria-atomic="true">
          <p className="ui-label">{project.category} · {project.year}</p>
          <h3>{project.title}</h3>
          <p>{project.description}</p>
          <Link className="ui-link" to={`/portfolio/${project.slug}`}>
            View case study <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}

const sylloFeatures = [
  [CalendarDays, "Plan your week", "See classes, assignments, and deadlines in one view so it’s easier to decide what needs attention."],
  [BookOpen, "Study in one place", "Keep notes, subjects, timetables, and revision together in a focused academic workspace."],
  [Timer, "Make time to focus", "Build short focus sessions into the same routine as your classes and coursework."],
];

function SylloFeature({ project }) {
  const image = useRef(null);
  const loadPreview = useInView(image, { once: true, margin: "180px 0px" });
  return (
    <section className="feature-story ui-shell" aria-labelledby="featured-build">
      <div className="feature-sticky">
        <p className="ui-label">Inside the build</p>
        <h2 id="featured-build">A calmer way to study.</h2>
        <div className="feature-image" ref={image}>
          {loadPreview && <ProjectPreview src={project.image_url} sizes="(max-width: 900px) min(90vw, 608px), 520px" alt={`${project.title} on three overlapping browser screens`} loading="lazy" decoding="async" />}
        </div>
        <Link className="ui-link" to={`/portfolio/${project.slug}`}>
          Explore the Syllo case study <ArrowRight size={17} aria-hidden="true" />
        </Link>
      </div>
      <ol className="feature-details">
        {sylloFeatures.map(([Icon, title, description]) => (
          <li key={title}>
            <Reveal className="feature-point">
              <span className="feature-icon"><Icon size={21} aria-hidden="true" /></span>
              <h3>{title}</h3>
              <p>{description}</p>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}

export default function SelectedWork() {
  const [projects, setProjects] = useState([]);
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    const controller = new AbortController();
    apiRequest("/api/projects?featured=true", { signal: controller.signal })
      .then((items) => {
        if (controller.signal.aborted) return;
        setProjects(items);
        setStatus("ready");
      })
      .catch(() => {
        if (!controller.signal.aborted) setStatus("unavailable");
      });
    return () => controller.abort();
  }, []);

  const syllo = projects.find((project) => project.slug === "syllo-study-workspace");

  return (
    <>
      <section className="selected-work ui-shell ui-section" id="selected-work" aria-labelledby="selected-work-heading" tabIndex={-1}>
        {projects.length > 0 ? <ProjectCarousel projects={projects} /> : <WorkHeading />}
        {status === "loading" && <p className="work-status" role="status">Loading featured work…</p>}
        {status === "unavailable" && <p className="work-status" role="status">Featured projects are taking a moment. You can still visit the portfolio.</p>}
        {status === "ready" && !projects.length && <p className="work-status">Explore the portfolio for the latest work.</p>}
      </section>
      {syllo && <SylloFeature project={syllo} />}
    </>
  );
}
