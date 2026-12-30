"use client";

import { useEffect, useId, useRef, useState } from "react";
import type { NavItem } from "@/lib/site-config";
import HeaderSearch from "./HeaderSearch";
import NavLinks from "./NavLinks";
import ThemeToggle from "./ThemeToggle";

/** Hamburger menu shown below 1280px. On phones it also holds the search box and theme toggle. */
export default function MobileNav({ items }: { items: NavItem[] }) {
  const [open, setOpen] = useState(false);
  const menuId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const close = () => setOpen(false);

  // Close on Escape and return focus to the toggle button.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className="xl:hidden">
      <button
        ref={buttonRef}
        type="button"
        className="inline-flex h-10 items-center gap-2 rounded-full border border-stone bg-paper px-3.5 text-sm font-medium text-ink transition-colors hover:border-accent"
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => setOpen((v) => !v)}
      >
        <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
        </svg>
        <span>{open ? "Close" : "Menu"}</span>
      </button>

      <div
        id={menuId}
        hidden={!open}
        className="absolute inset-x-0 top-[4.25rem] z-40 max-h-[calc(100dvh-4.25rem)] overflow-y-auto border-b border-stone bg-cream shadow-lg"
      >
        <div className="container-page space-y-4 py-4">
          <div className="md:hidden">
            <HeaderSearch onSearch={close} />
          </div>
          <nav aria-label="Main">
            <NavLinks items={items} layout="column" onNavigate={close} />
          </nav>
          <div className="border-t border-stone pt-4 md:hidden">
            <ThemeToggle showLabel />
          </div>
        </div>
      </div>
    </div>
  );
}
