import React from "react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import ScrollText from "../motion/ScrollText";
import RouteLine from "../motion/RouteLine";

const introduction = [
  { text: "I connect design and engineering so your site feels" },
  { text: "clear, works fast,", accent: true },
  { text: "and is yours to run." },
];

const principles = [
  ["Make it clear.", "Give people the information they need to make the next decision."],
  ["Build for speed.", "Treat performance as part of the design from the first sketch."],
  ["Keep it yours.", "Make the site easy to maintain, host, and take with you."],
];

export function Introduction() {
  return (
    <section className="studio-intro ui-shell ui-section" aria-labelledby="meet-kavin">
      <div><h2 id="meet-kavin" className="ui-label">Meet Kavin</h2><RouteLine /></div>
      <div>
        <ScrollText className="studio-intro-copy" parts={introduction} />
        <Link className="ui-link" to="/about">More about Kavin <ArrowRight size={17} aria-hidden="true" /></Link>
      </div>
    </section>
  );
}

export function Principles() {
  return (
    <section className="studio-principles ui-shell ui-section" aria-labelledby="how-i-think">
      <div className="ui-section-heading"><h2 id="how-i-think">How I think</h2><RouteLine /></div>
      <ol>
        {principles.map(([heading, description], index) => (
          <li key={heading}>
            <ScrollText parts={[{ text: heading, accent: index === 2 }]} as="h3" />
            <p>{description}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
