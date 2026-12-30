import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import heroImage from "@/public/images/hero-finder.webp";
import CharacterFinder from "@/components/CharacterFinder";
import FinderFromUrl from "@/components/FinderFromUrl";
import CategoryCards from "@/components/CategoryCards";
import FaqList from "@/components/FaqList";
import JsonLd from "@/components/JsonLd";
import { characters } from "@/data/characters";
import { categories } from "@/data/categories";
import { finderFaqs } from "@/data/faqs";
import { categoryOrder, CLASSIC_CUTOFF_YEAR, roleLabels } from "@/lib/finder";
import { buildMetadata, webPageSchema, webSiteSchema } from "@/lib/seo";

const title = "Cartoon Characters: Find Famous Characters by Era & Role";
const description = `Search ${characters.length} famous cartoon characters by name, decade, role, species, and studio. See first appearances and creators, then explore villains and sidekicks.`;

export const metadata = buildMetadata({ title, description, path: "/", absoluteTitle: true });

const steps = [
  { title: "Search or browse", text: "Type a name, show, film, creator, studio, or species, or leave the box empty to browse everything." },
  { title: "Narrow it down", text: "Use the filters for category, character type, role, debut medium, era, and audience. Filters combine." },
  { title: "Read the entry", text: "Each result shows the first appearance, year, creators, studio, and roles, plus notes where facts are disputed." },
  { title: "Go deeper", text: "Follow the category links on any result to read about that group of characters." },
];

const fields = [
  { term: "First appearance", text: "The title of the first work in which the character was released to the public." },
  { term: "Debut year", text: "The year of that first release or publication, not the year the character was designed." },
  { term: "Medium", text: "Where the character debuted: a theatrical short, feature film, TV series, comic strip, or book." },
  { term: "Created by", text: "Credited creators. Left blank where credit is shared across a studio or too disputed to summarize." },
  { term: "Studio / company", text: "The studio, network, syndicate, or publisher most associated with the debut." },
  { term: "Type", text: "Animal (with species), human, or other for mythical and fantasy beings." },
  { term: "Role", text: "The character's main job in the debut story: lead, sidekick, villain, or main supporting cast." },
];

