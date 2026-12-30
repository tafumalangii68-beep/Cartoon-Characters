import Image from "next/image";
import Link from "next/link";
import { HillsBand, Sparkle } from "@/components/Art";
import CategoryCards from "@/components/CategoryCards";
import CharacterAvatar from "@/components/CharacterAvatar";
import FaqList from "@/components/FaqList";
import HeaderSearch from "@/components/HeaderSearch";
import JsonLd from "@/components/JsonLd";
import { characters } from "@/data/characters";
import { categories } from "@/data/categories";
import { finderFaqs } from "@/data/faqs";
import { categoryOrder, CLASSIC_CUTOFF_YEAR, mediumLabels, roleLabels } from "@/lib/finder";
import { buildMetadata, webPageSchema, webSiteSchema } from "@/lib/seo";
import { datasetFacts, FEATURED_IDS } from "@/lib/showcase";
import { finderUrl, FINDER_PATH } from "@/lib/site-config";
import homeCast from "@/public/images/home-cast.webp";
import guideExpressions from "@/public/images/guide-expressions.webp";
import homeTown from "@/public/images/home-town.webp";
import BlogCover from "@/components/BlogCover";
import { posts } from "@/data/posts";

const title = "Cartoon Characters: Find Famous Characters by Era & Role";
const description = `Search ${characters.length} famous cartoon characters by name, decade, role, species, and studio. See first appearances and creators, then explore villains and sidekicks.`;

export const metadata = buildMetadata({ title, description, path: "/", absoluteTitle: true });

const featured = FEATURED_IDS.map((id) => characters.find((c) => c.id === id)!).filter(Boolean);
const facts = datasetFacts(characters);

