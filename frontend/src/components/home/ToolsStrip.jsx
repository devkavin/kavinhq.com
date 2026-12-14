import React, { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import useReducedMotion from "../../hooks/useReducedMotionPreference";

const tools = [
  "Figma", "React", "Next.js", "TypeScript", "Tailwind CSS", "Vite", "Framer Motion", "Node.js",
  "Python", "FastAPI", "PostgreSQL", "MySQL", "SQLAlchemy", "Nginx", "Docker", "Coolify",
];
const pixelsPerSecond = 28;

function ToolsHeading() {
  const target = useRef(null);
  const [width, setWidth] = useState(320);
  const reduced = useReducedMotion();
  const gradient = useId();
  const { scrollYProgress } = useScroll({ target, offset: ["start 94%", "start 48%"] });
  const tipOffset = useTransform(scrollYProgress, [0, 1], [0, -1]);
  const tipOpacity = useTransform(scrollYProgress, [0, 0.025, 0.975, 1], [0, 1, 1, 0]);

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
        <defs>
          <linearGradient id={gradient} x1="0%" x2="100%">
            <stop offset="0%" stopColor="var(--accent)" />
            <stop offset="70%" stopColor="#168e87" />
            <stop offset="100%" stopColor="var(--accent)" />
          </linearGradient>
        </defs>
        <path className="tool-route-dots" d={route} />
        {reduced ? (
          <path className="tool-route-fill" d={route} />
        ) : (
          <>
            <motion.path className="tool-route-fill" d={route} stroke={`url(#${gradient})`} style={{ pathLength: scrollYProgress }} />
            <motion.path className="tool-route-tip" d={route} pathLength="1" strokeDasharray="0.001 1" style={{ strokeDashoffset: tipOffset, opacity: tipOpacity }} />
          </>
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
  const [hovered, setHovered] = useState(false);
  const [stopped, setStopped] = useState(false);

  useEffect(() => {
    if (reduced || hovered || stopped) return;

    const element = track.current;
    const [original, repeat] = element.children;
    let cycleWidth = 0;
    let frame;
    let previousTime;
    let position;

    const measure = () => {
      cycleWidth = repeat.getBoundingClientRect().left - original.getBoundingClientRect().left;
    };

    const advance = (time) => {
      if (previousTime !== undefined && cycleWidth > 0) {
        const elapsed = Math.min(time - previousTime, 64) / 1000;
        position = (position + elapsed * pixelsPerSecond) % cycleWidth;
        element.scrollLeft = position;
      }
      previousTime = time;
      frame = requestAnimationFrame(advance);
    };

    const resize = new ResizeObserver(measure);
    measure();
    resize.observe(original);
    resize.observe(element);

    const visibility = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting) {
        previousTime = undefined;
        position = element.scrollLeft;
        frame = requestAnimationFrame(advance);
      }
    });
    visibility.observe(element);

    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      visibility.disconnect();
    };
  }, [hovered, reduced, stopped]);

  return (
    <section className="tool-strip ui-shell" aria-labelledby="tool-strip-heading">
      <ToolsHeading />
      <p id="tool-carousel-instructions" className="sr-only">
        {reduced ? "Use the arrow keys to browse the tools." : "Focusing or touching the row stops automatic scrolling. Use the arrow keys to browse the tools."}
      </p>
      <div className="tool-carousel">
        <div
          className="tool-list"
          role="group"
          aria-label="Tools carousel"
          aria-describedby="tool-carousel-instructions"
          tabIndex={0}
          ref={track}
          onPointerEnter={(event) => setHovered(event.pointerType === "mouse")}
          onPointerLeave={() => setHovered(false)}
          onPointerDown={() => setStopped(true)}
          onFocus={() => setStopped(true)}
        >
          <ul className="tool-run" role="list" aria-label="Technology stack">
            {tools.map((tool) => <li key={tool}>{tool}</li>)}
          </ul>
          {!reduced && (
            <ul className="tool-run" aria-hidden="true">
              {tools.map((tool) => <li key={tool}>{tool}</li>)}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}
