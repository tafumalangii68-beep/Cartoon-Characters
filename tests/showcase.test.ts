import { test } from "node:test";
import assert from "node:assert/strict";
import { characters } from "../data/characters.ts";
import { charactersIn, emptyFilters, filterCharacters, indexLetter } from "../lib/finder.ts";
import {
  datasetFacts,
  decadeGroups,
  FEATURED_IDS,
  initials,
  lettersInUse,
  SIDEKICK_PARTNERS,
  speciesGroups,
  VILLAIN_TYPES,
} from "../lib/showcase.ts";
import { finderUrl } from "../lib/site-config.ts";

const ids = new Set(characters.map((c) => c.id));

test("A–Z letter filter ignores a leading 'The'", () => {
  assert.equal(indexLetter("The Grinch"), "G");
  assert.equal(indexLetter("Mr. Burns"), "M");
  const g = filterCharacters(characters, { ...emptyFilters, letter: "G" }).map((c) => c.name);
  assert.ok(g.includes("The Grinch") && g.includes("Goofy"));
  for (const c of filterCharacters(characters, { ...emptyFilters, letter: "B" })) assert.equal(indexLetter(c.name), "B");
});

test("every character is reachable from some letter", () => {
  const letters = lettersInUse(characters);
  const total = [...letters].reduce((n, l) => n + filterCharacters(characters, { ...emptyFilters, letter: l }).length, 0);
  assert.equal(total, characters.length);
});

test("initials skip 'The', titles and parentheses", () => {
  assert.equal(initials("The Grinch"), "G");
  assert.equal(initials("Tom (Tom and Jerry)"), "T");
  assert.equal(initials("Mr. Burns"), "B");
  assert.equal(initials("Wile E. Coyote"), "WE");
  assert.equal(initials("Felix the Cat"), "FC");
  assert.equal(initials("Winnie the Pooh"), "WP");
});

test("editorial id lists only reference real characters with the right role", () => {
  for (const id of FEATURED_IDS) assert.ok(ids.has(id), id);
  for (const t of VILLAIN_TYPES) for (const id of t.ids) {
    const c = characters.find((x) => x.id === id);
    assert.ok(c?.roles.includes("villain"), `${id} should be a villain`);
  }
  for (const id of Object.keys(SIDEKICK_PARTNERS)) {
    const c = characters.find((x) => x.id === id);
    assert.ok(c?.roles.includes("sidekick"), `${id} should be a sidekick`);
  }
});

test("every villain belongs to exactly one villain type, and every sidekick has a partner", () => {
  const typed = VILLAIN_TYPES.flatMap((t) => t.ids);
  assert.equal(new Set(typed).size, typed.length);
  assert.deepEqual(new Set(typed), new Set(charactersIn(characters, "cartoon-villains").map((c) => c.id)));
  for (const c of charactersIn(characters, "cartoon-sidekicks")) assert.ok(SIDEKICK_PARTNERS[c.id], `${c.name} partner`);
});

test("species and decade groups cover each category exactly once", () => {
  const animals = charactersIn(characters, "animal-cartoon-characters");
  const sg = speciesGroups(animals).flatMap((g) => g.ids);
  assert.equal(sg.length, animals.length);
  assert.equal(new Set(sg).size, animals.length);
  const tv = charactersIn(characters, "tv-cartoon-characters");
  assert.equal(decadeGroups(tv).flatMap((g) => g.ids).length, tv.length);
});

test("facts are computed from the data", () => {
  const facts = datasetFacts(characters);
  assert.equal(facts[0].value, "1919");
  assert.ok(facts.every((f) => f.value && f.label));
});

test("finderUrl builds encoded links", () => {
  assert.equal(finderUrl(), "/character-finder");
  assert.equal(finderUrl({ q: "bugs bunny" }), "/character-finder?q=bugs+bunny");
  assert.equal(finderUrl({ c: "scar", q: "" }), "/character-finder?c=scar");
});
