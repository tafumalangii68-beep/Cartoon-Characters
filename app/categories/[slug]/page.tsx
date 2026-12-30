import Link from "next/link";
import { notFound } from "next/navigation";
import CategoryCards from "@/components/CategoryCards";
import CharacterCollection from "@/components/CharacterCollection";
import CharacterTable from "@/components/CharacterTable";
import { CategoryDesignNote, CategoryHero, CategorySignature } from "@/components/CategoryThemes";
import FaqList from "@/components/FaqList";
import JsonLd from "@/components/JsonLd";
import { categories } from "@/data/categories";
import { characters } from "@/data/characters";
import { categoryOrder, charactersIn } from "@/lib/finder";
import { buildMetadata, faqSchema, itemListSchema, webPageSchema } from "@/lib/seo";
import { decadeGroups, SIDEKICK_PARTNERS, speciesGroups, VILLAIN_TYPES, type Group } from "@/lib/showcase";
import { finderUrl } from "@/lib/site-config";
import type { CategorySlug, Character } from "@/types";
import BlogCover from "@/components/BlogCover";
import RichText from "@/components/RichText";
import { posts } from "@/data/posts";
import { categoryHeroImage } from "@/components/CategoryThemes";

/** All five category pages are prerendered at build time; any other slug returns a real 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  return categoryOrder.map((slug) => ({ slug }));
}

function getCategory(slug: string) {
  return categoryOrder.includes(slug as CategorySlug) ? categories[slug as CategorySlug] : null;
}

export async function generateMetadata({ params }: PageProps<"/categories/[slug]">) {
  const { slug } = await params;
  const cat = getCategory(slug);
  if (!cat) return {};
  const hero = categoryHeroImage[cat.slug];
  return buildMetadata({ title: cat.title, description: cat.metaDescription, path: `/categories/${slug}`, absoluteTitle: true, image: hero.src, imageAlt: hero.alt });
}

/** Filter chips for each category's collection. */
function collectionConfig(slug: CategorySlug, members: Character[]): { groups: Group[]; chipLabel: string; allLabel: string; extra?: Record<string, string> } {
  switch (slug) {
    case "classic-cartoon-characters":
      return { groups: decadeGroups(members), chipLabel: "Filter by decade", allLabel: "All decades" };
    case "animal-cartoon-characters":
      return { groups: speciesGroups(members), chipLabel: "Filter by species", allLabel: "All animals" };
    case "cartoon-villains":
      return {
        groups: VILLAIN_TYPES.map((t) => ({ key: t.key, label: t.label, ids: t.ids.filter((id) => members.some((m) => m.id === id)) })),
        chipLabel: "Filter by villain type",
        allLabel: "All villains",
      };
    case "cartoon-sidekicks": {
      const ids = (side: "hero" | "villain") => members.filter((c) => SIDEKICK_PARTNERS[c.id]?.side === side).map((c) => c.id);
      return {
        groups: [
          { key: "hero", label: "Hero's sidekicks", ids: ids("hero") },
          { key: "villain", label: "Villain's sidekicks", ids: ids("villain") },
        ],
        chipLabel: "Filter by partner",
        allLabel: "All sidekicks",
        extra: Object.fromEntries(Object.entries(SIDEKICK_PARTNERS).map(([id, p]) => [id, `Partner: ${p.partner}`])),
      };
    }
    case "tv-cartoon-characters":
      return { groups: decadeGroups(members), chipLabel: "Filter by decade", allLabel: "All decades" };
  }
}

/** Accent styling for the misconception cards, per theme. */
const mythTone: Record<CategorySlug, string> = {
  "classic-cartoon-characters": "border-[#d9c18e] bg-[#faf2df] dark:border-[#4a3d25] dark:bg-[#2a2318]",
  "animal-cartoon-characters": "border-[#b9d6aa] bg-[#eef6e7] dark:border-[#2f4a33] dark:bg-[#1b2a1e]",
  "cartoon-villains": "border-[#cdbdf0] bg-[#f3eefc] dark:border-[#3d3260] dark:bg-[#231d33]",
  "cartoon-sidekicks": "border-[#2a2622] bg-[#fff6cf] shadow-[4px_4px_0_0_#2a2622] dark:bg-[#3a3216]",
  "tv-cartoon-characters": "border-[#f0b9a3] bg-[#fdf0ea] dark:border-[#5a3a30] dark:bg-[#2e211e]",
};

