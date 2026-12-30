import Image from "next/image";
import type { Post } from "@/data/posts";
import blogCalendar from "@/public/images/blog-calendar.webp";
import blogCinema from "@/public/images/blog-cinema.webp";
import blogGloves from "@/public/images/blog-gloves.webp";

/** Cover image per post (also used as the post's social share image). */
export const blogCovers = {
  reel: { src: blogCalendar, alt: "Our fox mascot pointing at a giant calendar surrounded by film reels" },
  camera: { src: blogCinema, alt: "Our mascots queuing outside a glowing vintage cinema at night" },
  glove: { src: blogGloves, alt: "A waving white cartoon glove beside paint brushes and hand sketches" },
} satisfies Record<Post["cover"], { src: typeof blogCalendar; alt: string }>;

/** Illustrated cover for a blog post. Decorative when used next to the post title (default). */
export default function BlogCover({
  cover,
  className = "",
  sizes = "(min-width: 768px) 496px, 100vw",
  priority = false,
  decorative = true,
}: {
  cover: Post["cover"];
  className?: string;
  sizes?: string;
  priority?: boolean;
  decorative?: boolean;
}) {
  const c = blogCovers[cover];
  return (
    <div className={`relative overflow-hidden bg-sand ${className}`}>
      <Image src={c.src} alt={decorative ? "" : c.alt} fill sizes={sizes} priority={priority} className="object-cover" />
    </div>
  );
}
