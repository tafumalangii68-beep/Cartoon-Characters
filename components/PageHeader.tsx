import type { ReactNode } from "react";
import Breadcrumbs from "./Breadcrumbs";
import type { Crumb } from "@/lib/seo";

/** Standard top-of-page block for inner pages: breadcrumbs, H1, and an intro. */
export default function PageHeader({
  crumbs,
  title,
  intro,
  meta,
}: {
  crumbs: Crumb[];
  title: string;
  intro?: ReactNode;
  meta?: ReactNode;
}) {
  return (
    <div className="border-b border-stone bg-sand">
      <div className="container-page py-10 sm:py-14">
        <Breadcrumbs crumbs={crumbs} />
        <h1 className="mt-4 max-w-3xl text-3xl font-bold tracking-tight sm:text-4xl">{title}</h1>
        {intro && <div className="mt-4 max-w-3xl text-lg text-muted">{intro}</div>}
        {meta && <div className="mt-4 text-sm text-muted">{meta}</div>}
      </div>
    </div>
  );
}
