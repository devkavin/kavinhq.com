import React from "react";
import { motion } from "framer-motion";
import { ArrowDown, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import MaskedHeading from "../motion/MaskedHeading";
import useReducedMotion from "../../hooks/useReducedMotionPreference";
import LightRays from "./LightRays";

export default function Hero() {
  const reduced = useReducedMotion();
  const entrance = (delay) => ({
    initial: reduced ? false : { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: reduced ? 0 : 0.58, delay: reduced ? 0 : delay, ease: [0.16, 1, 0.3, 1] },
  });

  return (
    <section className="light-hero" aria-labelledby="home-heading">
      <LightRays />
      <div className="light-hero-copy">
        <motion.p className="ui-label" {...entrance(0.08)}>Independent web developer</motion.p>
        <MaskedHeading id="home-heading" className="light-hero-title" lines={["Websites that demand", "attention."]} />
        <motion.p className="light-hero-description" {...entrance(0.32)}>
          I’m Kavin. I design and build fast websites, e-commerce stores, and custom web apps.
        </motion.p>
        <motion.div className="light-hero-actions" {...entrance(0.42)}>
          <Link className="button button-primary" to="/contact" data-testid="hero-cta-contact">
            Start a project <ArrowRight size={17} aria-hidden="true" />
          </Link>
          <Link className="ui-link" to="/portfolio" data-testid="hero-cta-portfolio">
            Explore my work <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </motion.div>
      </div>
      <Link className="hero-scroll-link" to="#selected-work" aria-label="Scroll to selected work">
        <ArrowDown size={17} aria-hidden="true" />
      </Link>
    </section>
  );
}
