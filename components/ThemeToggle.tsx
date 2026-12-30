"use client";

import { useSyncExternalStore } from "react";
import { getTheme, setTheme, subscribeToTheme, type Theme } from "@/lib/theme";

/** Sun/moon button that switches between light and dark themes. */
export default function ThemeToggle({ showLabel = false, className = "" }: { showLabel?: boolean; className?: string }) {
  const theme = useSyncExternalStore<Theme>(subscribeToTheme, getTheme, () => "light");
  const next: Theme = theme === "dark" ? "light" : "dark";
  const label = `Switch to ${next} theme`;

  return (
    <button
      type="button"
      onClick={() => setTheme(next)}
      aria-label={showLabel ? undefined : label}
      title={label}
      className={`inline-flex h-10 items-center justify-center gap-2 rounded-full border border-stone bg-paper text-ink transition-colors hover:border-accent hover:text-accent ${showLabel ? "px-4" : "w-10"} ${className}`}
    >
      {/* Icons swap via CSS so server and client markup always match. */}
      <svg aria-hidden="true" className="h-[18px] w-[18px] dark:hidden" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
      </svg>
      <svg aria-hidden="true" className="hidden h-[18px] w-[18px] dark:block" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
      </svg>
      {showLabel && <span className="text-sm font-medium">{label}</span>}
    </button>
  );
}
