import React from "react";
import { motion } from "framer-motion";
import useReducedMotion from "../../hooks/useReducedMotionPreference";

export default function PageTransition({ children }) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      initial={reduced ? false : { opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={reduced ? undefined : { opacity: 0, y: -8, transition: { duration: 0.16 } }}
      transition={{ duration: reduced ? 0 : 0.42, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}
