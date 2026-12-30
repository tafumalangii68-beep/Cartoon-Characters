import type { Character } from "../types/index.ts";
import { indexLetter, sortCharacters } from "./finder.ts";

/**
 * Presentation helpers built on the character dataset: avatar styling, decade
 * groupings, editorial groupings for category pages, and facts computed from the data.
 * Everything here is derived from data/characters.ts or is an explicit editorial choice.
 */

/* ——— Avatars ——— */

export const AVATAR_TONES = [
  "bg-[#ddede0] text-[#17685d] dark:bg-[#1f3a34] dark:text-[#9fdccf]",
  "bg-[#fbe4d2] text-[#8f441c] dark:bg-[#3a2a20] dark:text-[#f2b48c]",
  "bg-[#e9e2fb] text-[#55399d] dark:bg-[#2c2640] dark:text-[#c3b3f5]",
  "bg-[#dcebf8] text-[#205985] dark:bg-[#1d2c3a] dark:text-[#9cc8ee]",
  "bg-[#fbf0c6] text-[#6e540a] dark:bg-[#36301a] dark:text-[#ecd07a]",
  "bg-[#f9dfe3] text-[#922c41] dark:bg-[#3a2228] dark:text-[#f0a3b2]",
] as const;

/** Stable tone index for a character id. */
export function avatarTone(id: string): number {
  let h = 0;
  for (const ch of id) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return h % AVATAR_TONES.length;
}

/** One or two initials, ignoring "The", titles, and parenthetical notes. */
export function initials(name: string): string {
  const words = name
    .replace(/\(.*?\)/g, "")
    .replace(/^the\s+/i, "")
    .replace(/^(mr|mrs|dr)\.\s*/i, "")
    .split(/[\s-]+/)
    .filter((w) => w && !/^(the|and|of)$/i.test(w));
  return words.slice(0, 2).map((w) => w[0].toUpperCase()).join("");
}

export const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

export function lettersInUse(list: Character[]): Set<string> {
  return new Set(list.map((c) => indexLetter(c.name)));
}

/* ——— Decades ——— */

export function decadeOf(year: number): number {
  return Math.floor(year / 10) * 10;
}

export interface Group {
  key: string;
  label: string;
  ids: string[];
}

/** Characters grouped by decade of debut, oldest first. */
export function decadeGroups(list: Character[]): Group[] {
  const map = new Map<number, string[]>();
  for (const c of sortCharacters(list, "oldest")) {
    const d = decadeOf(c.year);
    map.set(d, [...(map.get(d) ?? []), c.id]);
  }
  return [...map.entries()].map(([d, ids]) => ({ key: String(d), label: `${d}s`, ids }));
}

/* ——— Editorial groupings for category pages ——— */

/** Species families for the animal page. Matching is by the `species` text in the data. */
const SPECIES_FAMILIES: { key: string; label: string; test: RegExp }[] = [
  { key: "dogs", label: "Dogs", test: /dog/i },
  { key: "cats", label: "Cats", test: /cat/i },
  { key: "mice", label: "Mice & rabbits", test: /mouse|rabbit|squirrel/i },
  { key: "birds", label: "Birds", test: /duck|canary|roadrunner|woodpecker|parrot/i },
  { key: "wild", label: "Wild & farm animals", test: /bear|lion|moose|warthog|pig|coyote|meerkat|aardvark/i },
  { key: "sea", label: "Sea creatures", test: /sponge|starfish|octopus|plankton|crab/i },
];

export function speciesGroups(list: Character[]): Group[] {
  const used = new Set<string>();
  const groups = SPECIES_FAMILIES.map((f) => {
    const ids = list.filter((c) => !used.has(c.id) && f.test.test(c.species ?? "")).map((c) => c.id);
    ids.forEach((id) => used.add(id));
    return { key: f.key, label: f.label, ids };
  }).filter((g) => g.ids.length > 0);
  const rest = list.filter((c) => !used.has(c.id)).map((c) => c.id);
  if (rest.length) groups.push({ key: "other", label: "Other animals", ids: rest });
  return groups;
}

