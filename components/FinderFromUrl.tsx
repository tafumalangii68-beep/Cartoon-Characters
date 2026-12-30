"use client";

import { useSearchParams } from "next/navigation";
import CharacterFinder from "./CharacterFinder";

/**
 * Starts the Character Finder from the URL: ?q= (search), ?category= (filter),
 * ?c= (character to open). Keyed on the params so a new header search resets the finder.
 * Render inside <Suspense fallback={<CharacterFinder />}> so the page stays statically
 * prerendered with the full, unfiltered finder in its HTML.
 */
export default function FinderFromUrl() {
  const params = useSearchParams();
  const init = { query: params.get("q") ?? "", category: params.get("category") ?? "", selected: params.get("c") ?? "" };
  return <CharacterFinder key={`${init.query}|${init.category}|${init.selected}`} init={init} />;
}
