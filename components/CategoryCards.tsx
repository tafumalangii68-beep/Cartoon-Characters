import Link from "next/link";
import { categories } from "@/data/categories";
import { characters } from "@/data/characters";
import { charactersIn } from "@/lib/finder";
import type { CategorySlug } from "@/types";

/** Per-category tile colors (light / dark). */
export const categoryTone: Record<CategorySlug, string> = {
  "classic-cartoon-characters": "bg-[#f4e6c6] dark:bg-[#33291a]",
  "animal-cartoon-characters": "bg-[#dfeed6] dark:bg-[#1f3424]",
  "cartoon-villains": "bg-[#e7ddf6] dark:bg-[#2b2340]",
  "cartoon-sidekicks": "bg-[#fbeaa9] dark:bg-[#3a3216]",
  "tv-cartoon-characters": "bg-[#f9dccf] dark:bg-[#3a2520]",
};

export function CategoryIcon({ slug, className = "h-10 w-10" }: { slug: CategorySlug; className?: string }) {
  const common = { "aria-hidden": true, className, viewBox: "0 0 48 48", fill: "none", stroke: "currentColor", strokeWidth: 3, strokeLinecap: "round", strokeLinejoin: "round" } as const;
  switch (slug) {
    case "classic-cartoon-characters":
      return (
        <svg {...common}>
          <circle cx="24" cy="24" r="17" />
          <circle cx="24" cy="24" r="3" fill="currentColor" />
          {[0, 72, 144, 216, 288].map((d) => {
            const r = (d * Math.PI) / 180;
            return <circle key={d} cx={24 + Math.cos(r) * 9.5} cy={24 + Math.sin(r) * 9.5} r="3.6" />;
          })}
        </svg>
      );
    case "animal-cartoon-characters":
      return (
        <svg {...common} strokeWidth={0} fill="currentColor">
          <ellipse cx="12" cy="20" rx="4.4" ry="5.6" />
          <ellipse cx="20" cy="12" rx="4.4" ry="5.6" />
          <ellipse cx="29" cy="12" rx="4.4" ry="5.6" />
          <ellipse cx="37" cy="20" rx="4.4" ry="5.6" />
          <path d="M24 22c6 0 12 9 12 14 0 4-4 5-6.4 4-2-.8-3.6-1.6-5.6-1.6s-3.6.8-5.6 1.6C16 41 12 40 12 36c0-5 6-14 12-14z" />
        </svg>
      );
    case "cartoon-villains":
      return (
        <svg {...common}>
          <path d="M14 30V10h20v20" fill="currentColor" fillOpacity="0.15" />
          <path d="M6 30h36" />
          <path d="M14 22h20" />
          <path d="M16 38c4-4 12-4 16 0" />
          <path d="M18 36c-3 0-5-2-6-4M30 36c3 0 5-2 6-4" />
        </svg>
      );
    case "cartoon-sidekicks":
      return (
        <svg {...common}>
          <circle cx="17" cy="16" r="6" />
          <circle cx="33" cy="20" r="4.5" />
          <path d="M6 40c0-7 5-12 11-12s11 5 11 12" />
          <path d="M26 40c0-5 3-9 7-9s8 4 8 9" />
        </svg>
      );
    case "tv-cartoon-characters":
      return (
        <svg {...common}>
          <rect x="6" y="14" width="36" height="26" rx="6" />
          <rect x="11" y="19" width="22" height="16" rx="3" fill="currentColor" fillOpacity="0.15" />
          <path d="M18 4l6 8 6-8" />
          <circle cx="37.5" cy="23" r="1.5" fill="currentColor" />
          <circle cx="37.5" cy="30" r="1.5" fill="currentColor" />
        </svg>
      );
  }
}

/** Colorful grid of links to category pages, with a live count and example characters. */
export default function CategoryCards({
  slugs,
  headingLevel = "h3",
  compact = false,
}: {
  slugs: CategorySlug[];
  headingLevel?: "h2" | "h3";
  compact?: boolean;
}) {
  const Heading = headingLevel;
  return (
    <ul className={`grid gap-4 ${compact ? "grid-cols-2 sm:grid-cols-3 lg:grid-cols-5" : "sm:grid-cols-2 lg:grid-cols-3"}`}>
      {slugs.map((slug) => {
        const cat = categories[slug];
        const members = charactersIn(characters, slug);
        return (
          <li key={slug}>
            <Link
              href={`/categories/${slug}`}
              className={`group flex h-full flex-col rounded-[var(--radius-card)] border border-black/5 p-5 text-ink transition-all hover:-translate-y-1 hover:shadow-[var(--shadow-lift)] dark:border-white/5 ${categoryTone[slug]}`}
            >
              <span className="grid h-14 w-14 place-items-center rounded-2xl bg-white/70 text-accent shadow-sm dark:bg-black/20">
                <CategoryIcon slug={slug} className="h-9 w-9" />
              </span>
              <Heading className="mt-4 font-display text-lg font-semibold leading-snug">{cat.h1}</Heading>
              {!compact && <p className="mt-1.5 text-sm text-muted">{cat.summary}</p>}
              <p className="mt-auto flex items-center justify-between gap-2 pt-4 text-xs font-semibold text-muted">
                <span>{members.length} characters</span>
                <span aria-hidden="true" className="grid h-8 w-8 place-items-center rounded-full bg-accent-solid text-white transition-transform group-hover:translate-x-0.5">→</span>
              </p>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