export default async function CategoryPage({ params }: PageProps<"/categories/[slug]">) {
  const { slug } = await params;
  const cat = getCategory(slug);
  if (!cat) notFound();

  const path = `/categories/${cat.slug}`;
  const members = charactersIn(characters, cat.slug);
  const config = collectionConfig(cat.slug, members);
  const relatedPosts = posts.filter((p) => p.related.includes(cat.slug));

  return (
    <>
      <JsonLd
        data={[
          webPageSchema({ title: cat.title, description: cat.metaDescription, path }),
          itemListSchema(cat.h1, members.map((c) => c.name)),
          faqSchema(cat.faqs),
        ]}
      />

      <CategoryHero cat={cat} members={members} />

      <div className="container-page">
        {/* Quick facts */}
        <section aria-label="At a glance" className="-mt-6 relative z-10 grid gap-3 rounded-[var(--radius-card)] border border-stone bg-paper p-5 shadow-[var(--shadow-lift)] sm:grid-cols-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-muted">Inclusion rule</p>
            <p className="mt-1 font-medium">{cat.inclusionRule}</p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-muted">Characters listed</p>
            <p className="mt-1 font-display text-2xl font-semibold text-accent">{members.length}</p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-muted">Earliest to latest</p>
            <p className="mt-1 font-display text-2xl font-semibold text-accent">{members[0].year}–{members[members.length - 1].year}</p>
          </div>
        </section>

        {/* Collection */}
        <section id="collection" aria-labelledby="collection-h" className="scroll-mt-24 py-12">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <h2 id="collection-h" className="text-3xl">The collection</h2>
            <Link href={finderUrl({ category: cat.slug })} className="btn btn-secondary text-sm">Open in Character Finder →</Link>
          </div>
          <div className="mt-5">
            <CharacterCollection list={members} {...config} />
          </div>
        </section>

        <CategorySignature cat={cat} members={members} />

        <CategoryDesignNote cat={cat} />

        {/* Editorial write-up */}
        <div className="grid gap-x-12 lg:grid-cols-[minmax(0,1fr)_18rem]">
          <div className="prose-content">
            {cat.sections.map((s) => (
              <section key={s.heading}>
                <h2>{s.heading}</h2>
                {s.paragraphs.map((p) => (
                  <p key={p.slice(0, 40)}><RichText text={p} /></p>
                ))}
                {s.bullets && (
                  <ul>
                    {s.bullets.map((b) => (
                      <li key={b.slice(0, 40)}><RichText text={b} /></li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>
          <aside className="mt-10 lg:mt-10">
            <div className="rounded-[var(--radius-card)] border border-stone bg-paper p-5 lg:sticky lg:top-24">
              <p className="font-display text-lg font-semibold">On this page</p>
              <ul className="mt-3 space-y-2 text-sm">
                <li><a className="text-link" href="#collection">The collection</a></li>
                <li><a className="text-link" href="#list">Full list</a></li>
                <li><a className="text-link" href="#misconceptions">Common misconceptions</a></li>
                <li><a className="text-link" href="#faq">FAQ</a></li>
              </ul>
            </div>
          </aside>
        </div>

        {/* Full list (crawlable table) */}
        <section className="py-12" aria-labelledby="list">
          <h2 id="list" className="text-3xl">All {members.length} characters in this category</h2>
          <p className="mt-2 max-w-3xl text-muted">Listed in order of first appearance. Pick a name in the collection above to see notes on disputed dates and credits.</p>
          <div className="mt-6">
            <CharacterTable list={members} caption={`${cat.h1}, ordered by year of first appearance`} />
          </div>
        </section>

        {/* Misconceptions */}
        <section aria-labelledby="misconceptions">
          <h2 id="misconceptions" className="text-3xl">Common misconceptions</h2>
          <dl className="mt-6 grid gap-4 md:grid-cols-2">
            {cat.misconceptions.map((m) => (
              <div key={m.claim} className={`rounded-[var(--radius-card)] border-2 p-5 ${mythTone[cat.slug]}`}>
                <dt className="flex gap-2 font-semibold">
                  <span aria-hidden="true" className="font-display text-danger">✕</span> &ldquo;{m.claim}&rdquo;
                </dt>
                <dd className="mt-2 flex gap-2 text-muted">
                  <span aria-hidden="true" className="font-display text-accent">✓</span> <span><RichText text={m.reality} /></span>
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-6 max-w-3xl text-sm text-muted">
            This page lists only the characters in our curated directory that match the rule above. It is not a ranking,
            and roles are based on each character&apos;s debut, so characters who changed over time may be described
            differently elsewhere.
          </p>
        </section>

        {/* FAQ */}
        <section className="pt-14" aria-labelledby="faq">
          <h2 id="faq" className="text-3xl">Frequently asked questions</h2>
          <div className="mt-6 max-w-3xl">
            <FaqList faqs={cat.faqs} />
          </div>
        </section>

        {/* Related articles */}
        {relatedPosts.length > 0 && (
          <section className="pt-14" aria-labelledby="reading">
            <h2 id="reading" className="text-3xl">Related articles</h2>
            <ul className="mt-6 grid gap-4 md:grid-cols-3">
              {relatedPosts.map((p) => (
                <li key={p.slug}>
                  <Link href={`/blog/${p.slug}`} className="group flex h-full flex-col overflow-hidden rounded-[var(--radius-card)] border border-stone bg-paper transition-all hover:-translate-y-1 hover:shadow-[var(--shadow-lift)]">
                    <BlogCover cover={p.cover} className="aspect-[5/2]" />
                    <span className="p-4">
                      <span className="block text-xs font-semibold uppercase tracking-wide text-accent">{p.tag}</span>
                      <span className="mt-1 block font-display font-semibold leading-snug group-hover:text-accent">{p.title}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Related */}
        <section className="pt-14" aria-labelledby="related">
          <h2 id="related" className="text-3xl">Related categories</h2>
          <div className="mt-6">
            <CategoryCards slugs={cat.related} />
          </div>
          <p className="mt-6 text-muted">
            Want to make a character of your own? Read the{" "}
            <Link href="/guides/how-to-create-a-cartoon-character" className="text-link">cartoon character design guide</Link>.
          </p>
        </section>
      </div>
    </>
  );
}
