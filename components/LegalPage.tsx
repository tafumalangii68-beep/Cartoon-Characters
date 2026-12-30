import type { ReactNode } from "react";
import JsonLd from "./JsonLd";
import PageHeader from "./PageHeader";
import { webPageSchema } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";

/** Shared layout for About, legal, and policy pages. */
export default function LegalPage({
  title,
  description,
  path,
  intro,
  showUpdated = true,
  children,
}: {
  title: string;
  description: string;
  path: string;
  intro?: ReactNode;
  showUpdated?: boolean;
  children: ReactNode;
}) {
  return (
    <>
      <JsonLd data={webPageSchema({ title, description, path })} />
      <PageHeader
        crumbs={[{ name: title, path }]}
        title={title}
        intro={intro}
        meta={showUpdated ? <>Last updated: {siteConfig.contentUpdated}</> : undefined}
      />
      <div className="container-page py-12">
        <div className="prose-content">{children}</div>
      </div>
    </>
  );
}
