import React, { useId } from "react";

export default function GooeyGroup({ className, children }) {
  const id = useId();

  return (
    <>
      <defs>
        <filter id={id} x="-35%" y="-45%" width="170%" height="190%" colorInterpolationFilters="sRGB">
          <feGaussianBlur in="SourceGraphic" stdDeviation="2.4" />
          <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 17 -7" />
        </filter>
      </defs>
      <g className={className} filter={`url(#${id})`} stroke="none">{children}</g>
    </>
  );
}
