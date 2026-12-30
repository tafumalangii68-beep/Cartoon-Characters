import Link from "next/link";
import { notFound } from "next/navigation";
import CategoryCards from "@/components/CategoryCards";
import CharacterTable from "@/components/CharacterTable";
import FaqList from "@/components/FaqList";
import FinderCta from "@/components/FinderCta";
import JsonLd from "@/components/JsonLd";
import PageHeader from "@/components/PageHeader";
import { categories } from "@/data/categories";
import { characters } from "@/data/characters";
import { categoryOrder, charactersIn } from "@/lib/finder";
import { buildMetadata, faqSchema, itemListSchema, webPageSchema } from "@/lib/seo";
import type { CategorySlug } from "@/types";
import type { StaticImageData } from "next/image";
import Illustration from "@/components/Illustration";
import bannerAnimal from "@/public/images/banner-animal.webp";
import bannerVillains from "@/public/images/banner-villains.webp";
import bannerSidekicks from "@/public/images/banner-sidekicks.webp";

/**
 * Original illustrations for category pages. Classic and TV have none yet: the drafts
 * supplied resembled real trademarked characters too closely to publish.
 */
const banners: Partial<Record<CategorySlug, { src: StaticImageData; alt: string }>> = {
  "animal-cartoon-characters": {
    src: bannerAnimal,
    alt: "Original cartoon animals walking together: a rabbit in overalls, a cat in a scarf, a duck with glasses, and a small mouse",
  },
  "cartoon-villains": {
    src: bannerVillains,
    alt: "Original cartoon villain in a top hat and cape rubbing his hands, with a castle under the moon behind him",
  },
  "cartoon-sidekicks": {
    src: bannerSidekicks,
    alt: "Original fox hero with a scarf standing confidently beside a nervous sidekick holding a map",
  },
};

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
  return buildMetadata({ title: cat.title, description: cat.metaDescription, path: `/categories/${slug}`, absoluteTitle: true });
}

export default async function CategoryPage({ params }: PageProps<"/categories/[slug]">) {
  const { slug } = await params;
  const cat = getCategory(slug);
  if (!cat) notFound();

  const path = `/categories/${cat.slug}`;
  const members = charactersIn(characters, cat.slug);
  const examples = members.slice(0, 3).map((c) => c.name);

  return (
    <>
      <JsonLd
        data={[
          webPageSchema({ title: cat.title, description: cat.metaDescription, path }),
          itemListSchema(cat.h1, members.map((c) => c.name)),
          faqSchema(cat.faqs),
        ]}
      />
      <PageHeader
        crumbs={[
          { name: "Categories", path: "/categories" },
          { name: cat.h1, path },
        ]}
        title={cat.h1}
        intro={cat.definition}
      />

      <div className="container-page">
        {banners[cat.slug] && (
          <Illustration src={banners[cat.slug]!.src} alt={banners[cat.slug]!.alt} priority className="pt-8" />
        )}
        <section className="py-10" aria-labelledby="rule">
          <div className="card grid gap-4 p-5 sm:grid-cols-3">
            <div>
              <h2 id="rule" className="text-xs font-semibold uppercase tracking-wide text-muted">Inclusion rule</h2>
              <p className="mt-1 font-medium">{cat.inclusionRule}</p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-muted">Characters listed</p>
              <p className="mt-1 font-medium">{members.length} in our directory</p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-muted">Earliest to latest</p>
              <p className="mt-1 font-medium">
                {members[0].year}–{members[members.length - 1].year}
              </p>
            </div>
          </div>
        </section>

        <div className="prose-content">
          {cat.sections.map((s) => (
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
        </div>

        <section className="py-12" aria-labelledby="list">
          <h2 id="list" className="text-2xl font-bold tracking-tight">
            All {members.length} characters in this category
          </h2>
          <p className="mt-2 max-w-3xl text-muted">
            Listed in order of first appearance, starting with {examples.join(", ")}. Notes on disputed dates and
            credits are shown in the <Link href="/#finder" className="text-link">Character Finder</Link>.
          </p>
          <div className="mt-6">
            <CharacterTable list={members} caption={`${cat.h1}, ordered by year of first appearance`} />
          </div>
        </section>

        <section className="prose-content" aria-labelledby="misconceptions">
          <h2 id="misconceptions">Common misconceptions</h2>
          <dl className="mt-4 space-y-4">
            {cat.misconceptions.map((m) => (
              <div key={m.claim} className="card p-5">
                <dt className="font-semibold">&ldquo;{m.claim}&rdquo;</dt>
                <dd className="mt-1 text-muted">{m.reality}</dd>
              </div>
            ))}
          </dl>
          <h2>Limitations of this list</h2>
          <p>
            This page lists only the characters in our curated directory that match the rule above. It is not a
            ranking and does not include every character that could reasonably fit. Roles are based on each
            character&apos;s debut, so characters who changed over time may be described differently elsewhere.
          </p>
        </section>

        <div className="py-12">
          <FinderCta
            title="Filter these characters further"
            text={`Combine the ${cat.name.toLowerCase()} category with other filters, such as era or species, in the Character Finder.`}
          />
        </div>

        <section aria-labelledby="faq">
          <h2 id="faq" className="text-2xl font-bold tracking-tight">Frequently asked questions</h2>
          <div className="mt-6 max-w-3xl">
            <FaqList faqs={cat.faqs} />
          </div>
        </section>

        <section className="pt-14" aria-labelledby="related">
          <h2 id="related" className="text-2xl font-bold tracking-tight">Related categories</h2>
          <div className="mt-6">
            <CategoryCards slugs={cat.related} />
          </div>
          <p className="mt-6 text-muted">
            Next step: want to make a character of your own? Read the{" "}
            <Link href="/guides/how-to-create-a-cartoon-character" className="text-link">cartoon character design guide</Link>.
          </p>
        </section>
      </div>
    </>
  );
}