const steps = [
  { title: "Search or browse", text: "Type a name, show, film, creator, studio, or species, or browse A to Z." },
  { title: "Narrow it down", text: "Combine filters for category, role, era, type, debut medium, and audience." },
  { title: "Open a character", text: "Pick any card to see its first appearance, year, creators, studio, and notes." },
  { title: "Go deeper", text: "Follow category links to read about each group of characters in depth." },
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

      {/* ——— Hero: illustrated cartoon world ——— */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#e3f0e6] via-[#f1f5e6] to-cream dark:from-[#18241f] dark:via-[#171d1a] dark:to-cream">
        <div aria-hidden="true" className="absolute -right-20 -top-28 h-96 w-96 rounded-full bg-[#fbeaa9]/70 blur-3xl dark:bg-[#3a3216]/60" />
        <Sparkle className="absolute left-[8%] top-14 h-5 w-5 text-[#e2c25c]" />
        <Sparkle className="absolute left-[44%] top-24 h-3.5 w-3.5 text-accent/40" />
        <HillsBand className="absolute inset-x-0 bottom-0 h-24 w-full" />

        <div className="container-page relative grid items-center gap-8 pb-16 pt-10 sm:pt-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,32rem)] lg:pb-20">
          <div className="animate-fade-up">
            <p className="eyebrow border border-accent/20 bg-paper text-accent">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
              Free character directory
            </p>
            <h1 className="mt-4 max-w-2xl text-4xl leading-[1.08] sm:text-5xl lg:text-[3.6rem]">
              Cartoon Characters: <span className="text-accent">Search and Explore</span> Famous Characters
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
              Look up {characters.length} well-known characters from cartoons, animated films, TV series, and comic
              strips. Filter by era, role, or species and see where each one first appeared.
            </p>
            <HeaderSearch size="lg" className="mt-6 max-w-xl" />
            <p className="mt-4 flex items-start gap-2 text-sm text-muted">
              <svg aria-hidden="true" className="mt-0.5 shrink-0 text-accent" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="4" y="11" width="16" height="10" rx="2" />
                <path d="M8 11V7a4 4 0 0 1 8 0v4" />
              </svg>
              Searches run in your browser. Nothing you type is sent or saved, and no account is needed.
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-lg animate-fade-up [animation-delay:120ms]">
            <div className="relative overflow-hidden rounded-[2.25rem] border-[3px] border-accent-solid bg-[#fef4e9] shadow-[0_6px_0_0_var(--accent-solid),var(--shadow-lift)]">
              <div aria-hidden="true" className="absolute left-8 top-6 h-16 w-16 rounded-full bg-[#fbd96a]" />
              <svg aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/3 w-full" viewBox="0 0 400 120" preserveAspectRatio="none">
                <path d="M0 60 C 90 20, 180 80, 260 45 S 360 30, 400 50 V120 H0z" fill="#e3eddc" />
                <path d="M0 90 C 110 60, 220 110, 300 80 S 380 75, 400 85 V120 H0z" fill="#cfe3d1" />
              </svg>
              <Image
                src={homeCast}
                alt="Five original cartoon characters: a waving bear in a scarf, a tall bird with goggles, a small robot, a fox in a cape, and a cheerful blue blob"
                priority
                sizes="(min-width: 1024px) 512px, 100vw"
                className="relative h-auto w-full mix-blend-multiply"
              />
            </div>
            <p className="absolute -bottom-4 left-6 rotate-[-3deg] rounded-full border-2 border-accent-solid bg-paper px-4 py-1.5 font-display text-sm font-semibold text-accent shadow-[var(--shadow-soft)]">
              Meet our original mascots
            </p>
          </div>
        </div>
      </section>

      <div className="container-page">
        {/* ——— Categories ——— */}
        <section className="py-12" aria-labelledby="categories">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <h2 id="categories" className="flex items-center gap-2 text-3xl">
              <Sparkle className="h-6 w-6 text-[#e2b93b]" /> Explore by category
            </h2>
            <Link href="/categories" className="btn btn-secondary text-sm">All categories →</Link>
          </div>
          <div className="mt-6">
            <CategoryCards slugs={categoryOrder} compact />
          </div>
        </section>

        {/* ——— Featured characters ——— */}
        <section className="rounded-[2rem] bg-mint/60 p-6 sm:p-8" aria-labelledby="featured">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 id="featured" className="text-3xl">Featured characters</h2>
              <p className="mt-1 text-sm text-muted">An editor&apos;s selection spanning a century of cartoons. This is not a popularity ranking.</p>
            </div>
            <Link href={FINDER_PATH} className="btn btn-primary text-sm">Open the Character Finder →</Link>
          </div>
          <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {featured.map((c) => (
              <li key={c.id}>
                <Link href={finderUrl({ c: c.id })} className="group flex h-full flex-col rounded-2xl border border-stone bg-paper p-2 transition-all hover:-translate-y-1 hover:shadow-[var(--shadow-lift)]">
                  <CharacterAvatar character={c} />
                  <span className="mt-2 px-1 font-bold group-hover:text-accent">{c.name}</span>
                  <span className="px-1 pb-1 text-xs text-muted">{c.year} · {mediumLabels[c.medium]}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        {/* ——— Facts ——— */}
        <section className="py-12" aria-labelledby="facts">
          <div className="grid items-center gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,30rem)]">
            <div>
              <h2 id="facts" className="text-3xl">Cartoon facts from the directory</h2>
              <p className="mt-1 text-sm text-muted">Calculated from the {characters.length} entries in our dataset.</p>
            </div>
            <Link href={FINDER_PATH} className="block rounded-2xl transition-transform hover:-translate-y-1">
              <Image
                src={homeTown}
                alt="Our five original mascots walking down a colorful cartoon town street past shops and a cinema"
                sizes="(min-width: 768px) 480px, 100vw"
                className="h-auto w-full rounded-2xl border-2 border-accent-solid shadow-[0_4px_0_0_var(--accent-solid)]"
              />
            </Link>
          </div>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {facts.map((f, i) => (
              <li key={f.label} className={`rounded-[var(--radius-card)] border border-stone bg-paper p-5 shadow-[var(--shadow-soft)] ${i % 3 === 1 ? "lg:translate-y-4" : ""}`}>
                <p className="font-display text-4xl font-semibold text-accent">{f.value}</p>
                <p className="mt-1 text-muted">{f.label}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* ——— Design your own ——— */}
        <section aria-labelledby="design" className="grid items-center gap-8 rounded-[2rem] border border-stone bg-paper p-6 sm:p-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
          <div>
            <p className="eyebrow bg-[#fbf0c6] text-[#6e540a] dark:bg-[#36301a] dark:text-[#ecd07a]">Creative sketchbook</p>
            <h2 id="design" className="mt-3 text-3xl">Design a cartoon character of your own</h2>
            <p className="mt-2 text-muted">
              Our 10-step guide follows one original fox from first sketch to model sheet: personality, shape
              language, silhouettes, proportions, color, and expressions.
            </p>
            <Link href="/guides/how-to-create-a-cartoon-character" className="btn btn-primary mt-5">Read the design guide →</Link>
          </div>
          <Link href="/guides/how-to-create-a-cartoon-character#expressions" className="block rounded-2xl transition-transform hover:-translate-y-1">
            <Image
              src={guideExpressions}
              alt="Expression sheet of our original fox mascot showing happy, sad, angry, surprised, scared, and smug"
              sizes="(min-width: 1024px) 560px, 100vw"
              className="h-auto w-full -rotate-1 rounded-2xl border-2 border-[#2a2622] shadow-[6px_6px_0_0_#2a2622]"
            />
          </Link>
        </section>

        {/* ——— From the blog ——— */}
        <section className="py-12" aria-labelledby="blog">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <h2 id="blog" className="text-3xl">From the blog</h2>
            <Link href="/blog" className="btn btn-secondary text-sm">All articles →</Link>
          </div>
          <ul className="mt-6 grid gap-5 md:grid-cols-3">
            {posts.map((p) => (
              <li key={p.slug}>
                <Link href={`/blog/${p.slug}`} className="group flex h-full flex-col overflow-hidden rounded-[var(--radius-card)] border border-stone bg-paper transition-all hover:-translate-y-1 hover:shadow-[var(--shadow-lift)]">
                  <BlogCover cover={p.cover} className="aspect-[16/9]" />
                  <div className="flex flex-1 flex-col p-5">
                    <p className="text-xs font-semibold uppercase tracking-wide text-accent">{p.tag} · {p.readMinutes} min</p>
                    <h3 className="mt-2 font-display text-lg font-semibold leading-snug group-hover:text-accent">{p.title}</h3>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        {/* ——— How it works ——— */}
        <section className="py-8" aria-labelledby="how">
          <h2 id="how" className="text-3xl">How the Character Finder works</h2>
          <ol className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <li key={s.title} className="relative rounded-[var(--radius-card)] border border-stone bg-paper p-5">
                <span aria-hidden="true" className="grid h-10 w-10 place-items-center rounded-full bg-accent-solid font-display text-lg font-semibold text-white">{i + 1}</span>
                <h3 className="mt-3 font-display text-lg font-semibold">{s.title}</h3>
                <p className="mt-1 text-sm text-muted">{s.text}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* ——— Long-form explainer (kept for readers and search engines) ——— */}
        <div className="grid gap-10 py-10 lg:grid-cols-2">
          <section className="prose-content" aria-labelledby="what">
            <h2 id="what">What the Character Finder does</h2>
            <p>
              The <Link href={FINDER_PATH}>Character Finder</Link> is a searchable directory of famous cartoon
              characters. Instead of scrolling through a long list, you can combine a text search with filters to
              answer questions like &ldquo;which villains debuted in animated films?&rdquo; or &ldquo;which characters
              did Hanna-Barbera create in the 1950s?&rdquo;
            </p>
            <p>
              Every entry records the same set of facts, so characters from 1919 and 2018 can be compared side by side.
              The directory is a curated selection of widely known characters, not a complete record of every cartoon
              ever made.
            </p>
            <h2 id="method">How characters are classified</h2>
            <p>Category membership is decided by simple, published rules applied to each entry&apos;s data:</p>
            <ul>
              {categoryOrder.map((slug) => (
                <li key={slug}>
                  <Link href={`/categories/${slug}`}>{categories[slug].h1}</Link>: {categories[slug].inclusionRule}
                </li>
              ))}
            </ul>
            <p>
              A character can belong to several categories. Scar, for example, is both an animal character and a
              villain. The classic cutoff of {CLASSIC_CUTOFF_YEAR} is an editorial choice; there is no official date
              when the classic era ended. Read more about{" "}
              <Link href="/about">how we compile the directory</Link>.
            </p>
          </section>

          <section aria-labelledby="fields">
            <h2 id="fields" className="text-[1.6rem]">What each entry tells you</h2>
            <dl className="mt-5 grid gap-3 sm:grid-cols-2">
              {fields.map((f) => (
                <div key={f.term} className="rounded-2xl border border-stone bg-paper p-4">
                  <dt className="font-semibold text-accent">{f.term}</dt>
                  <dd className="mt-1 text-sm text-muted">{f.text}</dd>
                </div>
              ))}
            </dl>
          </section>
        </div>

        <div className="grid gap-10 lg:grid-cols-2">
          <section className="prose-content" aria-labelledby="roles">
            <h2 id="roles">What the roles mean</h2>
            <ul>
              <li><strong>{roleLabels.hero}:</strong> the main character the story follows, or one of a title duo such as Tom and Jerry.</li>
              <li><strong>{roleLabels.sidekick}:</strong> a companion who supports a lead, whether that lead is a hero or a villain.</li>
              <li><strong>{roleLabels.villain}:</strong> a character whose main job is opposing the lead. Not every antagonist is evil; Wile E. Coyote just wants lunch.</li>
              <li><strong>{roleLabels.ensemble}:</strong> a regular, central character who is neither the lead nor mainly a sidekick, such as Marge Simpson or Snoopy.</li>
            </ul>
            <h2 id="limits">Limitations</h2>
            <p>
              The directory focuses on characters well known to audiences in the United States, so it leans toward
              American studios and does not attempt to cover anime or most international animation. The audience label
              describes who the debut work was generally made for and is not a content rating. Facts were compiled from
              widely published information, and mistakes are possible; if you spot one, please let us know through the{" "}
              <Link href="/contact">contact page</Link>.
            </p>
          </section>
          <section className="prose-content" aria-labelledby="factors">
            <h2 id="factors">What can make classification tricky</h2>
            <ul>
              <li><strong>Characters change over time.</strong> Goofy began as a sidekick and later starred in his own cartoons. We classify by the role in the debut work.</li>
              <li><strong>Prototypes and early versions.</strong> Bugs Bunny was preceded by similar rabbit characters from 1938. We use the appearance generally treated as the official debut.</li>
              <li><strong>Release vs. production.</strong> Mickey Mouse&apos;s Plane Crazy was made before Steamboat Willie but released after it. We date by first release.</li>
              <li><strong>Adaptations.</strong> Characters from books and comic strips, such as Winnie the Pooh and Popeye, are dated to their first publication.</li>
              <li><strong>Disputed credit.</strong> Who created Felix the Cat has been argued about for decades. Where credit is disputed, the entry says so.</li>
            </ul>
          </section>
        </div>

        {/* ——— FAQ ——— */}
        <section className="py-14" aria-labelledby="faq">
          <h2 id="faq" className="text-3xl">Questions about the finder</h2>
          <div className="mt-6 max-w-3xl">
            <FaqList faqs={finderFaqs} />
          </div>
          <p className="mt-4 text-sm text-muted">
            More general questions are answered in the <Link href="/faq" className="text-link">help center</Link>.
          </p>
        </section>

        {/* ——— Next steps ——— */}
        <section className="relative overflow-hidden rounded-[2rem] bg-accent-solid p-8 text-white sm:p-10" aria-labelledby="next">
          <Sparkle className="absolute right-10 top-8 h-8 w-8 text-[#fbd96a]" />
          <h2 id="next" className="text-3xl">Where to go next</h2>
          <p className="mt-2 max-w-2xl text-white/85">
            Start with the characters from before 1960 if you love animation history, or learn how to design a
            character of your own.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/categories/classic-cartoon-characters" className="btn bg-white text-accent-solid hover:bg-mint">Classic characters</Link>
            <Link href="/guides/how-to-create-a-cartoon-character" className="btn border-[1.5px] border-white/60 text-white hover:bg-white/10">Design guide</Link>
          </div>
        </section>
      </div>
    </>
  );
}
