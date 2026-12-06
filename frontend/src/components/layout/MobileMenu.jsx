import React, { useRef } from "react";
import { motion } from "framer-motion";
import { X } from "lucide-react";
import { NavLink } from "react-router-dom";
import useFocusTrap from "../../hooks/useFocusTrap";
import useReducedMotion from "../../hooks/useReducedMotionPreference";

export default function MobileMenu({ links, onClose, returnFocusRef }) {
  const menuRef = useRef(null);
  const reduced = useReducedMotion();
  useFocusTrap(menuRef, onClose, returnFocusRef);

  return (
    <motion.div
      ref={menuRef}
      className="mobile-menu"
      data-testid="mobile-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation"
      tabIndex={-1}
      initial={reduced ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: reduced ? 0 : 0.2 }}
    >
      <button type="button" onClick={onClose} data-testid="mobile-menu-close" aria-label="Close menu"><X aria-hidden="true" /></button>
      <div className="mobile-menu-inner">
        <nav aria-label="Mobile navigation">
          {links.map(([to, label]) => (
            <NavLink key={to} to={to} onClick={onClose} data-testid={`mobile-link-${label.toLowerCase()}`}>{label}</NavLink>
          ))}
        </nav>
      </div>
    </motion.div>
  );
}
