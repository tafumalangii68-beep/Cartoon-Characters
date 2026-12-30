"use client";

import { useSyncExternalStore, type ReactNode } from "react";
import { getConsentSnapshot, parseConsent, subscribeToConsent, type OptionalCategory } from "@/lib/consent";

/**
 * Renders its children only after the visitor has consented to `category`.
 * Wrap any future analytics or marketing <Script> in this component so it can
 * never load before consent. Not used yet: the site has no optional scripts.
 *
 * @example
 * <ConsentGate category="analytics"><Script src="..." /></ConsentGate>
 */
export default function ConsentGate({ category, children }: { category: OptionalCategory; children: ReactNode }) {
  const raw = useSyncExternalStore(subscribeToConsent, getConsentSnapshot, () => null);
  const consent = parseConsent(raw);
  return consent?.[category] ? <>{children}</> : null;
}
