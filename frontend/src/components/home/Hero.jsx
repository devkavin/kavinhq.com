import React from "react";
import { motion } from "framer-motion";
import { ArrowDown, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import MaskedHeading from "../motion/MaskedHeading";
import useReducedMotion from "../../hooks/useReducedMotionPreference";
import ResilientImage from "../media/ResilientImage";

function WorkExamples() {
  return (
    <aside className="hero-examples" aria-label="Examples of my work">
      <figure className="hero-example">
        <div className="hero-example-image">
          <ResilientImage src="/project-media/cake-studio-hero.jpg" alt="The Cake Studio website" width={880} height={660} fetchpriority="high" decoding="async" />
        </div>
        <figcaption><span>Business website</span><strong>The Cake Studio</strong></figcaption>
      </figure>
      <figure className="hero-example">
        <div className="hero-example-image">
          <ResilientImage src="/project-media/pennywise-hero.jpg" alt="Pennywise finance app" width={880} height={660} decoding="async" />
        </div>
        <figcaption><span>Custom web app</span><strong>Pennywise</strong></figcaption>
      </figure>
    </aside>
  );
}

export default function Hero() {
  const reduced = useReducedMotion();
  const entrance = (delay) => ({
    initial: reduced ? false : { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: reduced ? 0 : 0.58, delay: reduced ? 0 : delay, ease: [0.16, 1, 0.3, 1] },
  });

  return (
    <section className="home-hero ui-shell" aria-labelledby="home-heading">
      <div className="home-hero-copy">
        <motion.p className="hero-location ui-label" {...entrance(0.08)}>
          <span>Web design &amp; apps</span><span className="hero-location-dot" aria-hidden="true" /><span>Colombo, Sri Lanka</span>
        </motion.p>
        <MaskedHeading id="home-heading" className="home-hero-title" lines={["Bring in customers.", "Simplify daily work."]} />
        <motion.p className="home-hero-description" {...entrance(0.32)}>
          I’m Kavin. I build websites that make it easy to enquire or buy, and custom apps that replace repetitive work with simpler tools.
        </motion.p>
        <motion.div className="home-hero-actions" {...entrance(0.42)}>
          <Link className="button button-primary" to="/contact" data-testid="hero-cta-contact">
            Discuss your project <ArrowRight size={17} aria-hidden="true" />
          </Link>
          <Link className="ui-link" to="/portfolio" data-testid="hero-cta-portfolio">
            Explore my work <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </motion.div>
      </div>
      <WorkExamples />
      <Link className="hero-scroll-link" to="#selected-work" aria-label="Scroll to selected work">
        <ArrowDown size={17} aria-hidden="true" />
      </Link>
    </section>
  );
}
