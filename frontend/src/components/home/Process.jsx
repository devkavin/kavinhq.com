import React, { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { ClipboardList, Code2, PanelsTopLeft, Rocket } from "lucide-react";
import { Link } from "react-router-dom";
import Reveal from "../motion/Reveal";
import BorderBeam from "../motion/BorderBeam";

const steps = [
  { id: "discover", title: "Discover", description: "We define who the site is for, what it needs to do, and how we’ll know it works.", outcome: "A clear project brief", Icon: ClipboardList },
  { id: "design", title: "Design", description: "I turn the brief into a visual direction you can review and refine before development.", outcome: "A design you can review", Icon: PanelsTopLeft },
  { id: "build", title: "Build", description: "I build and test the approved design on phones and desktops, with performance and accessibility in mind.", outcome: "A working site you can test", Icon: Code2 },
  { id: "launch", title: "Launch & Host", description: "I deploy the site, connect the essentials, and walk you through access and ongoing care.", outcome: "A live website you own", Icon: Rocket },
];

export default function Process() {
  const cards = useRef(null);
  const visible = useInView(cards);
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (!visible) return;
    const stack = cards.current;
    const steps = Array.from(stack.children);
    let frame = 0;
    const update = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const readingLine = Math.min(300, window.innerHeight * 0.34);
        const readingPosition = readingLine - stack.getBoundingClientRect().top;
        const current = steps.findLastIndex((step) => step.offsetTop <= readingPosition);
        setActive(Math.max(0, current));
      });
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [visible]);

  return (
    <section className="studio-process ui-shell ui-section" id="process" aria-labelledby="process-heading">
      <Reveal className="studio-process-heading">
        <p className="ui-label">How I work</p>
        <h2 id="process-heading">Clear steps. No mystery.</h2>
        <p>You’ll know what you’re reviewing and what happens next.</p>
      </Reveal>
      <div className="studio-process-layout">
        <nav className="process-rail" aria-label="Project stages">
          <ol>
            {steps.map(({ id, title }, index) => (
              <li key={id}>
                <Link to={`#process-${id}`} aria-current={index === active ? "step" : undefined}>{title}</Link>
              </li>
            ))}
          </ol>
        </nav>
        <div className="process-cards" ref={cards}>
          {steps.map(({ id, title, description, outcome, Icon }, index) => (
            <Reveal key={id} as="div">
              <article id={`process-${id}`} className="studio-process-card has-border-beam" data-testid={`process-step-${index + 1}`} data-active={active === index} tabIndex={-1}>
                {visible && active === index && <BorderBeam variant="stage" />}
                <div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                  <strong>{outcome}</strong>
                </div>
                <div className="process-graphic" aria-hidden="true"><Icon size={54} strokeWidth={1.25} /></div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
