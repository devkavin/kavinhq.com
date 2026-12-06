import React from "react";
import RouteLine from "../motion/RouteLine";

const tools = ["React", "TypeScript", "Tailwind CSS", "FastAPI", "Node.js", "PostgreSQL", "Docker", "Coolify"];

export default function ToolsStrip() {
  return (
    <section className="tool-strip ui-shell" aria-labelledby="tool-strip-heading">
      <div className="tool-strip-heading">
        <RouteLine />
        <h2 className="ui-label" id="tool-strip-heading">Tools I work with</h2>
        <RouteLine />
      </div>
      <ul className="tool-list" role="list">
        {tools.map((tool) => <li key={tool}>{tool}</li>)}
      </ul>
    </section>
  );
}
