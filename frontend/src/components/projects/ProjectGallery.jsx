import React from "react";
import ProjectPreview from "../media/ProjectPreview";
import Reveal from "../motion/Reveal";

const desktopWidths = ["55vw", "39vw", "94vw"];

export default function ProjectGallery({ images, title }) {
  return (
    <div className="case-gallery">
      {images.map((image, index) => {
        const column = index % desktopWidths.length;
        return (
          <Reveal key={image} className={`gallery-item gallery-span-${column}`}>
            <div data-testid={`gallery-image-${index + 1}`}>
              <ProjectPreview src={image} sizes={`(max-width: 720px) 94vw, ${desktopWidths[column]}`} alt={`${title} detail ${index + 1}`} loading="lazy" decoding="async" />
            </div>
          </Reveal>
        );
      })}
    </div>
  );
}
