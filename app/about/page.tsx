import Image from "next/image";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import { LegalIcon, Sparkle } from "@/components/Art";
import { characters } from "@/data/characters";
import { buildMetadata, webPageSchema } from "@/lib/seo";
import { FINDER_PATH, siteConfig } from "@/lib/site-config";
import aboutImage from "@/public/images/about-notebook.webp";
import aboutTeam from "@/public/images/about-team.webp";

const title = "About Us";
const description =
  "About Cartoon Characters: an independent guide to famous cartoon characters, how the directory is compiled, and our editorial standards.";

export const metadata = buildMetadata({ title, description, path: "/about", image: aboutImage, imageAlt: "Our original mascots climbing out of an open sketchbook" });

const pillars = [
  { title: "Our mission", text: "Make reliable facts about famous cartoon characters quick to find and easy to compare." },
  { title: "Our goal", text: "A trusted, easy-to-use character guide that shows its sources of uncertainty openly." },
  { title: "Our values", text: "Accuracy over hype, respect for creators and rights holders, and privacy by default." },
];

const standards = [
  "Dates refer to the first public release or publication, not to production or design.",
  "Characters from books and comic strips are dated to their original publication.",
  "Roles describe the character's main function in the debut work.",
  "Where credit or dates are disputed, the entry says so instead of silently picking a side.",
  "Creators are left out rather than guessed when credit is shared across a studio.",
];

export default function AboutPage() {
  return (
    <>
      <JsonLd data={webPageSchema({ title, description, path: "/about" })} />

      <section className="relative overflow-hidden bg-gradient-to-br from-mint via-cream to-[#fbf0c6] dark:from-[#1f3a34] dark:via-cream dark:to-[#36301a]">
        <Sparkle className="absolute left-[6%] top-12 h-5 w-5 text-accent/50" />
        <div className="container-page relative grid items-center gap-10 py-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,34rem)] lg:py-16">
          <div className="animate-fade-up">
            <Breadcrumbs crumbs={[{ name: "About Us", path: "/about" }]} />
            <p className="eyebrow mt-4 bg-paper text-accent">Our story</p>
            <h1 className="mt-3 text-4xl leading-[1.05] sm:text-5xl lg:text-6xl">About {siteConfig.name}</h1>
            <p className="mt-4 max-w-xl text-lg text-muted">
              An independent, ad-free reference for people who want quick, reliable facts about famous cartoon
              characters, from 1919 to today.
            </p>
          </div>
          <div className="animate-fade-up [animation-delay:120ms]">
            <Image
              src={aboutImage}
              alt="Original cartoon characters, a fox, a bear, a robot, a bird, and a ghost, climbing out of an open sketchbook on a desk"
              priority
              sizes="(min-width: 1024px) 544px, 100vw"
              className="h-auto w-full rotate-1 rounded-[2rem] border-[3px] border-accent-solid shadow-[0_6px_0_0_var(--accent-solid)]"
            />
          </div>
        </div>
      </section>

      <div className="container-page">
        <ul className="relative z-10 -mt-8 grid gap-4 md:grid-cols-3">
          {pillars.map((p) => (
            <li key={p.title} className="rounded-[var(--radius-card)] border border-stone bg-paper p-6 text-center shadow-[var(--shadow-lift)]">
              <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-mint">
                <svg aria-hidden="true" className="h-7 w-7 text-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z" />
                  <path d="M9 12l2 2 4-4" />
                </svg>
              </span>
              <h2 className="mt-3 text-xl">{p.title}</h2>
              <p className="mt-1 text-muted">{p.text}</p>
            </li>
          ))}
        </ul>

        <section aria-labelledby="mascots" className="mt-14 grid items-center gap-8 rounded-[2rem] bg-mint/60 p-6 sm:p-8 md:grid-cols-2">
          <div>
            <h2 id="mascots" className="text-3xl">Meet our mascots</h2>
            <p className="mt-2 text-muted">
              Because we don&apos;t publish studio artwork, the site has its own original cast: a goggle-wearing fox
              (our lead), a friendly bear, a tall bird, a small robot, and a cheerful blob. They appear across the
              site and in our design guide.
            </p>
          </div>
          <Image
            src={aboutTeam}
            alt="Our five original mascots, a fox, a bear, a bird, a robot, and a blue blob, working together around a desk with books and a laptop"
            sizes="(min-width: 768px) 496px, 100vw"
            className="h-auto w-full rounded-2xl border-2 border-accent-solid"
          />
        </section>

        <div className="grid gap-12 py-14 lg:grid-cols-[minmax(0,1fr)_22rem]">
          <div className="prose-content">
            <h2>What this site is</h2>
            <p>
              {siteConfig.name} is an independent informational website. It offers a free{" "}
              <Link href={FINDER_PATH}>Character Finder</Link> covering {characters.length} well-known characters,
              <Link href="/categories">category guides</Link>, a <Link href="/blog">blog</Link> about animation history, and a{" "}
              <Link href="/guides/how-to-create-a-cartoon-character">guide to designing your own character</Link>. Common
              questions are answered in our <Link href="/faq">FAQ</Link>. There are no accounts, no paywalls, and
              currently no advertising or analytics.
            </p>
            <h2>What this site is not</h2>
            <p>
              We are not affiliated with, sponsored by, or endorsed by any studio, network, publisher, or rights holder
              mentioned on the site. Character names are trademarks of their respective owners and are used only to
              identify the characters being described. We do not publish official character artwork, because we do not
              own it. The illustrations on this site show original characters made for it, such as our goggle-wearing
              fox.
            </p>
            <h2>Corrections</h2>
            <p>
              If you find an error or want to suggest a character, please get in touch through the{" "}
              <Link href="/contact">contact page</Link>. Corrections are reviewed and the &ldquo;last updated&rdquo;
              date on affected pages is changed when content is revised.
            </p>
            <h2>Privacy by design</h2>
            <p>
              The Character Finder runs entirely in your browser. Your searches are not sent to us or stored. The site
              saves only your cookie choice and, if you set one, your theme. See the{" "}
              <Link href="/privacy-policy">Privacy Policy</Link> for details.
            </p>
          </div>

          <aside className="space-y-4">
            <div className="rounded-[var(--radius-card)] bg-accent-solid p-6 text-white">
              <LegalIcon kind="about" className="h-10 w-10" />
              <h2 className="mt-3 text-xl">Editorial standards</h2>
              <ul className="mt-3 space-y-2 text-sm text-white/90">
                {standards.map((s) => (
                  <li key={s} className="flex gap-2"><span aria-hidden="true">✓</span>{s}</li>
                ))}
              </ul>
            </div>
            <div className="rounded-[var(--radius-card)] border border-stone bg-paper p-6">
              <h2 className="text-xl">Further reading</h2>
              <p className="mt-1 text-sm text-muted">Widely cited books on animation history:</p>
              <ul className="mt-3 space-y-2 text-sm">
                <li>Leonard Maltin, <em>Of Mice and Magic: A History of American Animated Cartoons</em></li>
                <li>Michael Barrier, <em>Hollywood Cartoons: American Animation in Its Golden Age</em> (Oxford University Press)</li>
                <li>Jerry Beck (editor), <em>The 50 Greatest Cartoons</em></li>
              </ul>
              <p className="mt-3 text-xs text-muted">The Library of Congress National Film Registry and official studio websites are also useful references.</p>
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}
