import Image from "next/image";

type ProjectGalleryImage = {
  src: string;
  alt: string;
  label: string;
};

type ProjectGalleryProps = {
  title: string;
  images: ProjectGalleryImage[];
};

export default function ProjectGallery({
  title,
  images,
}: ProjectGalleryProps) {
  return (
    <ul className="project-gallery" aria-label={`${title} app screenshots`}>
      {images.map((image) => (
        <li key={image.src}>
          <a
            className="project-gallery-link"
            href={image.src}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open full-size ${image.label} screenshot of ${title}`}
          >
            <Image
              className="project-gallery-image"
              src={image.src}
              alt={image.alt}
              fill
              data-scroll-reveal="media"
              sizes="(max-width: 640px) 28vw, (max-width: 850px) 24vw, 14vw"
            />
            <span className="sr-only">{image.label}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
