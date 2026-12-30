import { test } from "node:test";
import assert from "node:assert/strict";
import { posts } from "../data/posts.ts";
import { categoryOrder } from "../lib/finder.ts";

test("blog posts have unique slugs, titles and descriptions", () => {
  for (const key of ["slug", "seoTitle", "description"] as const) {
    assert.equal(new Set(posts.map((p) => p[key])).size, posts.length, key);
  }
});

test("blog post metadata is valid", () => {
  for (const p of posts) {
    assert.match(p.slug, /^[a-z0-9-]+$/);
    assert.match(p.published, /^\d{4}-\d{2}-\d{2}$/);
    assert.ok(p.seoTitle.length <= 60, `${p.slug} seoTitle length ${p.seoTitle.length}`);
    assert.ok(p.description.length <= 170, `${p.slug} description length`);
    assert.ok(p.sections.length >= 3, `${p.slug} needs real content`);
    for (const r of p.related) assert.ok(categoryOrder.includes(r), `${p.slug} related ${r}`);
  }
});

test("blog content has no encoding damage", () => {
  assert.doesNotMatch(JSON.stringify(posts), /â€|Ã[\u0080-¿]|Â/);
});
