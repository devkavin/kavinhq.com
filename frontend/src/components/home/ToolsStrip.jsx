import React, { useLayoutEffect, useRef, useState } from "react";
import { motion, useScroll } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import useReducedMotion from "../../hooks/useReducedMotionPreference";

const tools = ["React", "TypeScript", "Tailwind CSS", "FastAPI", "Node.js", "PostgreSQL", "Docker", "Coolify"];

function ToolsHeading() {
  const target = useRef(null);
  const [width, setWidth] = useState(320);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target, offset: ["start 94%", "start 48%"] });

  useLayoutEffect(() => {
    const element = target.current;
    const measure = () => setWidth(element.clientWidth || 320);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const center = width / 2;
  const route = `M 5 32 H ${center - 112}
    C ${center - 92} 32 ${center - 95} 7 ${center - 68} 7
    H ${center + 68}
    C ${center + 95} 7 ${center + 92} 32 ${center + 112} 32
    H ${width - 5}`;

  return (
    <div className="tool-strip-heading" ref={target}>
      <svg className="tool-heading-route" viewBox={`0 0 ${width} 44`} aria-hidden="true" focusable="false">
        <path className="tool-route-dots" d={route} />
        {reduced ? (
          <path className="tool-route-fill" d={route} />
        ) : (
          <motion.path className="tool-route-fill" d={route} style={{ pathLength: scrollYProgress }} />
        )}
        <circle cx="5" cy="32" r="3" /><circle cx={width - 5} cy="32" r="3" />
      </svg>
      <h2 className="ui-label" id="tool-strip-heading">Tools I work with</h2>
    </div>
  );
}

export default function ToolsStrip() {
  const track = useRef(null);
  const reduced = useReducedMotion();
  const [edges, setEdges] = useState({ start: true, end: false });

  const readEdges = () => {
    const element = track.current;
    if (!element) return;
    const start = element.scrollLeft < 2;
    const end = element.scrollWidth - element.clientWidth - element.scrollLeft < 2;
    setEdges((previous) => previous.start === start && previous.end === end ? previous : { start, end });
  };

  useLayoutEffect(() => {
    const observer = new ResizeObserver(readEdges);
    observer.observe(track.current);
    readEdges();
    return () => observer.disconnect();
  }, []);

  const move = (direction) => {
    const element = track.current;
    const start = element.firstElementChild.offsetLeft;
    const end = Math.max(0, element.scrollWidth - element.clientWidth);
    const positions = Array.from(element.children, (item) => Math.min(end, item.offsetLeft - start));
    const left = direction < 0
      ? positions.findLast((position) => position < element.scrollLeft - 2) ?? 0
      : positions.find((position) => position > element.scrollLeft + 2) ?? end;
    element.scrollTo({ left, behavior: reduced ? "instant" : "smooth" });
  };

  return (
    <section className="tool-strip ui-shell" aria-labelledby="tool-strip-heading">
      <ToolsHeading />
      <div className="tool-carousel">
        <button className="ui-icon-button" type="button" aria-label="Previous tools" aria-disabled={edges.start} onClick={() => move(-1)}><ArrowLeft size={17} aria-hidden="true" /></button>
        <ul
          className="tool-list"
          role="list"
          aria-label="Technology stack"
          tabIndex={0}
          ref={track}
          data-lenis-prevent-horizontal
          onScroll={readEdges}
          onKeyDown={(event) => {
            if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
            event.preventDefault();
            move(event.key === "ArrowLeft" ? -1 : 1);
          }}
        >
          {tools.map((tool) => <li key={tool}>{tool}</li>)}
        </ul>
        <button className="ui-icon-button" type="button" aria-label="Next tools" aria-disabled={edges.end} onClick={() => move(1)}><ArrowRight size={17} aria-hidden="true" /></button>
      </div>
    </section>
  );
}
