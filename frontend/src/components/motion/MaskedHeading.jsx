import React from "react";
import { motion } from "framer-motion";
import useReducedMotion from "../../hooks/useReducedMotionPreference";

export default function MaskedHeading({ lines, className = "", as = "h1", ...props }) {
  const reduced = useReducedMotion();
  const Tag = as;

  return (
    <Tag className={className} aria-label={lines.join(" ")} {...props}>
      {lines.map((line, index) => (
        <span className="heading-mask" aria-hidden="true" key={line}>
          <motion.span
            initial={reduced ? false : { y: "105%" }}
            animate={{ y: 0 }}
            transition={{ delay: reduced ? 0 : 0.08 + index * 0.1, duration: reduced ? 0 : 0.82, ease: [0.16, 1, 0.3, 1] }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
