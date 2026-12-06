import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import useReducedMotion from "../../hooks/useReducedMotionPreference";

function Word({ token, progress, start, end }) {
  const amount = useTransform(progress, [start, end], [0, 100]);
  const reduced = useReducedMotion();
  return (
    <motion.span
      className={token.accent ? "scroll-word is-accent" : "scroll-word"}
      style={reduced ? undefined : { "--word-color": amount }}
    >
      {token.word}
    </motion.span>
  );
}

export default function ScrollText({ parts, as: Tag = "p", className = "", ...props }) {
  const target = useRef(null);
  const { scrollYProgress } = useScroll({ target, offset: ["start 86%", "end 45%"] });
  const words = parts.flatMap(({ text, accent }) => text.split(/\s+/).map((word) => ({ word, accent })));
  const portion = 0.82 / Math.max(words.length, 1);

  return (
    <Tag ref={target} className={className} {...props}>
      {words.map((token, index) => (
        <React.Fragment key={index}>
          {index > 0 && " "}
          <Word token={token} progress={scrollYProgress} start={index * portion} end={index * portion + 0.18} />
        </React.Fragment>
      ))}
    </Tag>
  );
}
