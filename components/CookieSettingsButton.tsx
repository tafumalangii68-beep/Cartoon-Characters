"use client";

import { openCookieSettings } from "@/lib/consent";

/** Footer control that reopens the cookie settings dialog. */
export default function CookieSettingsButton({ className = "text-muted hover:text-ink" }: { className?: string }) {
  return (
    <button type="button" onClick={openCookieSettings} className={`cursor-pointer text-left ${className}`}>
      Cookie Settings
    </button>
  );
}
