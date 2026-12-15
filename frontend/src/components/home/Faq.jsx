import React, { useState } from "react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import Reveal from "../motion/Reveal";

const questions = [
  ["What affects the cost of a project?", "Scope, content, and integrations shape the estimate. We’ll define what you need before development starts."],
  ["How long does a project take?", "The timeline depends on the size of the site and what needs to be ready for launch. We’ll agree on milestones when we define the scope."],
  ["Can you improve my existing site?", "Yes. I can help with speed, usability, layout, search readiness, or specific technical issues. We’ll start with what needs to improve."],
  ["Do you offer hosting and support?", "Managed hosting is available, including deployment, SSL, backups, and ongoing care. We can agree on what support you need before launch."],
  ["Will I own the website?", "Yes. You receive the website and the access you need to manage it or take it to another host."],
];

export default function Faq() {
  const [open, setOpen] = useState(0);

  return (
    <section className="studio-faq ui-shell ui-section" id="faq" aria-labelledby="faq-heading">
      <Reveal className="faq-heading">
        <h2 id="faq-heading">Frequently asked questions</h2>
        <Link className="ui-link" to="/contact">Ask a question <ArrowRight size={17} aria-hidden="true" /></Link>
      </Reveal>
      <div className="faq-list">
        {questions.map(([question, answer], index) => {
          const expanded = index === open;
          return (
            <div className="faq-item" key={question} data-open={expanded}>
              <h3>
                <button
                  type="button"
                  id={`faq-question-${index}`}
                  aria-expanded={expanded}
                  aria-controls={`faq-answer-${index}`}
                  onClick={() => setOpen(expanded ? null : index)}
                >
                  {question}
                  <span className="ui-icon-button faq-toggle">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true" focusable="false">
                      <path d="M4 8h8" />
                      <path className="faq-toggle-stem" d="M8 4v8" />
                    </svg>
                  </span>
                </button>
              </h3>
              <div className="faq-answer" id={`faq-answer-${index}`} aria-hidden={!expanded}>
                <div><p>{answer}</p></div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
