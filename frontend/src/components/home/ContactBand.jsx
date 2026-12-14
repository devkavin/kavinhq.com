import React from "react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import Reveal from "../motion/Reveal";
import BorderBeam from "../motion/BorderBeam";

export default function ContactBand() {
  return (
    <section className="ui-shell" aria-labelledby="home-contact-heading">
      <Reveal className="studio-contact">
        <h2 id="home-contact-heading">Have a project in mind?</h2>
        <Link className="button button-primary contact-cta has-border-beam" to="/contact">
          Start a project
          <span className="contact-cta-arrow" aria-hidden="true"><ArrowRight size={17} /></span>
          <BorderBeam />
        </Link>
      </Reveal>
    </section>
  );
}
