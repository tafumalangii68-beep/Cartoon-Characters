"use client";

import type { ReactNode } from "react";
import { openCookieSettings } from "@/lib/consent";

/** Control that reopens the cookie settings dialog (footer, policy pages). */
export default function CookieSettingsButton({
  className = "text-muted hover:text-ink",
  children,
}: {
  className?: string;
  children?: ReactNode;
}) {
  return (
    <button type="button" onClick={openCookieSettings} className={`cursor-pointer text-left ${className}`}>
      Cookie Settings
      {children}
    </button>
  );
}