export default function HomePage() {
  return (
    <>
      <JsonLd data={[webSiteSchema(), webPageSchema({ title, description, path: "/" })]} />

      {/* Hero: two columns on desktop, stacked on mobile. The working finder follows directly. */}
      <section className="relative overflow-hidden border-b border-stone bg-sand">
        {/* Soft decorative shapes */}
        <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-accent-soft opacity-70 blur-2xl" />
        <div aria-hidden="true" className="pointer-events-none absolute -bottom-32 -left-20 h-72 w-72 rounded-full bg-accent-soft opacity-50 blur-2xl" />

        <div className="container-page relative py-10 sm:py-14">
          <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,25rem)] lg:gap-12">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full border border-stone bg-paper px-3 py-1 text-xs font-semibold uppercase tracking-wider text-accent">
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
                Free character directory
              </p>
              <h1 className="mt-4 max-w-2xl text-4xl leading-[1.1] text-ink sm:text-5xl">
                Cartoon Characters: Search and Explore Famous Characters
              </h1>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
                Look up {characters.length} well-known characters from cartoons, animated films, TV series, and comic
                strips. Filter by era, role, or species and see where each one first appeared.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a href="#finder" className="btn btn-primary rounded-full px-6">Start exploring</a>
                <Link href="/categories" className="btn btn-secondary rounded-full px-6">Browse categories</Link>
              </div>
              <p className="mt-5 flex items-start gap-2 text-sm text-muted">
                <svg aria-hidden="true" className="mt-0.5 shrink-0 text-accent" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="4" y="11" width="16" height="10" rx="2" />
                  <path d="M8 11V7a4 4 0 0 1 8 0v4" />
                </svg>
                Searches run in your browser. Nothing you type is sent or saved, and no account is needed.
              </p>
            </div>

            {/* Mascot. Decorative, so alt="" (the heading already says what the page is). */}
            <div className="relative mx-auto w-full max-w-[15rem] sm:max-w-xs lg:max-w-none">
              <div aria-hidden="true" className="absolute inset-3 rotate-3 rounded-[2rem] bg-accent-solid/15" />
              <div className="relative rounded-[2rem] border border-stone bg-white p-5 shadow-[0_18px_40px_-20px_rgba(36,36,36,0.35)]">
                <Image
                  src={heroImage}
                  alt=""
                  priority
                  sizes="(min-width: 1024px) 400px, (min-width: 640px) 320px, 240px"
                  className="h-auto w-full"
                />
              </div>
            </div>
          </div>

          <div id="finder" className="mt-10 scroll-mt-24">
            <Suspense fallback={<CharacterFinder />}>
              <FinderFromUrl />
            </Suspense>
          </div>
        </div>
      </section>

      <div className="container-page">
        <section className="prose-content py-14" aria-labelledby="what">
          <h2 id="what">What the Character Finder does</h2>
          <p>
            The Character Finder is a searchable directory of famous cartoon characters. Instead of scrolling through
            a long list, you can combine a text search with filters to answer questions like &ldquo;which villains
            debuted in animated films?&rdquo; or &ldquo;which characters did Hanna-Barbera create in the
            1950s?&rdquo;
          </p>
          <p>
            Every entry records the same set of facts, so characters from 1919 and 2018 can be compared side by side.
            The directory is a curated selection of widely known characters, not a complete record of every cartoon
            ever made.
          </p>
        </section>

        <section className="py-4" aria-labelledby="how">
          <h2 id="how" className="text-2xl font-bold tracking-tight">How to use it</h2>
          <ol className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <li key={s.title} className="card p-5">
                <span className="grid h-8 w-8 place-items-center rounded-full bg-accent-soft text-sm font-bold text-accent" aria-hidden="true">
                  {i + 1}
                </span>
                <h3 className="mt-3 font-semibold">{s.title}</h3>
                <p className="mt-1 text-sm text-muted">{s.text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="prose-content py-14" aria-labelledby="fields">
          <h2 id="fields">What each entry tells you</h2>
          <p>Each character in the directory has the following information:</p>
          <dl className="mt-4 space-y-3">
            {fields.map((f) => (
              <div key={f.term} className="border-l-2 border-accent pl-4">
                <dt className="font-semibold">{f.term}</dt>
                <dd className="text-muted">{f.text}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="prose-content" aria-labelledby="method">
          <h2 id="method">How characters are classified</h2>
          <p>
            Category membership is decided by simple, published rules applied to each entry&apos;s data, so the
            same character always lands in the same places:
          </p>
          <ul>
            {categoryOrder.map((slug) => (
              <li key={slug}>
                <Link href={`/categories/${slug}`}>{categories[slug].h1}</Link>: {categories[slug].inclusionRule}
              </li>
            ))}
          </ul>
          <p>
            A character can belong to several categories. Scar, for example, is both an animal character and a
            villain. The classic cutoff of {CLASSIC_CUTOFF_YEAR} is an editorial choice explained on the{" "}
            <Link href="/categories/classic-cartoon-characters">classic characters page</Link>; there is no official
            date when the classic era ended.
          </p>
        </section>

        <section className="py-14" aria-labelledby="categories">
          <h2 id="categories" className="text-2xl font-bold tracking-tight">Explore by category</h2>
          <p className="mt-2 max-w-2xl text-muted">
            Each category page explains the group, lists every matching character in a table, and covers common
            misconceptions.
          </p>
          <div className="mt-6">
            <CategoryCards slugs={categoryOrder} />
          </div>
        </section>

        <section className="prose-content" aria-labelledby="roles">
          <h2 id="roles">What the roles mean</h2>
          <ul>
            <li><strong>{roleLabels.hero}:</strong> the main character the story follows, or one of a title duo such as Tom and Jerry.</li>
            <li><strong>{roleLabels.sidekick}:</strong> a companion who supports a lead, whether that lead is a hero or a villain.</li>
            <li><strong>{roleLabels.villain}:</strong> a character whose main job is opposing the lead. Not every antagonist is evil; Wile E. Coyote just wants lunch.</li>
            <li><strong>{roleLabels.ensemble}:</strong> a regular, central character who is neither the lead nor mainly a sidekick, such as Marge Simpson or Snoopy.</li>
          </ul>
        </section>

        <section className="prose-content py-14" aria-labelledby="factors">
          <h2 id="factors">What can make classification tricky</h2>
          <ul>
            <li><strong>Characters change over time.</strong> Goofy began as a sidekick and later starred in his own cartoons. We classify by the role in the debut work.</li>
            <li><strong>Prototypes and early versions.</strong> Bugs Bunny was preceded by similar rabbit characters from 1938. We use the appearance generally treated as the official debut and say so in the entry.</li>
            <li><strong>Release vs. production.</strong> Mickey Mouse&apos;s Plane Crazy was made before Steamboat Willie but released after it. We date by first release.</li>
            <li><strong>Adaptations.</strong> Characters from books and comic strips, such as Winnie the Pooh and Popeye, are dated to their first publication, not their first animation.</li>
            <li><strong>Disputed credit.</strong> Who created Felix the Cat has been argued about for decades. Where credit is disputed, the entry says so.</li>
          </ul>
        </section>

        <section className="prose-content" aria-labelledby="limits">
          <h2 id="limits">Limitations</h2>
          <p>
            The directory focuses on characters well known to audiences in the United States, so it leans toward
            American studios and does not attempt to cover anime or most international animation. The audience label
            (&ldquo;family&rdquo; or &ldquo;teens and adults&rdquo;) describes who the debut work was generally made
            for and is not a content rating. Facts were compiled from widely published information, and mistakes are
            possible; if you spot one, please let us know through the <Link href="/contact">contact page</Link>.
          </p>
        </section>

        <section className="py-14" aria-labelledby="faq">
          <h2 id="faq" className="text-2xl font-bold tracking-tight">Questions about the finder</h2>
          <div className="mt-6 max-w-3xl">
            <FaqList faqs={finderFaqs} />
          </div>
          <p className="mt-4 text-sm text-muted">
            More general questions about cartoon characters are answered on the <Link href="/faq" className="text-link">FAQ page</Link>.
          </p>
        </section>

        <section className="rounded-[var(--radius-card)] bg-sand p-6 sm:p-8" aria-labelledby="next">
          <h2 id="next" className="text-2xl font-bold tracking-tight">Where to go next</h2>
          <p className="mt-2 max-w-2xl text-muted">
            Start with the <Link href="/categories/classic-cartoon-characters" className="text-link">characters from before 1960</Link>{" "}
            if you are interested in animation history, or read our{" "}
            <Link href="/guides/how-to-create-a-cartoon-character" className="text-link">step-by-step guide to designing your own cartoon character</Link>{" "}
            if you want to make one.
          </p>
          <a href="#finder" className="btn btn-primary mt-5">Back to the finder</a>
        </section>
      </div>
    </>
  );
}
