import Link from "next/link";
import BlogCover from "@/components/BlogCover";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import { Sparkle } from "@/components/Art";
import { posts } from "@/data/posts";
import { absoluteUrl, buildMetadata, webPageSchema } from "@/lib/seo";

const title = "Cartoon Characters Blog";
const description =
  "Articles about cartoon characters and animation history: how debut dates work, the golden age of American animation, character design conventions, and more.";

export const metadata = buildMetadata({ title, description, path: "/blog" });

const sorted = [...posts].sort((a, b) => b.published.localeCompare(a.published));

export default function BlogIndexPage() {
  const [lead, ...rest] = sorted;
  return (
    <>
      <JsonLd
        data={[
          webPageSchema({ title, description, path: "/blog" }),
          {
            "@context": "https://schema.org",
            "@type": "Blog",
            name: title,
            url: absoluteUrl("/blog"),
            blogPost: sorted.map((p) => ({ "@type": "BlogPosting", headline: p.title, url: absoluteUrl(`/blog/${p.slug}`), datePublished: p.published })),
          },
        ]}
      />

      <section className="relative overflow-hidden border-b border-stone bg-gradient-to-br from-[#fbf0c6] via-cream to-mint dark:from-[#36301a] dark:via-cream dark:to-[#1f3a34]">
        <Sparkle className="absolute right-[10%] top-10 h-6 w-6 text-accent/40" />
        <div className="container-page relative py-12 sm:py-14">
          <Breadcrumbs crumbs={[{ name: "Blog", path: "/blog" }]} />
          <p className="eyebrow mt-4 bg-paper text-accent">Stories & explainers</p>
          <h1 className="mt-3 text-4xl sm:text-5xl">Cartoon Characters Blog</h1>
          <p className="mt-3 max-w-2xl text-lg text-muted">
            Short, carefully checked articles about animation history and character design, written to go deeper than
            the directory.
          </p>
        </div>
      </section>

      <div className="container-page py-12">
        {/* Lead story */}
        <Link
          href={`/blog/${lead.slug}`}
          className="group grid overflow-hidden rounded-[2rem] border border-stone bg-paper shadow-[var(--shadow-soft)] transition-shadow hover:shadow-[var(--shadow-lift)] md:grid-cols-2"
        >
          <BlogCover cover={lead.cover} className="aspect-[16/10] md:aspect-auto md:min-h-72" />
          <div className="flex flex-col justify-center p-6 sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-wide text-accent">{lead.tag} · {lead.readMinutes} min read</p>
            <h2 className="mt-2 text-2xl leading-snug group-hover:text-accent sm:text-3xl">{lead.title}</h2>
            <p className="mt-3 text-muted">{lead.description}</p>
            <p className="mt-4 text-sm font-semibold text-accent">Read the article →</p>
          </div>
        </Link>

        <ul className="mt-8 grid gap-6 md:grid-cols-2">
          {rest.map((p) => (
            <li key={p.slug}>
              <Link
                href={`/blog/${p.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-[var(--radius-card)] border border-stone bg-paper transition-all hover:-translate-y-1 hover:shadow-[var(--shadow-lift)]"
              >
                <BlogCover cover={p.cover} className="aspect-[16/9]" />
                <div className="flex flex-1 flex-col p-5">
                  <p className="text-xs font-semibold uppercase tracking-wide text-accent">{p.tag} · {p.readMinutes} min read</p>
                  <h2 className="mt-2 text-xl leading-snug group-hover:text-accent">{p.title}</h2>
                  <p className="mt-2 text-sm text-muted">{p.description}</p>
                  <p className="mt-auto pt-4 text-sm font-semibold text-accent">Read the article →</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
