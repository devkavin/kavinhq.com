import React from "react";
import { ArrowDown, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import ResilientImage from "../media/ResilientImage";

const previewSizes = "(max-width: 760px) min(calc(45vw - 6px), 290px), min(calc(31.28vw - 2px), 420px)";
const previewWidths = [240, 360, 440, 528, 672, 880];

function HeroPreview({ project, alt, priority }) {
  const base = `/project-media/${project}-hero`;
  const candidates = (format) => previewWidths.map((width) => `${base}-${width}.${format} ${width}w`).join(", ");

  return (
    <ResilientImage
      src={`${base}-528.webp`}
      srcSet={candidates("webp")}
      avifSrcSet={candidates("avif")}
      sizes={previewSizes}
      alt={alt}
      width={880}
      height={660}
      fetchpriority={priority}
      decoding="async"
    />
  );
}

function WorkExamples() {
  return (
    <aside className="hero-examples" aria-label="Examples of my work">
      <figure className="hero-example">
        <div className="hero-example-image">
          <HeroPreview project="cake-studio" alt="The Cake Studio website" priority="high" />
        </div>
        <figcaption><span>Business website</span><strong>The Cake Studio</strong></figcaption>
      </figure>
      <figure className="hero-example">
        <div className="hero-example-image">
          <HeroPreview project="pennywise" alt="Pennywise finance app" />
        </div>
        <figcaption><span>Custom web app</span><strong>Pennywise</strong></figcaption>
      </figure>
    </aside>
  );
}

export default function Hero() {
  return (
    <section className="home-hero ui-shell" aria-labelledby="home-heading">
      <div className="home-hero-copy">
        <p className="hero-location ui-label">
          <span>Web design &amp; apps</span><span className="hero-location-dot" aria-hidden="true" /><span>Colombo, Sri Lanka</span>
        </p>
        <h1 id="home-heading" className="home-hero-title">Bring in customers. <br />Simplify daily work.</h1>
        <p className="home-hero-description">
          I’m Kavin. I build websites that make it easy to enquire or buy, and custom apps that replace repetitive work with simpler tools.
        </p>
        <div className="home-hero-actions">
          <Link className="button button-primary" to="/contact" data-testid="hero-cta-contact">
            Discuss your project <ArrowRight size={17} aria-hidden="true" />
          </Link>
          <Link className="ui-link" to="/portfolio" data-testid="hero-cta-portfolio">
            Explore my work <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </div>
      <WorkExamples />
      <Link className="hero-scroll-link" to="#selected-work" aria-label="Scroll to selected work">
        <ArrowDown size={17} aria-hidden="true" />
      </Link>
    </section>
  );
}
