import React, { useState } from "react";
import { Pause, Play } from "lucide-react";
import Marquee from "../motion/Marquee";
import RouteLine from "../motion/RouteLine";
import useReducedMotion from "../../hooks/useReducedMotionPreference";

const tools = ["React", "TypeScript", "Tailwind CSS", "FastAPI", "Node.js", "PostgreSQL", "Docker", "Coolify"];

export default function ServiceMarquee() {
  const [paused, setPaused] = useState(false);
  const reduced = useReducedMotion();

  return (
    <section className="tool-strip ui-shell" aria-labelledby="tool-strip-heading">
      <div className="tool-strip-heading">
        <RouteLine />
        <h2 className="ui-label" id="tool-strip-heading">Tools I work with</h2>
        <RouteLine />
        {!reduced && (
          <button className="ui-icon-button" type="button" aria-label={paused ? "Play the tools ticker" : "Pause the tools ticker"} onClick={() => setPaused(!paused)}>
            {paused ? <Play size={15} aria-hidden="true" /> : <Pause size={15} aria-hidden="true" />}
          </button>
        )}
      </div>
      <Marquee items={tools} className={paused ? "tool-marquee is-paused" : "tool-marquee"} />
    </section>
  );
}
