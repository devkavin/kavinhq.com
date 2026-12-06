import React from "react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import PageTransition from "../components/layout/PageTransition";
import Seo from "../components/layout/Seo";
import Reveal from "../components/motion/Reveal";
import ServiceDiagram from "../components/home/ServiceDiagram";
import { services } from "../data/services";

export default function ServicesPage() {
  return (
    <PageTransition>
      <Seo title="Services" description="Landing pages, stores, business sites, custom applications, design, fixes and managed hosting from KAVINHQ." />
      <main className="services-page page-shell" id="main">
        <header className="page-hero">
          <span className="eyebrow">Services</span>
          <h1>Everything your site needs. <br /><span className="text-gradient">One roof.</span></h1>
          <p>From the first layout to the production server, you work directly with the person building your website.</p>
        </header>
        <section className="service-detail-grid" aria-label="Services">
          {services.map((service, index) => (
            <Reveal key={service.id}>
              <article className="service-detail studio-service-card" id={service.id} data-testid={`service-detail-${index + 1}`} tabIndex={-1}>
                <h2>{service.title}</h2>
                <ServiceDiagram service={service.id} />
                <p>{service.description}</p>
                <Link className="ui-link" to="/contact" data-testid={`service-enquire-${index + 1}`}>
                  Discuss this service <ArrowRight size={17} aria-hidden="true" />
                </Link>
              </article>
            </Reveal>
          ))}
        </section>
        <section className="service-closing glass">
          <div><h2>Let’s find the right scope.</h2><p>Tell me what you want to launch, improve, or repair.</p></div>
          <Link className="button button-primary" to="/contact" data-testid="services-contact">
            Start a project <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </section>
      </main>
    </PageTransition>
  );
}
