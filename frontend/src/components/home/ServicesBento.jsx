import React from "react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { services } from "../../data/services";
import Reveal from "../motion/Reveal";
import ServiceDiagram from "./ServiceDiagram";

export default function ServicesBento() {
  return (
    <section className="ui-shell ui-section studio-services" id="services" aria-labelledby="services-heading">
      <Reveal className="ui-section-heading">
        <div><p className="ui-label">What I build</p><h2 id="services-heading">Websites and apps built around your goals.</h2></div>
        <Link className="ui-link" to="/services">All services <ArrowRight size={17} aria-hidden="true" /></Link>
      </Reveal>
      <div className="studio-service-grid">
        {services.map((service, index) => (
          <Reveal key={service.id} className={index < 2 ? "studio-service-wide" : ""} delay={(index % 3) * 0.055}>
            <Link className="studio-service-card" to={`/services#${service.id}`} data-testid={`service-card-${index + 1}`}>
              <div className="studio-service-heading">
                <h3>{service.title}</h3>
                <span className="ui-icon-button"><ArrowRight size={17} aria-hidden="true" /></span>
              </div>
              <ServiceDiagram service={service.id} />
              <p>{service.description}</p>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
