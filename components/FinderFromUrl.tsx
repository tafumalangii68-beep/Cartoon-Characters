"use client";

import { useSearchParams } from "next/navigation";
import CharacterFinder, { type FinderInit } from "./CharacterFinder";

/**
 * Starts the Character Finder from the URL: ?q= (search), ?category=, ?role=, ?kind=,
 * ?medium=, ?audience=, ?sort= (filters), and ?c= (character to open). Invalid values
 * are ignored. Keyed on the full query so a new link or search resets the finder.
 * Render inside <Suspense fallback={<CharacterFinder />}> so the page stays statically
 * prerendered with the full, unfiltered finder in its HTML.
 */
export default function FinderFromUrl() {
  const params = useSearchParams();
  const get = (k: string) => params.get(k) ?? "";
  const init: FinderInit = {
    query: get("q"),
    category: get("category"),
    selected: get("c"),
    role: get("role"),
    kind: get("kind"),
    medium: get("medium"),
    audience: get("audience"),
    sort: get("sort"),
  };
  return <CharacterFinder key={params.toString()} init={init} />;
}
