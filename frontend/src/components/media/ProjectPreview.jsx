import React from "react";
import ResilientImage from "./ResilientImage";

const bundledCovers = new Set([
  "/project-media/cake-studio-cover.png",
  "/project-media/pennywise-cover.png",
  "/project-media/syllo-cover.png",
]);

const bundledDetails = new Set([
  "/project-media/cake-studio-home.png",
  "/project-media/pennywise-home.png",
  "/project-media/pennywise-pricing.png",
  "/project-media/pennywise-register.png",
  "/project-media/syllo-home.png",
  "/project-media/syllo-login.png",
  "/project-media/syllo-pricing.png",
]);

const avifImages = new Set([...bundledCovers, "/project-media/cake-studio-home.png"]);

export default function ProjectPreview({ src, sizes, ...props }) {
  const localPath = src?.replace(/^https?:\/\/(?:www\.)?kavinhq\.com(?=\/)/i, "");
  const isCover = bundledCovers.has(localPath);
  if (!isCover && !bundledDetails.has(localPath)) return <ResilientImage src={src} {...props} />;

  const base = localPath.slice(0, -4);
  const widths = isCover ? [360, 576, 768, 960, 1152, 1440] : [720, 1440];
  const srcSet = (format) => widths.map((width) => `${base}-${width}.${format} ${width}w`).join(", ");
  return (
    <ResilientImage
      src={`${base}-1440.webp`}
      srcSet={srcSet("webp")}
      avifSrcSet={avifImages.has(localPath) ? srcSet("avif") : undefined}
      sizes={sizes}
      width={1440}
      height={1080}
      {...props}
    />
  );
}
