import { test } from "node:test";
import assert from "node:assert/strict";
import { characters } from "../data/characters.ts";
import {
  categoriesFor,
  charactersIn,
  emptyFilters,
  filterCharacters,
  hasActiveFilters,
  MAX_QUERY_LENGTH,
  normalizeText,
  type FinderFilters,
} from "../lib/finder.ts";

const f = (patch: Partial<FinderFilters>): FinderFilters => ({ ...emptyFilters, ...patch });
const names = (list: { name: string }[]) => list.map((c) => c.name);

test("dataset ids are unique and URL-safe", () => {
  const ids = characters.map((c) => c.id);
  assert.equal(new Set(ids).size, ids.length);
  for (const id of ids) assert.match(id, /^[a-z0-9-]+$/);
});

test("dataset entries are internally consistent", () => {
  for (const c of characters) {
    assert.ok(c.year >= 1900 && c.year <= 2026, `${c.name} year`);
    assert.ok(c.roles.length > 0, `${c.name} roles`);
    if (c.kind === "animal") assert.ok(c.species, `${c.name} animal needs species`);
  }
});

test("no filters returns every character, oldest first", () => {
  const result = filterCharacters(characters, emptyFilters);
  assert.equal(result.length, characters.length);
  assert.equal(result[0].name, "Felix the Cat");
  for (let i = 1; i < result.length; i++) assert.ok(result[i - 1].year <= result[i].year);
});

test("newest and name sorting", () => {
  const newest = filterCharacters(characters, f({ sort: "newest" }));
  assert.equal(newest[0].name, "Bluey");
  const byName = filterCharacters(characters, f({ sort: "name" }));
  assert.equal(byName[0].name, "Aang");
});

test("free-text search matches names, creators, titles and is accent/case-insensitive", () => {
  assert.deepEqual(names(filterCharacters(characters, f({ query: "BUGS" }))), ["Bugs Bunny"]);
  assert.ok(names(filterCharacters(characters, f({ query: "gabor" }))).includes("Tommy Pickles"));
  assert.deepEqual(
    names(filterCharacters(characters, f({ query: "fast and furry" }))),
    ["Road Runner", "Wile E. Coyote"],
  );
  // Multi-word queries are AND searches.
  assert.deepEqual(names(filterCharacters(characters, f({ query: "chuck coyote" }))), ["Wile E. Coyote"]);
});

test("search with no match returns an empty list, not an error", () => {
  assert.equal(filterCharacters(characters, f({ query: "zzzz-not-a-character" })).length, 0);
});

test("very long queries are truncated safely", () => {
  const long = "mickey" + " ".repeat(10) + "x".repeat(500);
  assert.doesNotThrow(() => filterCharacters(characters, f({ query: long })));
  assert.ok(MAX_QUERY_LENGTH < long.length);
});

test("regex-like characters in queries are treated literally", () => {
  assert.doesNotThrow(() => filterCharacters(characters, f({ query: "(.*[" })));
  assert.deepEqual(names(filterCharacters(characters, f({ query: "Mr." }))), ["Mr. Burns", "Mr. Incredible"]);
});

test("era filter uses inclusive decade bounds", () => {
  const forties = filterCharacters(characters, f({ era: "1940s" }));
  assert.ok(forties.length > 0);
  for (const c of forties) assert.ok(c.year >= 1940 && c.year <= 1949);
  assert.deepEqual(names(filterCharacters(characters, f({ era: "pre-1930" }))), [
    "Felix the Cat",
    "Winnie the Pooh",
    "Mickey Mouse",
    "Minnie Mouse",
    "Popeye",
  ]);
});

test("combined filters intersect", () => {
  const result = filterCharacters(characters, f({ kind: "animal", role: "villain", medium: "feature-film" }));
  assert.deepEqual(names(result), ["Scar"]);
});

test("category rules", () => {
  const scar = characters.find((c) => c.id === "scar")!;
  assert.deepEqual(categoriesFor(scar), ["animal-cartoon-characters", "cartoon-villains"]);
  const mickey = characters.find((c) => c.id === "mickey-mouse")!;
  assert.deepEqual(categoriesFor(mickey), ["classic-cartoon-characters", "animal-cartoon-characters"]);
  // 1960 is not classic (cutoff is "before 1960"); 1959 is.
  const fred = characters.find((c) => c.id === "fred-flintstone")!;
  assert.ok(!categoriesFor(fred).includes("classic-cartoon-characters"));
  const maleficent = characters.find((c) => c.id === "maleficent")!;
  assert.ok(categoriesFor(maleficent).includes("classic-cartoon-characters"));
});

test("every category has enough characters to be a useful page", () => {
  for (const slug of [
    "classic-cartoon-characters",
    "animal-cartoon-characters",
    "cartoon-villains",
    "cartoon-sidekicks",
    "tv-cartoon-characters",
  ] as const) {
    assert.ok(charactersIn(characters, slug).length >= 10, slug);
  }
});

test("hasActiveFilters ignores sort and whitespace", () => {
  assert.equal(hasActiveFilters(f({ sort: "newest", query: "   " })), false);
  assert.equal(hasActiveFilters(f({ role: "hero" })), true);
});

test("normalizeText strips accents", () => {
  assert.equal(normalizeText("  Gábor Csupó "), "gabor csupo");
});
