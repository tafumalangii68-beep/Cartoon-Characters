import type { Metadata } from "next";
import { siteConfig } from "./site-config";
import { plainText } from "./links";
import type { FaqItem } from "@/types";

/** Build an absolute, canonical URL from a path. Paths never end with a slash (except the root). */
export function absoluteUrl(path = "/"): string {
  const clean = path === "/" ? "" : "/" + path.replace(/^\/+|\/+$/g, "");
  return `${siteConfig.url}${clean}`;
}

interface PageMetaInput {
  /** Page-specific title. The brand is appended unless `absoluteTitle` is true. */
  title: string;
  description: string;
  path: string;
  absoluteTitle?: boolean;
  type?: "website" | "article";
  noIndex?: boolean;
  /** Page-specific social image (a static image import). Defaults to the site share image. */
  image?: { src: string; width: number; height: number };
  imageAlt?: string;
}

/** Default social image (public/images/og-cover.jpg). */
const DEFAULT_IMAGE = { src: "/images/og-cover.jpg", width: 1200, height: 630 };

/** Consistent metadata (title, description, canonical, Open Graph, Twitter) for every page. */
export function buildMetadata({
  title,
  description,
  path,
  absoluteTitle = false,
  type = "website",
  noIndex = false,
  image: img = DEFAULT_IMAGE,
  imageAlt,
}: PageMetaInput): Metadata {
  const fullTitle = absoluteTitle ? title : `${title} | ${siteConfig.name}`;
  const url = absoluteUrl(path);
  const image = { url: absoluteUrl(img.src), width: img.width, height: img.height, alt: imageAlt ?? `${siteConfig.name}: ${siteConfig.tagline}` };
  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: url },
    robots: noIndex ? { index: false, follow: true } : { index: true, follow: true },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      type,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [image.url],
    },
  };
}

/* ------------------------------------------------------------------ */
/* JSON-LD helpers. Only types backed by visible page content are used. */
/* ------------------------------------------------------------------ */

type JsonLd = Record<string, unknown>;

export function webSiteSchema(): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteConfig.url}/#website`,
    name: siteConfig.name,
    url: siteConfig.url,
    description: siteConfig.description,
    inLanguage: siteConfig.language,
  };
}

export function webPageSchema(input: { title: string; description: string; path: string }): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: input.title,
    description: input.description,
    url: absoluteUrl(input.path),
    inLanguage: siteConfig.language,
    isPartOf: { "@id": `${siteConfig.url}/#website` },
    dateModified: siteConfig.contentUpdated,
  };
}

export interface Crumb {
  name: string;
  path: string;
}

export function breadcrumbSchema(crumbs: Crumb[]): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: absoluteUrl(c.path),
    })),
  };
}

export function itemListSchema(name: string, items: string[]): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name,
    numberOfItems: items.length,
    itemListElement: items.map((item, i) => ({ "@type": "ListItem", position: i + 1, name: item })),
  };
}

export function faqSchema(faqs: FaqItem[]): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: plainText(f.answer) },
    })),
  };
}

/** The site itself as author/publisher (no invented people). */
const siteOrg = () => ({
  "@type": "Organization",
  name: siteConfig.name,
  url: siteConfig.url,
  logo: absoluteUrl("/images/logo.png"),
});

export function articleSchema(input: {
  title: string;
  description: string;
  path: string;
  published: string;
  type?: "Article" | "BlogPosting";
  image?: string;
}): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": input.type ?? "Article",
    headline: input.title,
    description: input.description,
    mainEntityOfPage: absoluteUrl(input.path),
    datePublished: input.published,
    dateModified: siteConfig.contentUpdated,
    inLanguage: siteConfig.language,
    isPartOf: { "@id": `${siteConfig.url}/#website` },
    author: siteOrg(),
    publisher: siteOrg(),
    ...(input.image ? { image: absoluteUrl(input.image) } : {}),
  };
}