/** The three villain types described on the villains page, plus the reformed antagonist. */
export const VILLAIN_TYPES: { key: string; label: string; description: string; ids: string[] }[] = [
  {
    key: "pursuers",
    label: "Comic pursuers",
    description: "Chase the hero, always fail, and often win the audience's sympathy.",
    ids: ["elmer-fudd", "sylvester", "wile-e-coyote", "gossamer"],
  },
  {
    key: "schemers",
    label: "Schemers",
    description: "Hatch elaborate plans that collapse through bad luck or incompetence.",
    ids: ["boris-badenov", "natasha-fatale", "dick-dastardly", "plankton", "mr-burns", "marvin-the-martian"],
  },
  {
    key: "dramatic",
    label: "Dramatic villains",
    description: "Genuine threats whose defeat carries real stakes, usually in feature films.",
    ids: ["maleficent", "cruella-de-vil", "ursula", "gaston", "jafar", "scar"],
  },
  {
    key: "reformed",
    label: "Reformed antagonists",
    description: "Oppose the hero for most of the story, then change their ways.",
    ids: ["the-grinch"],
  },
];

/** Who each sidekick supports, as described in their debut work. */
export const SIDEKICK_PARTNERS: Record<string, { partner: string; side: "hero" | "villain"; dynamic: string }> = {
  pluto: { partner: "Mickey Mouse", side: "hero", dynamic: "Loyal pet" },
  goofy: { partner: "Mickey Mouse", side: "hero", dynamic: "Clumsy best friend" },
  "jiminy-cricket": { partner: "Pinocchio", side: "hero", dynamic: "Appointed conscience" },
  "boo-boo-bear": { partner: "Yogi Bear", side: "hero", dynamic: "Voice of caution" },
  "barney-rubble": { partner: "Fred Flintstone", side: "hero", dynamic: "Next-door best friend" },
  muttley: { partner: "Dick Dastardly", side: "villain", dynamic: "Snickering accomplice" },
  sebastian: { partner: "Ariel", side: "hero", dynamic: "Anxious guardian" },
  iago: { partner: "Jafar", side: "villain", dynamic: "Wisecracking henchman" },
  abu: { partner: "Aladdin", side: "hero", dynamic: "Mischievous companion" },
  timon: { partner: "Simba", side: "hero", dynamic: "Carefree mentor (with Pumbaa)" },
  pumbaa: { partner: "Simba", side: "hero", dynamic: "Big-hearted friend (with Timon)" },
  mushu: { partner: "Mulan", side: "hero", dynamic: "Self-appointed guardian" },
  "patrick-star": { partner: "SpongeBob SquarePants", side: "hero", dynamic: "Best friend and neighbor" },
  "morty-smith": { partner: "Rick Sanchez", side: "hero", dynamic: "Reluctant co-adventurer" },
  "mike-wazowski": { partner: "Sulley", side: "hero", dynamic: "Best friend and work partner" },
};

/** Characters picked for the homepage. An editorial selection spanning eras and media, not a popularity ranking. */
export const FEATURED_IDS = [
  "felix-the-cat",
  "mickey-mouse",
  "bugs-bunny",
  "scooby-doo",
  "homer-simpson",
  "spongebob-squarepants",
  "aang",
  "bluey",
];

/* ——— Facts computed from the dataset ——— */

export interface Fact {
  value: string;
  label: string;
}

export function datasetFacts(list: Character[]): Fact[] {
  const oldest = sortCharacters(list, "oldest")[0];
  const newest = sortCharacters(list, "newest")[0];
  const tv = list.filter((c) => c.medium === "tv-series").length;
  const animals = list.filter((c) => c.kind === "animal").length;
  const counts = new Map<string, number>();
  for (const c of list) counts.set(c.company, (counts.get(c.company) ?? 0) + 1);
  const [topCompany, topCount] = [...counts.entries()].sort((a, b) => b[1] - a[1])[0];
  return [
    { value: String(oldest.year), label: `${oldest.name} is the oldest character in the directory` },
    { value: String(newest.year), label: `${newest.name} is the most recent debut we list` },
    { value: String(animals), label: "characters are drawn as real-world animals" },
    { value: String(tv), label: "characters first appeared in a TV series" },
    { value: String(topCount), label: `characters are linked to ${topCompany}, more than any other studio here` },
    { value: `${newest.year - oldest.year}`, label: "years of animation history covered" },
  ];
}
