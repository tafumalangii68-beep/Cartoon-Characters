import Link from "next/link";
import { categories } from "@/data/categories";
import { characters } from "@/data/characters";
import { charactersIn } from "@/lib/finder";
import type { CategorySlug } from "@/types";

/** Grid of links to category pages, with a live count and example characters. */
export default function CategoryCards({ slugs, headingLevel = "h3" }: { slugs: CategorySlug[]; headingLevel?: "h2" | "h3" }) {
  const Heading = headingLevel;
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {slugs.map((slug) => {
        const cat = categories[slug];
        const members = charactersIn(characters, slug);
        return (
          <li key={slug}>
            <Link
              href={`/categories/${slug}`}
              className="card group block h-full p-5 transition-colors hover:border-accent"
            >
              <Heading className="font-bold group-hover:text-accent">{cat.h1}</Heading>
              <p className="mt-2 text-sm text-muted">{cat.summary}</p>
              <p className="mt-3 text-xs text-muted">
                {members.length} characters, including {members.slice(0, 3).map((c) => c.name).join(", ")}
              </p>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
