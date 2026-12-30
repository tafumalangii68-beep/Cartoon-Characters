import type { MetadataRoute } from "next";
import { posts } from "@/data/posts";
import { categoryOrder } from "@/lib/finder";
import { absoluteUrl } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";

/** Only canonical, indexable pages. The 404 page is intentionally excluded. */
const staticRoutes = [
  "/",
  "/character-finder",
  "/categories",
  ...categoryOrder.map((slug) => `/categories/${slug}`),
  "/guides/how-to-create-a-cartoon-character",
  "/blog",
  ...posts.map((p) => `/blog/${p.slug}`),
  "/faq",
  "/about",
  "/contact",
  "/privacy-policy",
  "/terms-and-conditions",
  "/cookie-policy",
  "/disclaimer",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date(`${siteConfig.contentUpdated}T00:00:00Z`);
  return staticRoutes.map((path) => ({ url: absoluteUrl(path), lastModified }));
}
