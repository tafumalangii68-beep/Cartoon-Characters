"use client";

import Link from "next/link";
import { useId, useMemo, useRef, useState } from "react";
import { characters } from "@/data/characters";
import { categories } from "@/data/categories";
import {
  audienceLabels,
  categoriesFor,
  categoryOrder,
  emptyFilters,
  eras,
  explainMatch,
  filterCharacters,
  hasActiveFilters,
  kindLabels,
  MAX_QUERY_LENGTH,
  mediumLabels,
  roleLabels,
  type FinderFilters,
} from "@/lib/finder";
import type { Character } from "@/types";

const PAGE_SIZE = 12;

type SelectKey = Exclude<keyof FinderFilters, "query">;

function options<T extends string>(labels: Record<T, string>): { value: T; label: string }[] {
  return (Object.keys(labels) as T[]).map((value) => ({ value, label: labels[value] }));
}

const selects: { key: SelectKey; label: string; any: string | null; options: { value: string; label: string }[] }[] = [
  {
    key: "category",
    label: "Category",
    any: "All categories",
    options: categoryOrder.map((slug) => ({ value: slug, label: categories[slug].h1 })),
  },
  { key: "kind", label: "Character type", any: "Any type", options: options(kindLabels) },
  { key: "role", label: "Role", any: "Any role", options: options(roleLabels) },
  { key: "medium", label: "First appeared in", any: "Any medium", options: options(mediumLabels) },
  { key: "era", label: "Era of debut", any: "Any era", options: eras.map((e) => ({ value: e.id, label: e.label })) },
  { key: "audience", label: "Made for", any: "Any audience", options: options(audienceLabels) },
  {
    key: "sort",
    label: "Sort by",
    any: null,
    options: [
      { value: "oldest", label: "Oldest first" },
      { value: "newest", label: "Newest first" },
      { value: "name", label: "Name (A–Z)" },
    ],
  },
];

