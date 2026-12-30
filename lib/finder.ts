import type {
  Audience,
  CategorySlug,
  Character,
  CharacterKind,
  OriginMedium,
  Role,
} from "../types/index.ts";

/* ------------------------------------------------------------------ */
/* Labels                                                              */
/* ------------------------------------------------------------------ */

export const roleLabels: Record<Role, string> = {
  hero: "Lead / hero",
  sidekick: "Sidekick",
  villain: "Villain / antagonist",
  ensemble: "Main supporting cast",
};

export const kindLabels: Record<CharacterKind, string> = {
  animal: "Animal",
  human: "Human",
  other: "Other (fantasy, mythical)",
};

export const mediumLabels: Record<OriginMedium, string> = {
  "theatrical-short": "Theatrical cartoon short",
  "feature-film": "Animated feature film",
  "tv-series": "TV series",
  "comic-strip": "Comic strip",
  "comic-book": "Comic book",
  book: "Book",
};

export const audienceLabels: Record<Audience, string> = {
  family: "Family / kids",
  "teen-adult": "Teens and adults",
};

export type EraId = "pre-1930" | "1930s" | "1940s" | "1950s" | "1960s" | "1970s-80s" | "1990s" | "2000s-plus";

export const eras: { id: EraId; label: string; from: number; to: number }[] = [
  { id: "pre-1930", label: "Before 1930", from: 0, to: 1929 },
  { id: "1930s", label: "1930s", from: 1930, to: 1939 },
  { id: "1940s", label: "1940s", from: 1940, to: 1949 },
  { id: "1950s", label: "1950s", from: 1950, to: 1959 },
  { id: "1960s", label: "1960s", from: 1960, to: 1969 },
  { id: "1970s-80s", label: "1970s–1980s", from: 1970, to: 1989 },
  { id: "1990s", label: "1990s", from: 1990, to: 1999 },
  { id: "2000s-plus", label: "2000 and later", from: 2000, to: 9999 },
];

/* ------------------------------------------------------------------ */
/* Category rules — the single source of truth for category membership */
/* ------------------------------------------------------------------ */

/** Year before which a character counts as "classic". */
export const CLASSIC_CUTOFF_YEAR = 1960;

export const categoryRules: Record<CategorySlug, (c: Character) => boolean> = {
  "classic-cartoon-characters": (c) => c.year < CLASSIC_CUTOFF_YEAR,
  "animal-cartoon-characters": (c) => c.kind === "animal",
  "cartoon-villains": (c) => c.roles.includes("villain"),
  "cartoon-sidekicks": (c) => c.roles.includes("sidekick"),
  "tv-cartoon-characters": (c) => c.medium === "tv-series",
};

export const categoryOrder: CategorySlug[] = [
  "classic-cartoon-characters",
  "animal-cartoon-characters",
  "cartoon-villains",
  "cartoon-sidekicks",
  "tv-cartoon-characters",
];

export function categoriesFor(character: Character): CategorySlug[] {
  return categoryOrder.filter((slug) => categoryRules[slug](character));
}

export function charactersIn(list: Character[], slug: CategorySlug): Character[] {
  return sortCharacters(list.filter(categoryRules[slug]), "oldest");
}

/* ------------------------------------------------------------------ */
/* Filtering                                                           */
/* ------------------------------------------------------------------ */

export type SortOrder = "oldest" | "newest" | "name";

export interface FinderFilters {
  query: string;
  category: CategorySlug | "";
  kind: CharacterKind | "";
  role: Role | "";
  medium: OriginMedium | "";
  era: EraId | "";
  audience: Audience | "";
  /** A–Z filter: first letter of the name (ignoring a leading "The"), or "" for all. */
  letter: string;
  sort: SortOrder;
}

/** First letter used for A–Z browsing. "The Grinch" files under G. */
export function indexLetter(name: string): string {
  return normalizeText(name.replace(/^the\s+/i, "")).charAt(0).toUpperCase();
}

export const emptyFilters: FinderFilters = {
  query: "",
  category: "",
  kind: "",
  role: "",
  medium: "",
  era: "",
  audience: "",
  letter: "",
  sort: "oldest",
};

/** Lowercase and strip accents so "gabor" matches "Gábor". */
export function normalizeText(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .trim();
}

/** Text a free-text query is matched against. */
function searchableText(c: Character): string {
  return normalizeText(
    [c.name, c.firstAppearance, c.company, c.species ?? "", ...(c.creators ?? []), String(c.year)].join(" "),
  );
}

/** Maximum query length accepted; longer input is truncated. */
export const MAX_QUERY_LENGTH = 80;

export function matchesFilters(c: Character, f: FinderFilters): boolean {
  const query = normalizeText(f.query.slice(0, MAX_QUERY_LENGTH));
  if (query) {
    const haystack = searchableText(c);
    // Every word in the query must appear somewhere (AND search).
    const words = query.split(/\s+/).filter(Boolean);
    if (!words.every((w) => haystack.includes(w))) return false;
  }
  if (f.category && !categoryRules[f.category](c)) return false;
  if (f.kind && c.kind !== f.kind) return false;
  if (f.role && !c.roles.includes(f.role)) return false;
  if (f.medium && c.medium !== f.medium) return false;
  if (f.audience && c.audience !== f.audience) return false;
  if (f.letter && indexLetter(c.name) !== f.letter) return false;
  if (f.era) {
    const era = eras.find((e) => e.id === f.era);
    if (era && (c.year < era.from || c.year > era.to)) return false;
  }
  return true;
}

export function sortCharacters(list: Character[], order: SortOrder): Character[] {
  const copy = [...list];
  copy.sort((a, b) => {
    if (order === "name") return a.name.localeCompare(b.name, "en");
    const diff = order === "oldest" ? a.year - b.year : b.year - a.year;
    return diff !== 0 ? diff : a.name.localeCompare(b.name, "en");
  });
  return copy;
}

export function filterCharacters(list: Character[], f: FinderFilters): Character[] {
  return sortCharacters(
    list.filter((c) => matchesFilters(c, f)),
    f.sort,
  );
}

export function hasActiveFilters(f: FinderFilters): boolean {
  return Boolean(f.query.trim() || f.category || f.kind || f.role || f.medium || f.era || f.audience || f.letter);
}

/** Human-readable explanation of why a character matched the current filters. */
export function explainMatch(c: Character, f: FinderFilters): string[] {
  const reasons: string[] = [];
  if (f.query.trim()) reasons.push(`matches "${f.query.trim().slice(0, MAX_QUERY_LENGTH)}"`);
  if (f.era) reasons.push(`first appeared in ${c.year}`);
  if (f.kind) reasons.push(kindLabels[c.kind].toLowerCase() + " character");
  if (f.role) reasons.push(`role: ${roleLabels[f.role].toLowerCase()}`);
  if (f.medium) reasons.push(`debuted in a ${mediumLabels[c.medium].toLowerCase()}`);
  if (f.audience) reasons.push(`audience: ${audienceLabels[c.audience].toLowerCase()}`);
  if (f.letter) reasons.push(`name starts with ${f.letter}`);
  return reasons;
}
