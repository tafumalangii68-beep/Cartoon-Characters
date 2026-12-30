"use client";

import { useSearchParams } from "next/navigation";
import CharacterFinder from "./CharacterFinder";

/**
 * Starts the Character Finder with the `?q=` query from the header search.
 * Keyed on the query so a new header search resets the finder to that query.
 * Render inside <Suspense fallback={<CharacterFinder />}> so the page stays statically
 * prerendered with the full, unfiltered finder in its HTML.
 */
export default function FinderFromUrl() {
  const q = useSearchParams().get("q") ?? "";
  return <CharacterFinder key={q} initialQuery={q} />;
}