/** `initialQuery` pre-fills the search, e.g. from the header search box (/?q=...). */
export default function CharacterFinder({ initialQuery = "" }: { initialQuery?: string }) {
  const [filters, setFilters] = useState<FinderFilters>(() => ({
    ...emptyFilters,
    query: initialQuery.slice(0, MAX_QUERY_LENGTH),
  }));
  const [visible, setVisible] = useState(PAGE_SIZE);
  const [spotlightId, setSpotlightId] = useState<string | null>(null);
  const resultsHeadingRef = useRef<HTMLHeadingElement>(null);
  const searchId = useId();
  const searchHintId = useId();

  const results = useMemo(() => filterCharacters(characters, filters), [filters]);
  const queryTooLong = filters.query.length >= MAX_QUERY_LENGTH;
  const active = hasActiveFilters(filters);
  const spotlight = spotlightId ? results.find((c) => c.id === spotlightId) ?? null : null;

  const update = <K extends keyof FinderFilters>(key: K, value: FinderFilters[K]) => {
    setFilters((f) => ({ ...f, [key]: value }));
    setVisible(PAGE_SIZE);
    setSpotlightId(null);
  };

  const reset = () => {
    setFilters(emptyFilters);
    setVisible(PAGE_SIZE);
    setSpotlightId(null);
  };

  const surprise = () => {
    if (results.length === 0) return;
    const pick = results[Math.floor(Math.random() * results.length)];
    setSpotlightId(pick.id);
    resultsHeadingRef.current?.focus();
  };

  return (
    <div className="card p-5 shadow-sm sm:p-6">
      <form
        role="search"
        aria-label="Character Finder"
        onSubmit={(e) => {
          e.preventDefault();
          resultsHeadingRef.current?.focus();
        }}
      >
        <label htmlFor={searchId} className="field-label">
          Search by name, show or film, creator, studio, or species
        </label>
        <div className="flex flex-col gap-2 sm:flex-row">
          <input
            id={searchId}
            type="search"
            className="field"
            placeholder="e.g. Bugs Bunny, Hanna-Barbera, rabbit"
            value={filters.query}
            maxLength={MAX_QUERY_LENGTH}
            autoComplete="off"
            spellCheck={false}
            aria-describedby={searchHintId}
            aria-invalid={queryTooLong || undefined}
            onChange={(e) => update("query", e.target.value)}
          />
          <button type="submit" className="btn btn-primary shrink-0 sm:px-6">
            Find characters
          </button>
        </div>
        <p id={searchHintId} className={`mt-1.5 text-xs ${queryTooLong ? "font-semibold text-danger" : "text-muted"}`}>
          {queryTooLong
            ? `Searches are limited to ${MAX_QUERY_LENGTH} characters. Try a shorter name or keyword.`
            : "Results update as you type. Every word must match."}
        </p>

        <fieldset className="mt-5">
          <legend className="text-sm font-semibold">Filters</legend>
          <div className="mt-2 grid grid-cols-1 gap-3 min-[420px]:grid-cols-2 lg:grid-cols-4">
            {selects.map((s) => (
              <div key={s.key}>
                <label htmlFor={`finder-${s.key}`} className="mb-1 block text-xs font-medium text-muted">
                  {s.label}
                </label>
                <select
                  id={`finder-${s.key}`}
                  className="field text-sm"
                  value={filters[s.key]}
                  onChange={(e) => update(s.key, e.target.value as FinderFilters[typeof s.key])}
                >
                  {s.any !== null && <option value="">{s.any}</option>}
                  {s.options.map((o) => (
                    <option key={o.value} value={o.value}>
                      {o.label}
                    </option>
                  ))}
                </select>
              </div>
            ))}
          </div>
        </fieldset>

        <div className="mt-4 flex flex-wrap gap-2">
          <button type="button" className="btn btn-secondary" onClick={reset} disabled={!active && filters.sort === "oldest"}>
            Reset
          </button>
          <button type="button" className="btn btn-secondary" onClick={surprise} disabled={results.length === 0}>
            Surprise me
          </button>
        </div>
      </form>

      <div className="mt-6 border-t border-stone pt-5">
        <h2 ref={resultsHeadingRef} tabIndex={-1} className="text-lg font-bold outline-none">
          Results
        </h2>
        <p aria-live="polite" className="mt-1 text-sm text-muted">
          {results.length === 0
            ? "No characters match these filters."
            : `Showing ${Math.min(visible, results.length)} of ${results.length} matching character${results.length === 1 ? "" : "s"} (${characters.length} in the directory).`}
        </p>

        {spotlight && (
          <div className="mt-4">
            <p className="mb-2 text-sm font-semibold text-accent">Random pick from your results</p>
            <CharacterCard character={spotlight} filters={filters} highlighted />
          </div>
        )}

        {results.length === 0 ? (
          <div className="mt-4 rounded-lg bg-sand p-5 text-sm">
            <p>Try fewer words, check the spelling, or remove a filter. The directory is a curated selection, so not every character is listed.</p>
            <button type="button" className="btn btn-secondary mt-3" onClick={reset}>
              Clear search and filters
            </button>
          </div>
        ) : (
          <>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {results.slice(0, visible).map((c) => (
                <li key={c.id}>
                  <CharacterCard character={c} filters={filters} />
                </li>
              ))}
            </ul>
            {visible < results.length && (
              <div className="mt-4 text-center">
                <button type="button" className="btn btn-secondary" onClick={() => setVisible((v) => v + PAGE_SIZE)}>
                  Show more ({results.length - visible} remaining)
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

function CharacterCard({
  character: c,
  filters,
  highlighted = false,
}: {
  character: Character;
  filters: FinderFilters;
  highlighted?: boolean;
}) {
  const reasons = explainMatch(c, filters);
  const cats = categoriesFor(c);
  return (
    <article className={`h-full rounded-lg border p-4 ${highlighted ? "border-accent bg-accent-soft" : "border-stone bg-paper"}`}>
      <h3 className="font-bold leading-snug">{c.name}</h3>
      <p className="mt-0.5 text-sm text-muted">
        {c.year} · {mediumLabels[c.medium]}
      </p>

      <dl className="mt-3 space-y-1 text-sm">
        <div>
          <dt className="inline font-medium">First appearance: </dt>
          <dd className="inline italic">{c.firstAppearance}</dd>
        </div>
        {c.creators && (
          <div>
            <dt className="inline font-medium">Created by: </dt>
            <dd className="inline">{c.creators.join(", ")}</dd>
          </div>
        )}
        <div>
          <dt className="inline font-medium">Studio / company: </dt>
          <dd className="inline">{c.company}</dd>
        </div>
        <div>
          <dt className="inline font-medium">Type: </dt>
          <dd className="inline">{c.species ? `${c.species} (${kindLabels[c.kind].split(" ")[0].toLowerCase()})` : kindLabels[c.kind]}</dd>
        </div>
      </dl>

      <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Roles">
        {c.roles.map((r) => (
          <li key={r} className="rounded-full bg-sand px-2.5 py-0.5 text-xs font-medium text-ink">
            {roleLabels[r]}
          </li>
        ))}
      </ul>

      {c.note && <p className="mt-3 text-xs text-muted">{c.note}</p>}

      {reasons.length > 0 && (
        <p className="mt-3 text-xs text-muted">
          <span className="font-medium text-ink">Why it matched:</span> {reasons.join("; ")}.
        </p>
      )}

      {cats.length > 0 && (
        <p className="mt-3 text-xs">
          <span className="text-muted">Listed in: </span>
          {cats.map((slug, i) => (
            <span key={slug}>
              {i > 0 && ", "}
              <Link href={`/categories/${slug}`} className="text-link">
                {categories[slug].h1}
              </Link>
            </span>
          ))}
        </p>
      )}
    </article>
  );
}
