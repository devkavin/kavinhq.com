import React from "react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import Reveal from "../motion/Reveal";

export default function ContactBand() {
  return (
    <section className="ui-shell" aria-labelledby="home-contact-heading">
      <Reveal className="studio-contact">
        <h2 id="home-contact-heading">Have a project in mind?</h2>
        <Link className="button button-primary" to="/contact">
          Start a project <ArrowRight size={17} aria-hidden="true" />
        </Link>
      </Reveal>
    </section>
  );
}
