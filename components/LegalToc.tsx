"use client";

import { useEffect, useSyncExternalStore } from "react";

const slug = (t: string) => t.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const SELECTOR = "[data-legal-body] h2";

function readHeadings(): string {
  return JSON.stringify([...document.querySelectorAll(SELECTOR)].map((h) => h.textContent ?? ""));
}
const noopSubscribe = () => () => {};

/** "On this page" list built from the legal page's h2 headings. */
export default function LegalToc() {
  const raw = useSyncExternalStore(noopSubscribe, readHeadings, () => "[]");
  const headings = JSON.parse(raw) as string[];

  // Give each heading a stable id so the links work.
  useEffect(() => {
    document.querySelectorAll(SELECTOR).forEach((h) => {
      if (!h.id) h.id = slug(h.textContent ?? "");
    });
  }, [raw]);

  if (headings.length === 0) return null;
  return (
    <nav aria-label="On this page" className="rounded-[var(--radius-card)] border border-stone bg-paper p-5 lg:sticky lg:top-24">
      <p className="font-display text-lg font-semibold">On this page</p>
      <ol className="mt-3 space-y-1.5 text-sm">
        {headings.map((h, i) => (
          <li key={h} className="flex gap-2">
            <span className="text-muted">{i + 1}.</span>
            <a href={`#${slug(h)}`} className="text-ink hover:text-accent hover:underline">{h.replace(/^\d+\.\s*/, "")}</a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
