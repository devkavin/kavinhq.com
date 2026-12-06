import React from "react";
import { ArrowRight, ArrowUp, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import Logo from "../brand/Logo";
import RouteLine from "../motion/RouteLine";
import { useSettings } from "../../context/SettingsContext";
import { buildWhatsAppUrl } from "../../lib/whatsapp";

export default function Footer() {
  const settings = useSettings();

  return (
    <footer className="studio-footer">
      <div className="ui-shell">
        <div className="studio-footer-grid">
          <div>
            <Link to="/" aria-label="KAVINHQ home"><Logo /></Link>
            <p>Independent web design and engineering.</p>
          </div>
          <nav aria-label="Explore KAVINHQ">
            <h2>Explore</h2>
            <Link className="ui-link" to="/portfolio" data-testid="footer-portfolio">Portfolio <ArrowRight size={15} aria-hidden="true" /></Link>
            <Link className="ui-link" to="/services">Services <ArrowRight size={15} aria-hidden="true" /></Link>
            <Link className="ui-link" to="/about" data-testid="footer-about">About <ArrowRight size={15} aria-hidden="true" /></Link>
          </nav>
          <nav aria-label="Get in touch">
            <h2>Get in touch</h2>
            <Link className="ui-link" to="/contact" data-testid="footer-contact">Contact <ArrowRight size={15} aria-hidden="true" /></Link>
            <a className="ui-link" href={buildWhatsAppUrl(settings.whatsapp_number, settings.whatsapp_message)} target="_blank" rel="noreferrer">
              WhatsApp <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </nav>
        </div>
        <div className="studio-footer-bottom">
          <small>© {new Date().getFullYear()} KAVINHQ</small>
          <RouteLine offset={["start end", "start 97%"]} />
          <button className="ui-link" type="button" onClick={() => window.dispatchEvent(new Event("kavinhq:scroll-top"))} data-testid="footer-back-to-top">
            Back to top <ArrowUp size={16} aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
