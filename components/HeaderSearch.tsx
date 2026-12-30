"use client";

import { useRouter } from "next/navigation";
import { useId, useState } from "react";
import { MAX_QUERY_LENGTH } from "@/lib/finder";

/**
 * Site-wide search box. It does not search by itself: it hands the query to the
 * homepage Character Finder (/?q=...#finder), which does the filtering. Without
 * JavaScript, the form still submits to the homepage as a normal GET request.
 */
export default function HeaderSearch({ className = "", onSearch }: { className?: string; onSearch?: () => void }) {
  const router = useRouter();
  const [value, setValue] = useState("");
  const id = useId();

  return (
    <form
      role="search"
      action="/"
      method="get"
      className={className}
      onSubmit={(e) => {
        e.preventDefault();
        const q = value.trim().slice(0, MAX_QUERY_LENGTH);
        router.push(q ? `/?q=${encodeURIComponent(q)}#finder` : "/#finder");
        onSearch?.();
      }}
    >
      <label htmlFor={id} className="sr-only">
        Search cartoon characters
      </label>
      <div className="relative">
        <svg aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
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
          placeholder="Search cartoon characters..."
          autoComplete="off"
          enterKeyHint="search"
          className="h-10 w-full rounded-full border border-stone bg-paper pl-9 pr-4 text-sm text-ink placeholder:text-muted transition-colors hover:border-stone-dark focus:border-accent focus-visible:outline-offset-0"
        />
      </div>
    </form>
  );
}
