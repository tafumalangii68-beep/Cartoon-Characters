import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import Breadcrumbs from "@/components/Breadcrumbs";
import CharacterFinder from "@/components/CharacterFinder";
import FinderFromUrl from "@/components/FinderFromUrl";
import JsonLd from "@/components/JsonLd";
import { HillsBand, Sparkle } from "@/components/Art";
import { characters } from "@/data/characters";
import { buildMetadata, webPageSchema } from "@/lib/seo";
import finderDetective from "@/public/images/finder-detective.webp";

const path = "/character-finder";
const title = "Character Finder: Search Famous Cartoon Characters";
const description = `Search and filter ${characters.length} famous cartoon characters by name, category, role, era, species, and studio, and see where each one first appeared.`;

export const metadata = buildMetadata({ title, description, path, absoluteTitle: true, image: finderDetective, imageAlt: "Our fox mascot as a detective studying character cards" });

export default function CharacterFinderPage() {
  return (
    <>
      <JsonLd data={webPageSchema({ title, description, path })} />

      <section className="relative overflow-hidden border-b border-stone bg-gradient-to-b from-mint/70 to-cream">
        <HillsBand className="absolute inset-x-0 bottom-0 h-20 w-full" />
        <Sparkle className="absolute left-[46%] top-10 h-5 w-5 text-accent/40" />
        <Sparkle className="absolute right-[8%] top-16 h-4 w-4 text-[#e2c25c]" />
        <div className="container-page relative grid items-center gap-6 py-8 sm:py-10 md:grid-cols-[minmax(0,1fr)_minmax(0,28rem)]">
          <div className="relative order-last mx-auto w-full max-w-md">
            <Image
              src={finderDetective}
              alt="Our original fox mascot as a detective with a magnifying glass and clipboard, studying pinned character cards"
              priority
              sizes="(min-width: 768px) 448px, 100vw"
              className="h-auto w-full rotate-1 rounded-[1.75rem] border-[3px] border-accent-solid shadow-[0_5px_0_0_var(--accent-solid)]"
            />
          </div>
          <div className="text-center md:text-left">
            <Breadcrumbs crumbs={[{ name: "Character Finder", path }]} />
            <h1 className="mt-3 text-4xl leading-tight text-accent sm:text-5xl">Character Finder</h1>
            <p className="mt-3 max-w-2xl text-lg text-muted">
              Search, filter, and explore {characters.length} famous characters from classic animation, TV shows, comic
              strips, and animated films. Pick any card to see its full details.
            </p>
            <p className="mt-2 text-sm text-muted">
              Searches run in your browser. Nothing you type is sent or saved.{" "}
              <Link href="/categories" className="text-link">Browse by category instead</Link> · Learn{" "}
              <Link href="/blog/how-cartoon-debut-dates-work" className="text-link">how debut dates work</Link> and{" "}
              <Link href="/about" className="text-link">how we compile the directory</Link>. Questions? See the{" "}
              <Link href="/faq" className="text-link">FAQ</Link>.
            </p>
          </div>
        </div>
      </section>

      <div id="finder" className="container-page scroll-mt-24 py-8">
        <Suspense fallback={<CharacterFinder />}>
          <FinderFromUrl />
        </Suspense>
      </div>
    </>
  );
}
