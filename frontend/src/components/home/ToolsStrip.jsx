import React, { useEffect, useId, useRef, useState } from "react";
import { useInView } from "framer-motion";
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

  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => {
      if (entry.contentRect.width > 0) setWidth(entry.contentRect.width);
    });
    observer.observe(target.current);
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
            <path className="tool-route-fill" d={route} pathLength="1" stroke={`url(#${gradient})`} />
            <path className="tool-route-tip" d={route} pathLength="1" strokeDasharray="0.001 1" />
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
  const runs = useRef(null);
  const firstRun = useRef(null);
  const reduced = useReducedMotion();
  const visible = useInView(track);
  const [stopped, setStopped] = useState(false);
  const [loopDuration, setLoopDuration] = useState(0);

  useEffect(() => {
    if (reduced || stopped) return;
    const observer = new ResizeObserver(([entry]) => {
      const width = entry.borderBoxSize?.[0]?.inlineSize ?? entry.target.offsetWidth;
      setLoopDuration(width / pixelsPerSecond);
    });
    observer.observe(firstRun.current, { box: "border-box" });
    return () => observer.disconnect();
  }, [reduced, stopped]);

  const stopLoop = () => {
    if (reduced || stopped) return;
    const animation = runs.current.getAnimations?.()[0];
    if (typeof animation?.currentTime === "number" && loopDuration > 0) {
      const distance = (animation.currentTime / 1000 % loopDuration) * pixelsPerSecond;
      animation.cancel();
      track.current.scrollLeft += distance;
    }
    setStopped(true);
  };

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
          onPointerDown={stopLoop}
          onFocus={stopLoop}
          onScroll={stopLoop}
        >
          <div
            className="tool-runs"
            ref={runs}
            data-looping={!reduced && !stopped && loopDuration > 0}
            data-visible={visible}
            style={{ "--tools-duration": `${loopDuration}s` }}
          >
            <ul className="tool-run" role="list" aria-label="Technology stack" ref={firstRun}>
              {tools.map((tool) => <li key={tool}>{tool}</li>)}
            </ul>
            {!reduced && (
              <ul className="tool-run" aria-hidden="true">
                {tools.map((tool) => <li key={tool}>{tool}</li>)}
              </ul>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
