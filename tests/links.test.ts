import { test } from "node:test";
import assert from "node:assert/strict";
import { categoryList } from "../data/categories.ts";
import { finderFaqs, generalFaqs } from "../data/faqs.ts";
import { posts } from "../data/posts.ts";
import { categoryOrder } from "../lib/finder.ts";
import { linkTargets, plainText } from "../lib/links.ts";

// Every page that exists on the site.
const ROUTES = new Set([
  "/", "/character-finder", "/categories", "/blog", "/faq", "/about", "/contact",
  "/privacy-policy", "/terms-and-conditions", "/cookie-policy", "/disclaimer",
  "/guides/how-to-create-a-cartoon-character",
  ...categoryOrder.map((s) => `/categories/${s}`),
  ...posts.map((p) => `/blog/${p.slug}`),
]);

const allText = (): string[] => [
  ...posts.flatMap((p) => [p.intro, ...p.sections.flatMap((s) => [...s.paragraphs, ...(s.bullets ?? [])])]),
  ...categoryList.flatMap((c) => [
    ...c.sections.flatMap((s) => [...s.paragraphs, ...(s.bullets ?? [])]),
    ...c.misconceptions.map((m) => m.reality),
    ...c.faqs.map((f) => f.answer),
  ]),
  ...finderFaqs.map((f) => f.answer),
  ...generalFaqs.map((f) => f.answer),
];

test("every in-content link points to a real page", () => {
  const targets = allText().flatMap(linkTargets);
  assert.ok(targets.length >= 25, `expected plenty of internal links, found ${targets.length}`);
  for (const t of targets) {
    const path = t.split(/[?#]/)[0];
    assert.ok(ROUTES.has(path), `broken internal link: ${t}`);
  }
});

test("every blog post and category page receives in-content links", () => {
  const targets = new Set(allText().flatMap(linkTargets).map((t) => t.split(/[?#]/)[0]));
  for (const p of posts) assert.ok(targets.has(`/blog/${p.slug}`), `no in-content link to /blog/${p.slug}`);
  for (const s of categoryOrder) assert.ok(targets.has(`/categories/${s}`), `no in-content link to /categories/${s}`);
  for (const page of ["/about", "/character-finder", "/guides/how-to-create-a-cartoon-character", "/contact"]) {
    assert.ok(targets.has(page), `no in-content link to ${page}`);
  }
});

test("plainText strips link syntax for structured data", () => {
  assert.equal(plainText("See the [cookie policy](/cookie-policy) for details"), "See the cookie policy for details");
  for (const t of allText()) assert.doesNotMatch(plainText(t), /\]\(\//);
});
