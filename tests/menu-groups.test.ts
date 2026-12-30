import { test } from "node:test";
import assert from "node:assert/strict";
import { characters } from "../data/characters.ts";
import { emptyFilters, filterCharacters } from "../lib/finder.ts";

// The header menu links these searches; each must return real characters.
const search = (q: string) => filterCharacters(characters, { ...emptyFilters, query: q }).map((c) => c.name);

test("header menu groups are not empty", () => {
  assert.ok(search("alien").length >= 4, "aliens");
  assert.ok(search("monster").length >= 4, "monsters");
  assert.ok(search("princess").length >= 5, "princesses");
  assert.ok(search("superhero").length >= 6, "superheroes");
  assert.ok(filterCharacters(characters, { ...emptyFilters, kind: "other" }).length >= 10, "fantasy");
});

test("menu searches match the intended characters", () => {
  assert.ok(search("alien").includes("Stitch"));
  assert.ok(search("monster").includes("Sulley"));
  assert.ok(search("princess").includes("Cinderella"));
  assert.ok(search("superhero").includes("Superman"));
  assert.ok(search("superhero").includes("Mighty Mouse"));
});
