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
import { ALPHABET, lettersInUse } from "@/lib/showcase";
import { finderUrl } from "@/lib/site-config";
import type { CategorySlug, Character } from "@/types";
import CharacterAvatar from "./CharacterAvatar";

const PAGE_SIZE = 12;
const LETTERS_IN_USE = lettersInUse(characters);

type SelectKey = Exclude<keyof FinderFilters, "query" | "letter">;

function options<T extends string>(labels: Record<T, string>): { value: T; label: string }[] {
  return (Object.keys(labels) as T[]).map((value) => ({ value, label: labels[value] }));
}

const selects: { key: SelectKey; label: string; any: string | null; options: { value: string; label: string }[] }[] = [
  { key: "category", label: "Category", any: "All categories", options: categoryOrder.map((slug) => ({ value: slug, label: categories[slug].h1 })) },
  { key: "role", label: "Role", any: "All roles", options: options(roleLabels) },
  { key: "era", label: "Era of debut", any: "All eras", options: eras.map((e) => ({ value: e.id, label: e.label })) },
  { key: "kind", label: "Character type", any: "All types", options: options(kindLabels) },
  { key: "medium", label: "First appeared in", any: "Any medium", options: options(mediumLabels) },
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

function isCategory(value: string): value is CategorySlug {
  return (categoryOrder as string[]).includes(value);
}

export interface FinderInit {
  query?: string;
  category?: string;
  /** Character id to open in the detail panel. */
  selected?: string;
  role?: string;
  kind?: string;
  medium?: string;
  audience?: string;
  sort?: string;
}

/** Accept a URL value only if it is one of the allowed options. */
function pick<T extends string>(value: string | undefined, allowed: readonly string[], fallback: T): T {
  return value && allowed.includes(value) ? (value as T) : fallback;
}

export default function CharacterFinder({ init = {} }: { init?: FinderInit }) {
  const [filters, setFilters] = useState<FinderFilters>(() => ({
    ...emptyFilters,
    query: (init.query ?? "").slice(0, MAX_QUERY_LENGTH),
    category: init.category && isCategory(init.category) ? init.category : "",
    role: pick(init.role, Object.keys(roleLabels), ""),
    kind: pick(init.kind, Object.keys(kindLabels), ""),
    medium: pick(init.medium, Object.keys(mediumLabels), ""),
    audience: pick(init.audience, Object.keys(audienceLabels), ""),
    sort: pick(init.sort, ["oldest", "newest", "name"], "oldest"),
  }));
  const results = useMemo(() => filterCharacters(characters, filters), [filters]);

  const [selectedId, setSelectedId] = useState<string | null>(() =>
    init.selected && characters.some((c) => c.id === init.selected) ? init.selected : null,
  );
  const [userSelected, setUserSelected] = useState(Boolean(init.selected));
  const [randomPick, setRandomPick] = useState(false);
  const [page, setPage] = useState(() => {
    const i = init.selected ? results.findIndex((c) => c.id === init.selected) : -1;
    return i > 0 ? Math.floor(i / PAGE_SIZE) : 0;
  });

  const panelRef = useRef<HTMLHeadingElement>(null);
  const resultsRef = useRef<HTMLHeadingElement>(null);
  const searchId = useId();
  const hintId = useId();

  const pageCount = Math.max(1, Math.ceil(results.length / PAGE_SIZE));
  const safePage = Math.min(page, pageCount - 1);
  const pageItems = results.slice(safePage * PAGE_SIZE, safePage * PAGE_SIZE + PAGE_SIZE);
  const selected = results.find((c) => c.id === selectedId) ?? results[0] ?? null;
  const queryTooLong = filters.query.length >= MAX_QUERY_LENGTH;
  const active = hasActiveFilters(filters);

  const update = <K extends keyof FinderFilters>(key: K, value: FinderFilters[K]) => {
    setFilters((f) => ({ ...f, [key]: value }));
    setPage(0);
    setRandomPick(false);
  };

  const reset = () => {
    setFilters(emptyFilters);
    setPage(0);
    setSelectedId(null);
    setUserSelected(false);
    setRandomPick(false);
  };

  const select = (c: Character, random = false) => {
    setSelectedId(c.id);
    setUserSelected(true);
    setRandomPick(random);
    // On small screens the panel sits above the grid: bring it into view.
    requestAnimationFrame(() => {
      if (window.matchMedia("(max-width: 1023px)").matches) panelRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      panelRef.current?.focus({ preventScroll: true });
    });
  };

  const surprise = () => {
    if (results.length === 0) return;
    const index = Math.floor(Math.random() * results.length);
    setPage(Math.floor(index / PAGE_SIZE));
    select(results[index], true);
  };

  const rangeStart = results.length ? safePage * PAGE_SIZE + 1 : 0;
  const rangeEnd = safePage * PAGE_SIZE + pageItems.length;

  return (
    <div className="space-y-4">
      {/* Search */}
      <form
        role="search"
        aria-label="Character Finder"
        className="rounded-[var(--radius-card)] border border-stone bg-paper p-4 shadow-[var(--shadow-soft)] sm:p-5"
        onSubmit={(e) => {
          e.preventDefault();
          resultsRef.current?.focus();
        }}
      >
        <label htmlFor={searchId} className="field-label">
          Search by name, show or film, creator, studio, or species
        </label>
        <div className="flex flex-col gap-2 sm:flex-row">
          <div className="relative flex-1">
            <svg aria-hidden="true" className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
              <circle cx="11" cy="11" r="7" />
              <path d="M20 20l-3.5-3.5" />
            </svg>
            <input
              id={searchId}
              type="search"
              className="field h-12 rounded-full pl-11"
              placeholder="e.g. Bugs Bunny, Hanna-Barbera, rabbit"
              value={filters.query}
              maxLength={MAX_QUERY_LENGTH}
              autoComplete="off"
              spellCheck={false}
              aria-describedby={hintId}
              aria-invalid={queryTooLong || undefined}
              onChange={(e) => update("query", e.target.value)}
            />
          </div>
          <button type="submit" className="btn btn-primary h-12 shrink-0 px-7">Search</button>
          <button
            type="button"
            className="btn h-12 shrink-0 border-[1.5px] border-[#e2c25c] bg-[#fbf0c6] px-5 text-[#5f4a08] hover:bg-[#f7e7a8] dark:border-[#8a7430] dark:bg-[#36301a] dark:text-[#ecd07a]"
            onClick={surprise}
            disabled={results.length === 0}
          >
            <svg aria-hidden="true" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
              <rect x="3.5" y="3.5" width="17" height="17" rx="4" />
              <circle cx="8.5" cy="8.5" r="1.2" fill="currentColor" />
              <circle cx="15.5" cy="15.5" r="1.2" fill="currentColor" />
              <circle cx="15.5" cy="8.5" r="1.2" fill="currentColor" />
              <circle cx="8.5" cy="15.5" r="1.2" fill="currentColor" />
            </svg>
            Surprise me
          </button>
        </div>
        <p id={hintId} className={`mt-2 text-xs ${queryTooLong ? "font-semibold text-danger" : "text-muted"}`}>
          {queryTooLong
            ? `Searches are limited to ${MAX_QUERY_LENGTH} characters. Try a shorter name or keyword.`
            : "Results update as you type. Every word must match."}
        </p>
      </form>

      {/* Filters */}
      <fieldset className="rounded-[var(--radius-card)] bg-accent-solid p-4 text-white shadow-[var(--shadow-soft)] sm:p-5">
        <legend className="sr-only">Filters</legend>
        <div className="mb-3 flex items-center justify-between gap-3">
          <p className="flex items-center gap-2 font-display text-lg font-semibold" aria-hidden="true">
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round"><path d="M3 5h18l-7 8v6l-4 2v-8z" /></svg>
            Filters
          </p>
          <button
            type="button"
            className="rounded-full border border-white/40 px-4 py-1.5 text-sm font-semibold transition-colors hover:bg-white/10 disabled:opacity-50"
            onClick={reset}
            disabled={!active && filters.sort === "oldest" && !userSelected}
          >
            Reset
          </button>
        </div>
        <div className="grid grid-cols-1 gap-3 min-[460px]:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7">
          {selects.map((s) => (
            <div key={s.key}>
              <label htmlFor={`finder-${s.key}`} className="mb-1 block text-xs font-semibold text-white/85">{s.label}</label>
              <select
                id={`finder-${s.key}`}
                className="field h-11 rounded-full border-transparent text-sm"
                value={filters[s.key]}
                onChange={(e) => update(s.key, e.target.value as FinderFilters[typeof s.key])}
              >
                {s.any !== null && <option value="">{s.any}</option>}
                {s.options.map((o) => (
                  <option key={o.value} value={o.value}>{o.label}</option>
                ))}
              </select>
            </div>
          ))}
        </div>
      </fieldset>

      {/* A–Z */}
      <div role="group" aria-label="Browse A to Z" className="flex items-center gap-2 overflow-x-auto rounded-full border border-stone bg-mint/70 p-1.5 [scrollbar-width:thin]">
        <span className="shrink-0 px-2 text-sm font-semibold">A–Z:</span>
        <button type="button" aria-pressed={filters.letter === ""} onClick={() => update("letter", "")} className="shrink-0 rounded-full px-3 py-1 text-sm font-semibold aria-pressed:bg-accent-solid aria-pressed:text-white">
          All
        </button>
        {ALPHABET.map((l) => (
          <button
            key={l}
            type="button"
            aria-pressed={filters.letter === l}
            aria-label={`Names starting with ${l}`}
            disabled={!LETTERS_IN_USE.has(l)}
            onClick={() => update("letter", filters.letter === l ? "" : l)}
            className="grid h-8 w-8 shrink-0 place-items-center rounded-full text-sm font-semibold transition-colors hover:bg-paper disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:bg-transparent aria-pressed:bg-accent-solid aria-pressed:text-white"
          >
            {l}
          </button>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-start">
        {/* Results */}
        <section aria-labelledby="finder-results" className="rounded-[var(--radius-card)] border border-stone bg-paper p-4 shadow-[var(--shadow-soft)] sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 id="finder-results" ref={resultsRef} tabIndex={-1} className="text-xl outline-none">
              Results <span className="text-muted">({results.length})</span>
            </h2>
            <div className="flex items-center gap-2">
              <p aria-live="polite" className="text-sm text-muted">
                {results.length === 0
                  ? "No characters match these filters."
                  : `Showing ${rangeStart}–${rangeEnd} of ${results.length} matching character${results.length === 1 ? "" : "s"} (${characters.length} in the directory).`}
              </p>
            </div>
          </div>

          {results.length === 0 ? (
            <div className="mt-4 rounded-2xl bg-sand p-6 text-sm">
              <p>Try fewer words, check the spelling, or remove a filter. The directory is a curated selection, so not every character is listed.</p>
              <button type="button" className="btn btn-secondary mt-3" onClick={reset}>Clear search and filters</button>
            </div>
          ) : (
            <>
              <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-4">
                {pageItems.map((c) => {
                  const isSel = selected?.id === c.id;
                  return (
                    <li key={c.id}>
                      <button
                        type="button"
                        onClick={() => select(c)}
                        aria-pressed={isSel}
                        className={`group flex h-full w-full flex-col rounded-2xl border-2 bg-paper p-2 text-left transition-all hover:-translate-y-0.5 hover:shadow-[var(--shadow-soft)] ${isSel ? "border-accent-solid shadow-[var(--shadow-soft)]" : "border-stone"}`}
                      >
                        <CharacterAvatar character={c} />
                        <h3 className="mt-2 px-1 text-sm font-bold leading-snug">{c.name}</h3>
                        <p className="px-1 text-xs text-muted">{c.year} · {mediumLabels[c.medium]}</p>
                        <span className="mx-1 mb-1 mt-2 self-start rounded-full bg-mint px-2 py-0.5 text-[0.7rem] font-semibold text-accent">
                          {roleLabels[c.roles[0]]}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
              {pageCount > 1 && (
                <nav aria-label="Results pages" className="mt-4 flex items-center justify-between gap-3">
                  <button type="button" className="btn btn-secondary" disabled={safePage === 0} onClick={() => setPage(safePage - 1)}>
                    ← Previous
                  </button>
                  <span className="text-sm text-muted">Page {safePage + 1} of {pageCount}</span>
                  <button type="button" className="btn btn-secondary" disabled={safePage >= pageCount - 1} onClick={() => setPage(safePage + 1)}>
                    Next page →
                  </button>
                </nav>
              )}
            </>
          )}
        </section>

        {/* Detail panel: above results on small screens once a card is chosen; always visible on desktop. */}
        {selected && (
          <aside
            aria-label="Character details"
            className={`order-first rounded-[var(--radius-card)] border border-stone bg-paper p-5 shadow-[var(--shadow-soft)] lg:sticky lg:top-24 lg:order-none lg:block ${userSelected ? "block" : "hidden"}`}
          >
            <DetailPanel character={selected} filters={filters} random={randomPick} headingRef={panelRef} />
          </aside>
        )}
      </div>
    </div>
  );
}

function DetailPanel({
  character: c,
  filters,
  random,
  headingRef,
}: {
  character: Character;
  filters: FinderFilters;
  random: boolean;
  headingRef: React.RefObject<HTMLHeadingElement | null>;
}) {
  const [copied, setCopied] = useState<string | null>(null);
  const reasons = explainMatch(c, filters);
  const cats = categoriesFor(c);

  const copyLink = async () => {
    const url = window.location.origin + finderUrl({ c: c.id });
    try {
      await navigator.clipboard.writeText(url);
      setCopied(c.id);
    } catch {
      window.prompt("Copy this link:", url);
    }
  };

  return (
    <div>
      {random && (
        <p className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-[#fbf0c6] px-3 py-1 text-xs font-semibold text-[#5f4a08] dark:bg-[#36301a] dark:text-[#ecd07a]">
          ★ Random pick from your results
        </p>
      )}
      <div className="flex items-center gap-4">
        <CharacterAvatar character={c} size="sm" />
        <div className="min-w-0">
          <h3 ref={headingRef} tabIndex={-1} className="font-display text-2xl font-semibold leading-tight outline-none">{c.name}</h3>
          <div className="mt-1 flex flex-wrap gap-1.5">
            {c.roles.map((r) => (
              <span key={r} className="rounded-full bg-mint px-2.5 py-0.5 text-xs font-semibold text-accent">{roleLabels[r]}</span>
            ))}
          </div>
        </div>
      </div>

      <dl className="mt-5 divide-y divide-stone overflow-hidden rounded-2xl border border-stone text-sm">
        {[
          ["First appearance", <span key="fa" className="italic">{c.firstAppearance}</span>],
          ["Debut", `${c.year} · ${mediumLabels[c.medium]}`],
          ...(c.creators ? [["Created by", c.creators.join(", ")]] : []),
          ["Studio / company", c.company],
          ["Type", c.species ? `${c.species} (${kindLabels[c.kind].split(" ")[0].toLowerCase()})` : kindLabels[c.kind]],
          ["Made for", audienceLabels[c.audience]],
        ].map(([term, value]) => (
          <div key={String(term)} className="grid grid-cols-[7.5rem_1fr] gap-2 px-3 py-2">
            <dt className="font-semibold text-muted">{term}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>

      {c.note && <p className="mt-3 rounded-xl bg-sand px-3 py-2 text-xs text-muted">{c.note}</p>}

      {reasons.length > 0 && (
        <p className="mt-3 text-xs text-muted">
          <span className="font-semibold text-ink">Why it matched:</span> {reasons.join("; ")}.
        </p>
      )}

      {cats.length > 0 && (
        <div className="mt-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-muted">Listed in</p>
          <ul className="mt-2 flex flex-wrap gap-1.5">
            {cats.map((slug) => (
              <li key={slug}>
                <Link href={`/categories/${slug}`} className="inline-flex rounded-full border border-stone px-3 py-1 text-xs font-semibold text-accent transition-colors hover:border-accent hover:bg-mint">
                  {categories[slug].h1}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="mt-5 flex flex-wrap items-center gap-2">
        <button type="button" onClick={copyLink} className="btn btn-secondary px-4 text-sm">
          <svg aria-hidden="true" className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1" /><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" /></svg>
          Copy link
        </button>
        <span aria-live="polite" className="text-xs text-accent">{copied === c.id ? "Link copied" : ""}</span>
      </div>
    </div>
  );
}
