import type { Post } from "@/data/posts";
import { ClassicCameraArt, Sparkle, UnspooledReelArt } from "./Art";

const tones: Record<Post["cover"], string> = {
  reel: "bg-[#f4e8cc] dark:bg-[#2a2318]",
  camera: "bg-[#dfeed6] dark:bg-[#1f3424]",
  glove: "bg-[#e9e2fb] dark:bg-[#2b2340]",
};

/** Illustrated cover for a blog post (original SVG art). */
export default function BlogCover({ cover, className = "" }: { cover: Post["cover"]; className?: string }) {
  return (
    <div aria-hidden="true" className={`relative grid place-items-center overflow-hidden ${tones[cover]} ${className}`}>
      <span className="absolute inset-0 tex-dots opacity-50" />
      <Sparkle className="absolute right-[12%] top-[14%] h-5 w-5 text-[#e2b93b]" />
      {cover === "reel" && <UnspooledReelArt className="relative w-4/5 max-w-sm" />}
      {cover === "camera" && <ClassicCameraArt className="relative w-3/5 max-w-xs" />}
      {cover === "glove" && <GloveArt className="relative w-2/5 max-w-[12rem]" />}
    </div>
  );
}

/** A waving white cartoon glove. */
function GloveArt({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 200 220" fill="none" stroke="#2a2622" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 70l-14-8M28 44L18 28M52 30l-2-18" />
      <path
        d="M70 200c-8-30-30-52-40-78-6-16 10-24 20-12l18 22V52c0-12 18-12 18 0v46V34c0-12 18-12 18 0v62V44c0-12 18-12 18 0v58V64c0-12 18-12 18 0v70c0 34-14 56-30 66z"
        fill="#ffffff"
      />
      <path d="M86 162c14 6 30 6 44 0M84 178c16 6 34 6 48 0" />
      <path d="M68 200h56l6 16H62z" fill="#17685d" />
    </svg>
  );
}
