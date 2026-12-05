"use client";

import Image from "next/image";
import { useState } from "react";

type ProjectScreenshotProps = {
  src: string;
  alt: string;
  title: string;
};

export default function ProjectScreenshot({
  src,
  alt,
  title,
}: ProjectScreenshotProps) {
  const [unavailable, setUnavailable] = useState(false);

  if (unavailable) {
    return (
      <div className="project-image-placeholder" role="img" aria-label={alt}>
        <span>{title}</span>
      </div>
    );
  }

  return (
    <figure className="project-media">
      <a
        className="project-image-link"
        href={src}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Open full screenshot of ${title} in a new tab`}
      >
        <Image
          className="project-image"
          src={src}
          alt={alt}
          fill
          data-scroll-reveal="media"
          sizes="(max-width: 640px) 100vw, (max-width: 850px) 85vw, 45vw"
          onError={() => setUnavailable(true)}
        />
      </a>
    </figure>
  );
}
