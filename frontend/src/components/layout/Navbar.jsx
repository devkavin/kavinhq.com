import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { ArrowRight, Menu } from "lucide-react";
import { Link, NavLink } from "react-router-dom";
import Logo from "../brand/Logo";
import BorderBeam from "../motion/BorderBeam";
import MobileMenu from "./MobileMenu";

const links = [["/", "Home"], ["/portfolio", "Portfolio"], ["/services", "Services"], ["/about", "About"], ["/contact", "Contact"]];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuButtonRef = useRef(null);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <>
      <header className={`site-nav${scrolled ? " is-scrolled" : ""}`}>
        <Link to="/" data-testid="nav-logo" aria-label="KAVINHQ home"><Logo /></Link>
        <nav className="desktop-nav" aria-label="Primary navigation">
          {links.map(([to, label]) => (
            <NavLink key={to} to={to} data-testid={`nav-link-${label.toLowerCase()}`}>{label}</NavLink>
          ))}
        </nav>
        <Link className="button button-primary nav-cta-wrap has-border-beam" to="/contact" data-testid="nav-start-project">
          Start a project <ArrowRight size={17} aria-hidden="true" />
          <BorderBeam />
        </Link>
        <button ref={menuButtonRef} type="button" className="menu-toggle" aria-label="Open menu" aria-expanded={open} data-testid="nav-mobile-toggle" onClick={() => setOpen(true)}>
          <Menu aria-hidden="true" />
        </button>
      </header>
      <AnimatePresence>
        {open && <MobileMenu links={links} onClose={() => setOpen(false)} returnFocusRef={menuButtonRef} />}
      </AnimatePresence>
    </>
  );
}
