import React, { useState } from "react";

function ImageWithFallback({ alt, fallback = "Preview unavailable", className = "", avifSrcSet, sizes, ...props }) {
  const [failed, setFailed] = useState(false);
  if (failed) return <div className={`image-fallback ${className}`.trim()} role="img" aria-label={`${alt}. ${fallback}`}>{fallback}</div>;
  const image = <img className={className} alt={alt} sizes={sizes} {...props} onError={() => setFailed(true)} />;
  if (!avifSrcSet) return image;
  return (
    <picture>
      <source type="image/avif" srcSet={avifSrcSet} sizes={sizes} />
      {image}
    </picture>
  );
}

export default function ResilientImage(props) {
  return <ImageWithFallback key={props.src} {...props} />;
}
