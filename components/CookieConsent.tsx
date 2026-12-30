"use client";

import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import {
  getConsentSnapshot,
  OPEN_SETTINGS_EVENT,
  parseConsent,
  saveConsent,
  subscribeToConsent,
} from "@/lib/consent";
import { siteConfig } from "@/lib/site-config";

/** Sentinel returned during server rendering so the banner never renders in static HTML. */
const SERVER_SNAPSHOT = "__server__";

const optionalCategories = [
  {
    key: "analytics" as const,
    title: "Analytics",
    description: "Would help us understand how visitors use the site, for example which pages are popular.",
  },
  {
    key: "marketing" as const,
    title: "Marketing",
    description: "Would be used for advertising or measuring advertising campaigns.",
  },
];

function servicesNote(list: readonly string[]): string {
  return list.length > 0 ? `Services: ${list.join(", ")}.` : "This site does not currently use any service in this category.";
}

export default function CookieConsent() {
  const raw = useSyncExternalStore(subscribeToConsent, getConsentSnapshot, () => SERVER_SNAPSHOT);
  const isServer = raw === SERVER_SNAPSHOT;
  const consent = isServer ? null : parseConsent(raw);
  const showBanner = !isServer && consent === null;

  const dialogRef = useRef<HTMLDialogElement>(null);
  const [draft, setDraft] = useState({ analytics: false, marketing: false });

  // Footer "Cookie Settings" (and the banner) open the dialog via a window event.
  useEffect(() => {
    const open = () => {
      const current = parseConsent(getConsentSnapshot());
      setDraft({ analytics: current?.analytics ?? false, marketing: current?.marketing ?? false });
      dialogRef.current?.showModal();
    };
    window.addEventListener(OPEN_SETTINGS_EVENT, open);
    return () => window.removeEventListener(OPEN_SETTINGS_EVENT, open);
  }, []);

  const choose = (choice: { analytics: boolean; marketing: boolean }) => {
    saveConsent(choice);
    dialogRef.current?.close();
  };

  const openSettings = () => window.dispatchEvent(new Event(OPEN_SETTINGS_EVENT));

  return (
    <>
      {showBanner && (
        <section
          aria-label="Cookie consent"
          className="fixed inset-x-0 bottom-0 z-50 border-t border-stone bg-paper shadow-[0_-4px_16px_rgba(0,0,0,0.06)]"
        >
          <div className="container-page flex flex-col gap-3 py-3 sm:py-4 lg:flex-row lg:items-center lg:justify-between">
            <p className="max-w-2xl text-sm text-ink">
              We use browser storage only to remember your preferences, like this choice. Optional analytics and
              marketing cookies are off by default, and this site does not currently use any.{" "}
              <Link href="/privacy-policy" className="text-link">Privacy Policy</Link>
            </p>
            <div className="grid grid-cols-3 gap-2 sm:flex sm:flex-wrap">
              <button type="button" className="btn btn-secondary px-2 text-sm sm:px-4" onClick={openSettings}>
                Cookie Settings
              </button>
              <button type="button" className="btn btn-secondary px-2 text-sm sm:px-4" onClick={() => choose({ analytics: false, marketing: false })}>
                Reject Optional
              </button>
              <button type="button" className="btn btn-primary px-2 text-sm sm:px-4" onClick={() => choose({ analytics: true, marketing: true })}>
                Accept All
              </button>
            </div>
          </div>
        </section>
      )}

      <dialog
        ref={dialogRef}
        aria-labelledby="cookie-settings-title"
        className="m-auto w-[calc(100%-2rem)] max-w-lg rounded-xl border border-stone bg-paper p-0 text-ink shadow-xl backdrop:bg-black/40"
      >
        <form
          method="dialog"
          className="p-6"
          onSubmit={(e) => {
            e.preventDefault();
            choose(draft);
          }}
        >
          <h2 id="cookie-settings-title" className="text-xl font-bold">Cookie settings</h2>
          <p className="mt-2 text-sm text-muted">
            Choose which optional categories you allow. You can change this at any time from the Cookie Settings link
            in the footer.
          </p>

          <fieldset className="mt-5 space-y-3">
            <legend className="sr-only">Cookie categories</legend>

            <div className="rounded-lg border border-stone bg-sand p-4">
              <div className="flex items-center justify-between gap-4">
                <p className="font-semibold">Necessary storage</p>
                <span className="text-xs font-semibold uppercase tracking-wide text-muted">Always on</span>
              </div>
              <p className="mt-1 text-sm text-muted">
                Remembers your cookie choice so this banner does not reappear on every page, and your theme if you
                change it. Stored in your browser&apos;s local storage; nothing is sent to us.
              </p>
            </div>

            {optionalCategories.map((cat) => (
              <div key={cat.key} className="rounded-lg border border-stone p-4">
                <div className="flex items-center justify-between gap-4">
                  <label htmlFor={`consent-${cat.key}`} className="font-semibold">
                    {cat.title} <span className="font-normal text-muted">(optional)</span>
                  </label>
                  <input
                    id={`consent-${cat.key}`}
                    type="checkbox"
                    role="switch"
                    className="h-5 w-5 accent-[var(--color-accent)]"
                    checked={draft[cat.key]}
                    onChange={(e) => setDraft((d) => ({ ...d, [cat.key]: e.target.checked }))}
                    aria-describedby={`consent-${cat.key}-desc`}
                  />
                </div>
                <p id={`consent-${cat.key}-desc`} className="mt-1 text-sm text-muted">
                  {cat.description} {servicesNote(siteConfig.optionalServices[cat.key])}
                </p>
              </div>
            ))}
          </fieldset>

          <div className="mt-6 flex flex-wrap justify-end gap-2">
            <button type="button" className="btn btn-secondary" onClick={() => choose({ analytics: false, marketing: false })}>
              Reject Optional
            </button>
            <button type="submit" className="btn btn-primary">Save preferences</button>
          </div>
          <p className="mt-4 text-xs text-muted">
            Read more in our <Link href="/cookie-policy" className="text-link">Cookie Policy</Link>.
          </p>
        </form>
      </dialog>
    </>
  );
}
