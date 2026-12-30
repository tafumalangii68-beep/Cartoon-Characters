"use client";

import Link from "next/link";
import { useState } from "react";
import { mediumLabels, roleLabels } from "@/lib/finder";
import type { Group } from "@/lib/showcase";
import { finderUrl } from "@/lib/site-config";
import type { Character } from "@/types";
import CharacterAvatar from "./CharacterAvatar";

/**
 * Card grid for a category page with optional filter chips (species, decades,
 * villain types...). Each card opens the character in the Character Finder.
 */
export default function CharacterCollection({
  list,
  groups = [],
  allLabel = "All",
  chipLabel = "Filter",
  extra,
}: {
  list: Character[];
  groups?: Group[];
  allLabel?: string;
  chipLabel?: string;
  /** Optional extra line per character (e.g. a sidekick's partner). */
  extra?: Record<string, string>;
}) {
  const [active, setActive] = useState("");
  const group = groups.find((g) => g.key === active);
  const shown = group ? list.filter((c) => group.ids.includes(c.id)) : list;

  return (
    <div>
      {groups.length > 0 && (
        <div role="group" aria-label={chipLabel} className="flex flex-wrap gap-2">
          <button type="button" className="chip" aria-pressed={active === ""} onClick={() => setActive("")}>
            {allLabel} <span className="opacity-70">{list.length}</span>
          </button>
          {groups.map((g) => (
            <button key={g.key} type="button" className="chip" aria-pressed={active === g.key} onClick={() => setActive(g.key)}>
              {g.label} <span className="opacity-70">{g.ids.length}</span>
            </button>
          ))}
        </div>
      )}
      <p aria-live="polite" className="sr-only">
        {shown.length} characters shown
      </p>
      <ul className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {shown.map((c) => (
          <li key={c.id}>
            <Link
              href={finderUrl({ c: c.id })}
              className="group flex h-full flex-col rounded-2xl border border-stone bg-paper p-2 transition-all hover:-translate-y-1 hover:border-accent hover:shadow-[var(--shadow-lift)]"
            >
              <CharacterAvatar character={c} />
              <span className="mt-2 px-1 font-bold leading-snug group-hover:text-accent">{c.name}</span>
              <span className="px-1 text-xs text-muted">
                {c.year} · <span className="italic">{c.firstAppearance}</span>
              </span>
              <span className="px-1 text-xs text-muted">{mediumLabels[c.medium]}</span>
              {extra?.[c.id] && <span className="mt-1 px-1 text-xs font-medium text-accent">{extra[c.id]}</span>}
              <span className="mx-1 mb-1 mt-auto self-start pt-2">
                <span className="rounded-full bg-mint px-2 py-0.5 text-[0.7rem] font-semibold text-accent">{roleLabels[c.roles[0]]}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
