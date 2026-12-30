"use client";

import { useId, useState } from "react";
import { normalizeText } from "@/lib/finder";
import type { FaqItem } from "@/types";
import FaqList from "./FaqList";

/** Searchable, grouped FAQ accordions for the help center. */
export default function FaqSearch({ groups }: { groups: { title: string; faqs: FaqItem[] }[] }) {
  const [query, setQuery] = useState("");
  const id = useId();
  const q = normalizeText(query);
  const filtered = groups
    .map((g) => ({ ...g, faqs: q ? g.faqs.filter((f) => normalizeText(`${f.question} ${f.answer}`).includes(q)) : g.faqs }))
    .filter((g) => g.faqs.length > 0);
  const count = filtered.reduce((n, g) => n + g.faqs.length, 0);

  return (
    <div>
      <div className="relative mx-auto max-w-2xl">
        <label htmlFor={id} className="sr-only">Search questions</label>
        <svg aria-hidden="true" className="pointer-events-none absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2 text-muted" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
          <circle cx="11" cy="11" r="7" />
          <path d="M20 20l-3.5-3.5" />
        </svg>
        <input
          id={id}
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search for a question..."
          maxLength={80}
          className="field h-14 rounded-full border-2 border-accent-solid pl-12 text-base shadow-[var(--shadow-lift)]"
        />
      </div>
      <p aria-live="polite" className="mt-3 text-center text-sm text-muted">
        {q ? `${count} question${count === 1 ? "" : "s"} match “${query.trim()}”` : ""}
      </p>

      <div className="mt-8 space-y-10">
        {filtered.map((g) => (
          <section key={g.title} aria-label={g.title}>
            <h2 className="flex items-center gap-2 text-2xl">
              <span aria-hidden="true" className="h-6 w-1.5 rounded-full bg-accent-solid" />
              {g.title}
            </h2>
            <div className="mt-4">
              <FaqList faqs={g.faqs} />
            </div>
          </section>
        ))}
        {filtered.length === 0 && (
          <div className="rounded-2xl bg-sand p-6 text-center">
            <p>No questions match that search.</p>
            <button type="button" className="btn btn-secondary mt-3" onClick={() => setQuery("")}>Show all questions</button>
          </div>
        )}
      </div>
    </div>
  );
}
