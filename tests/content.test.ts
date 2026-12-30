import { test } from "node:test";
import assert from "node:assert/strict";
import { characters } from "../data/characters.ts";
import { categoryList } from "../data/categories.ts";
import { finderFaqs, generalFaqs } from "../data/faqs.ts";
import { parseConsent, CONSENT_VERSION } from "../lib/consent.ts";

// Mojibake from a wrong-encoding save shows up as these sequences.
const MOJIBAKE = /â€|Ã[\u0080-¿]|Â/;

test("content contains no encoding damage", () => {
  const all = JSON.stringify([characters, categoryList, finderFaqs, generalFaqs]);
  assert.doesNotMatch(all, MOJIBAKE);
});

test("each category has distinct SEO title, description, and enough content", () => {
  assert.equal(new Set(categoryList.map((c) => c.title)).size, categoryList.length);
  assert.equal(new Set(categoryList.map((c) => c.metaDescription)).size, categoryList.length);
  for (const c of categoryList) {
    assert.ok(c.title.length <= 60, `${c.slug} title length ${c.title.length}`);
    assert.ok(c.metaDescription.length <= 160, `${c.slug} description length ${c.metaDescription.length}`);
    assert.ok(c.sections.length >= 3 && c.faqs.length >= 3, `${c.slug} content depth`);
    assert.ok(!c.related.includes(c.slug), `${c.slug} links to itself`);
  }
});

test("consent parsing rejects invalid or outdated values", () => {
  assert.equal(parseConsent(null), null);
  assert.equal(parseConsent("{bad json"), null);
  assert.equal(parseConsent(JSON.stringify({ version: CONSENT_VERSION - 1, analytics: true, marketing: true, updatedAt: "x" })), null);
  assert.equal(parseConsent(JSON.stringify({ version: CONSENT_VERSION, analytics: "yes", marketing: false, updatedAt: "x" })), null);
  const ok = parseConsent(JSON.stringify({ version: CONSENT_VERSION, analytics: false, marketing: true, updatedAt: "2026-12-30T00:00:00Z" }));
  assert.deepEqual(ok && { a: ok.analytics, m: ok.marketing, n: ok.necessary }, { a: false, m: true, n: true });
});
