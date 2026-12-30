import Image, { type StaticImageData } from "next/image";

/**
 * Responsive illustration with an optional caption. Uses a static import so
 * width/height are known (no layout shift); lazy-loaded unless `priority`.
 */
export default function Illustration({
  src,
  alt,
  caption,
  priority = false,
  sizes = "(min-width: 1152px) 1104px, 100vw",
  className = "",
}: {
  src: StaticImageData;
  alt: string;
  caption?: string;
  priority?: boolean;
  sizes?: string;
  className?: string;
}) {
  return (
    <figure className={className}>
      <Image
        src={src}
        alt={alt}
        sizes={sizes}
        priority={priority}
        className="h-auto w-full rounded-[var(--radius-card)] border border-stone"
      />
      {caption && <figcaption className="mt-2 text-sm text-muted">{caption}</figcaption>}
    </figure>
  );
}
