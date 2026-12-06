import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import useReducedMotion from "../../hooks/useReducedMotionPreference";

export default function RouteLine({ offset = ["start 94%", "start 48%"] }) {
  const target = useRef(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target, offset });
  const markerPosition = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <span className="ui-route" ref={target} aria-hidden="true">
      <span className="ui-route-track">
        <motion.span className="ui-route-fill" style={{ scaleX: reduced ? 1 : scrollYProgress }} />
        <motion.span className="ui-route-marker" style={{ left: reduced ? "100%" : markerPosition }} />
      </span>
    </span>
  );
}
