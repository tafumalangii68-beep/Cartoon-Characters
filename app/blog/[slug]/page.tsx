import Link from "next/link";
import { notFound } from "next/navigation";
import BlogCover from "@/components/BlogCover";
import Breadcrumbs from "@/components/Breadcrumbs";
import CategoryCards from "@/components/CategoryCards";
import JsonLd from "@/components/JsonLd";
import { getPost, posts } from "@/data/posts";
import { absoluteUrl, buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";

export const dynamicParams = false;

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return buildMetadata({ title: post.seoTitle, description: post.description, path: `/blog/${slug}`, type: "article", absoluteTitle: true });
}

export default async function BlogPostPage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  const path = `/blog/${post.slug}`;
  const others = posts.filter((p) => p.slug !== post.slug);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: post.title,
          description: post.description,
          mainEntityOfPage: absoluteUrl(path),
          datePublished: post.published,
          dateModified: siteConfig.contentUpdated,
          inLanguage: siteConfig.language,
          isPartOf: { "@id": `${siteConfig.url}/#website` },
        }}
      />

      <header className="container-page pt-8">
        <Breadcrumbs crumbs={[{ name: "Blog", path: "/blog" }, { name: post.title, path }]} />
        <div className="mx-auto mt-6 max-w-3xl text-center">
          <p className="eyebrow bg-mint text-accent">{post.tag}</p>
          <h1 className="mt-4 text-3xl leading-tight sm:text-5xl">{post.title}</h1>
          <p className="mt-4 text-sm text-muted">
            Published {post.published} · {post.readMinutes} min read
          </p>
        </div>
        <BlogCover cover={post.cover} priority decorative={false} sizes="(min-width: 768px) 640px, 100vw" className="mx-auto mt-8 aspect-[5/2] max-w-2xl rounded-[2rem] border-[3px] border-[#2a2622] shadow-[0_6px_0_0_#2a2622]" />
      </header>

      <article className="container-page py-12">
        <div className="prose-content mx-auto">
          <p className="text-lg leading-relaxed">{post.intro}</p>
          {post.sections.map((s) => (
            <section key={s.heading}>
              <h2>{s.heading}</h2>
              {s.paragraphs.map((p) => (
                <p key={p.slice(0, 40)}>{p}</p>
              ))}
              {s.bullets && (
                <ul>
                  {s.bullets.map((b) => (
                    <li key={b.slice(0, 40)}>{b}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
          <p className="rounded-2xl bg-sand p-4 text-sm text-muted">
            Spotted a mistake? Corrections are welcome through the <Link href="/contact">contact page</Link>. Facts in
            this article match the entries in our <Link href="/character-finder">Character Finder</Link>.
          </p>
        </div>
      </article>

      <div className="container-page">
        <section aria-labelledby="related">
          <h2 id="related" className="text-2xl">Explore related categories</h2>
          <div className="mt-5">
            <CategoryCards slugs={post.related} />
          </div>
        </section>
        {others.length > 0 && (
          <section className="pt-12" aria-labelledby="more">
            <h2 id="more" className="text-2xl">More from the blog</h2>
            <ul className="mt-5 grid gap-4 md:grid-cols-2">
              {others.map((p) => (
                <li key={p.slug}>
                  <Link href={`/blog/${p.slug}`} className="group flex items-center gap-4 rounded-2xl border border-stone bg-paper p-3 transition-all hover:shadow-[var(--shadow-soft)]">
                    <BlogCover cover={p.cover} className="h-20 w-28 shrink-0 rounded-xl" />
                    <span>
                      <span className="block text-xs font-semibold uppercase tracking-wide text-accent">{p.tag}</span>
                      <span className="font-display font-semibold leading-snug group-hover:text-accent">{p.title}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </>
  );
}
