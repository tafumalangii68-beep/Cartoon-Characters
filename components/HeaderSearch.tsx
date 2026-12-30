"use client";

import { useRouter } from "next/navigation";
import { useId, useState } from "react";
import { MAX_QUERY_LENGTH } from "@/lib/finder";
import { FINDER_PATH, finderUrl } from "@/lib/site-config";

/**
 * Site-wide search box (header, and a large version in page heroes). It does not
 * search by itself: it hands the query to the Character Finder
 * (/character-finder?q=...), which does the filtering. Without JavaScript, the
 * form still submits there as a normal GET request.
 */
export default function HeaderSearch({
  className = "",
  onSearch,
  size = "sm",
}: {
  className?: string;
  onSearch?: () => void;
  size?: "sm" | "lg";
}) {
  const router = useRouter();
  const [value, setValue] = useState("");
  const id = useId();
  const lg = size === "lg";

  return (
    <form
      role="search"
      action={FINDER_PATH}
      method="get"
      className={className}
      onSubmit={(e) => {
        e.preventDefault();
        const q = value.trim().slice(0, MAX_QUERY_LENGTH);
        router.push(finderUrl({ q }));
        onSearch?.();
      }}
    >
      <label htmlFor={id} className="sr-only">
        Search cartoon characters
      </label>
      <div className={`relative ${lg ? "flex items-center rounded-full border-2 border-accent-solid bg-paper p-1.5 shadow-[var(--shadow-lift)]" : ""}`}>
        <svg aria-hidden="true" className={`pointer-events-none absolute top-1/2 -translate-y-1/2 text-muted ${lg ? "left-5 h-5 w-5" : "left-3 h-4 w-4"}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
          <circle cx="11" cy="11" r="7" />
          <path d="M20 20l-3.5-3.5" />
        </svg>
        <input
          id={id}
          name="q"
          type="search"
          value={value}
          maxLength={MAX_QUERY_LENGTH}
          onChange={(e) => setValue(e.target.value)}
          placeholder={lg ? "Search for a cartoon character..." : "Search characters..."}
          autoComplete="off"
          enterKeyHint="search"
          className={
            lg
              ? "h-12 min-w-0 flex-1 rounded-full bg-transparent pl-11 pr-3 text-base text-ink placeholder:text-muted focus-visible:outline-offset-4"
              : "h-10 w-full rounded-full border border-stone bg-paper pl-9 pr-4 text-sm text-ink placeholder:text-muted transition-colors hover:border-stone-dark focus:border-accent focus-visible:outline-offset-0"
          }
        />
        {lg && (
          <button type="submit" className="btn btn-primary h-12 shrink-0 px-6 sm:px-8">
            Search
          </button>
        )}
      </div>
    </form>
  );
}
