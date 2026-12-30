import type { ReactNode } from "react";
import { LegalIcon } from "./Art";
import Breadcrumbs from "./Breadcrumbs";
import JsonLd from "./JsonLd";
import LegalToc from "./LegalToc";
import { webPageSchema } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";

/** Shared layout for the policy pages: icon hero, readable column, and an "On this page" sidebar. */
export default function LegalPage({
  title,
  description,
  path,
  intro,
  icon,
  showUpdated = true,
  children,
}: {
  title: string;
  description: string;
  path: string;
  intro?: ReactNode;
  icon: "privacy" | "terms" | "cookies" | "disclaimer";
  showUpdated?: boolean;
  children: ReactNode;
}) {
  return (
    <>
      <JsonLd data={webPageSchema({ title, description, path })} />
      <section className="relative overflow-hidden border-b border-stone bg-gradient-to-r from-mint/80 to-cream">
        <div aria-hidden="true" className="absolute inset-0 tex-dots opacity-50" />
        <div className="container-page relative flex flex-col-reverse items-start gap-6 py-10 sm:flex-row sm:items-center sm:justify-between sm:py-12">
          <div>
            <Breadcrumbs crumbs={[{ name: title, path }]} />
            <h1 className="mt-3 text-4xl sm:text-5xl">{title}</h1>
            {intro && <p className="mt-3 max-w-2xl text-lg text-muted">{intro}</p>}
            {showUpdated && <p className="mt-3 text-sm text-muted">Last updated: {siteConfig.contentUpdated}</p>}
          </div>
          <span className="grid h-24 w-24 shrink-0 place-items-center rounded-[1.75rem] border-[3px] border-accent-solid bg-paper shadow-[0_5px_0_0_var(--accent-solid)] sm:h-32 sm:w-32">
            <LegalIcon kind={icon} className="h-14 w-14 sm:h-20 sm:w-20" />
          </span>
        </div>
      </section>
      <div className="container-page grid grid-cols-1 gap-10 py-12 lg:grid-cols-[16rem_minmax(0,1fr)]">
        <aside className="order-last min-w-0 lg:order-first">
          <LegalToc />
        </aside>
        <div data-legal-body className="prose-content min-w-0 rounded-[var(--radius-card)] border border-stone bg-paper p-5 sm:p-10 [&>h2:first-child]:mt-0">
          {children}
        </div>
      </div>
    </>
  );
}
