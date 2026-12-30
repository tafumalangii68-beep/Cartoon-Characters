import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { ClassicCameraArt, HillsBand, RetroTvArt, Sparkle, StarBurst } from "./Art";
import Breadcrumbs from "./Breadcrumbs";
import { decadeGroups, SIDEKICK_PARTNERS, VILLAIN_TYPES } from "@/lib/showcase";
import { finderUrl } from "@/lib/site-config";
import type { Category, Character } from "@/types";
import bannerAnimal from "@/public/images/banner-animal.webp";
import bannerVillains from "@/public/images/banner-villains.webp";
import bannerSidekicks from "@/public/images/banner-sidekicks.webp";
import classicFox from "@/public/images/classic-fox-vintage.webp";
import tvCouch from "@/public/images/tv-couch.webp";
import animalPicnic from "@/public/images/animal-picnic.webp";
import villainLair from "@/public/images/villain-lair.webp";
import sidekickDuo from "@/public/images/sidekick-duo.webp";
import guideModelSheet from "@/public/images/guide-model-sheet.webp";
import guideProportions from "@/public/images/guide-proportions.webp";
import guideShapes from "@/public/images/guide-shapes.webp";
import guideSilhouette from "@/public/images/guide-silhouette.webp";
import guideColor from "@/public/images/guide-color.webp";

/* Shared hero text block, styled by each theme. */
function HeroText({
  cat,
  members,
  tone,
  eyebrow,
  actions,
}: {
  cat: Category;
  members: Character[];
  tone: "light" | "dark";
  eyebrow: string;
  actions?: ReactNode;
}) {
  const dark = tone === "dark";
  return (
    <div className="animate-fade-up">
      <div className={dark ? "[&_a]:text-white/80 [&_li]:text-white/70 [&_span[aria-current]]:text-white" : ""}>
        <Breadcrumbs crumbs={[{ name: "Categories", path: "/categories" }, { name: cat.h1, path: `/categories/${cat.slug}` }]} />
      </div>
      <p className={`eyebrow mt-4 ${dark ? "bg-white/10 text-white" : "bg-paper/80 text-accent"}`}>{eyebrow}</p>
      <h1 className={`mt-3 max-w-xl text-4xl leading-[1.05] sm:text-5xl lg:text-6xl ${dark ? "text-white" : ""}`}>{cat.h1}</h1>
      <p className={`mt-4 max-w-xl text-lg leading-relaxed ${dark ? "text-white/80" : "text-muted"}`}>{cat.definition}</p>
      <div className="mt-6 flex flex-wrap gap-3">
        <a href="#collection" className={`btn ${dark ? "bg-[#c9b8f5] text-[#24183a] hover:bg-white" : "btn-primary"}`}>
          Explore {members.length} characters
        </a>
        <Link href={finderUrl({ category: cat.slug })} className={`btn ${dark ? "border-[1.5px] border-white/50 text-white hover:bg-white/10" : "btn-secondary"}`}>
          Filter in the finder
        </Link>
        {actions}
      </div>
    </div>
  );
}

function FramedImage({ src, alt, className = "" }: { src: StaticImageData; alt: string; className?: string }) {
  return (
    <div className={`relative overflow-hidden rounded-[2rem] border-[3px] border-[#2a2622] shadow-[0_6px_0_0_#2a2622] ${className}`}>
      <Image src={src} alt={alt} priority sizes="(min-width: 1024px) 560px, 100vw" className="h-auto w-full" />
    </div>
  );
}

/** Hero illustration per category, also used as each page's social share image. */
export const categoryHeroImage: Record<Category["slug"], { src: StaticImageData; alt: string }> = {
  "classic-cartoon-characters": { src: classicFox, alt: "Our original fox mascot drawn in a vintage cartoon style, dancing on a film strip beside an old movie camera" },
  "animal-cartoon-characters": { src: bannerAnimal, alt: "Original cartoon animals walking together: a rabbit in overalls, a cat in a scarf, a duck with glasses, and a small mouse" },
  "cartoon-villains": { src: bannerVillains, alt: "Original cartoon villain in a top hat and cape rubbing his hands, with a castle under the moon behind him" },
  "cartoon-sidekicks": { src: bannerSidekicks, alt: "Original fox hero with a scarf standing confidently beside a nervous sidekick holding a map" },
  "tv-cartoon-characters": { src: tvCouch, alt: "Our five original mascots on a cozy couch, seen from behind, watching a retro TV with a bowl of popcorn" },
};

/** Medium-size rounded illustration used inside page sections. */
export function SceneImage({ src, alt, className = "" }: { src: StaticImageData; alt: string; className?: string }) {
  return (
    <Image
      src={src}
      alt={alt}
      sizes="(min-width: 768px) 448px, 100vw"
      className={`h-auto w-full rounded-2xl border-2 border-stone ${className}`}
    />
  );
}

/* ——— Heroes ——— */

export function CategoryHero({ cat, members }: { cat: Category; members: Character[] }) {
  switch (cat.slug) {
    case "classic-cartoon-characters":
      return (
        <section className="relative overflow-hidden border-b-4 border-[#2a2622] bg-[#f4e8cc] text-[#2a2622] dark:bg-[#2a2318] dark:text-ink">
          <div aria-hidden="true" className="absolute inset-0 tex-grain opacity-70" />
          <div aria-hidden="true" className="absolute inset-y-0 left-0 w-6 bg-[repeating-linear-gradient(to_bottom,#2a2622_0_14px,transparent_14px_26px)] opacity-80" />
          <div aria-hidden="true" className="absolute inset-y-0 right-0 w-6 bg-[repeating-linear-gradient(to_bottom,#2a2622_0_14px,transparent_14px_26px)] opacity-80" />
          <div className="container-page relative grid items-center gap-8 py-12 lg:grid-cols-2 lg:py-16">
            <HeroText cat={cat} members={members} tone="light" eyebrow={`Before ${1960} · Golden age`} />
            <div className="relative animate-fade-up [animation-delay:120ms]">
              <ClassicCameraArt className="absolute -left-10 -top-14 hidden w-32 -rotate-12 lg:block" />
              <FramedImage src={classicFox} alt="Our original fox mascot drawn in a vintage 1930s cartoon style, dancing on a film strip beside an old movie camera" className="rotate-1 bg-[#f4e8cc]" />
            </div>
          </div>
        </section>
      );
    case "animal-cartoon-characters":
      return (
        <section className="relative overflow-hidden bg-gradient-to-b from-[#cfe7c4] via-[#e6f1dc] to-cream dark:from-[#1b2c1f] dark:via-[#18211b] dark:to-cream">
          <HillsBand className="absolute inset-x-0 bottom-0 h-24 w-full" />
          <Leaf className="absolute left-[3%] top-8 h-12 w-12 rotate-12 text-[#7fb06a]" />
          <Leaf className="absolute right-[4%] top-20 h-9 w-9 -rotate-45 text-[#5f9a58]" />
          <div className="container-page relative grid items-center gap-8 pb-16 pt-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,34rem)]">
            <HeroText cat={cat} members={members} tone="light" eyebrow="From the animal kingdom" />
            <FramedImage src={bannerAnimal} alt="Original cartoon animals walking together: a rabbit in overalls, a cat in a scarf, a duck with glasses, and a small mouse" className="animate-fade-up rotate-1 [animation-delay:120ms]" />
          </div>
        </section>
      );
    case "cartoon-villains":
      return (
        <section className="relative overflow-hidden bg-[#24173a] text-white">
          <div aria-hidden="true" className="absolute -right-20 top-10 h-72 w-72 rounded-full bg-[#f6ebd3]/15 blur-2xl" />
          <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(124,82,196,0.45),transparent_60%)]" />
          <Bat className="absolute left-[46%] top-10 w-10 text-black/60" />
          <Bat className="absolute left-[54%] top-20 w-7 text-black/50" />
          <div className="container-page relative grid items-center gap-8 py-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,34rem)] lg:py-16">
            <HeroText cat={cat} members={members} tone="dark" eyebrow="Masterminds & troublemakers" />
            <FramedImage src={bannerVillains} alt="Original cartoon villain in a top hat and cape rubbing his hands, with a castle under the moon behind him" className="animate-fade-up -rotate-1 border-[#c9b8f5] shadow-[0_6px_0_0_#c9b8f5] [animation-delay:120ms]" />
          </div>
        </section>
      );
    case "cartoon-sidekicks":
      return (
        <section className="relative overflow-hidden border-b-4 border-[#2a2622] bg-[#ffe06b] text-[#2a2622] dark:bg-[#3a3216] dark:text-ink">
          <div aria-hidden="true" className="absolute inset-0 tex-halftone opacity-40" />
          <div aria-hidden="true" className="absolute -left-40 -top-40 h-[30rem] w-[30rem] rounded-full bg-[repeating-conic-gradient(#ffd23f_0deg_10deg,transparent_10deg_20deg)] opacity-50 [mask-image:radial-gradient(circle,black_20%,transparent_70%)]" />
          <div className="container-page relative grid items-center gap-8 py-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,34rem)] lg:py-16">
            <HeroText cat={cat} members={members} tone="light" eyebrow="Loyal friends & partners" />
            <div className="relative animate-fade-up [animation-delay:120ms]">
              <StarBurst className="absolute -right-6 -top-10 z-10 w-28 rotate-12" fill="#ff8a5c" />
              <span className="absolute -right-1 -top-1 z-10 rotate-12 font-display text-2xl font-bold text-white [text-shadow:2px_2px_0_#2a2622]">POW!</span>
              <FramedImage src={bannerSidekicks} alt="Original fox hero with a scarf standing confidently beside a nervous sidekick holding a map" className="rotate-[-2deg] bg-white" />
            </div>
          </div>
        </section>
      );
    case "tv-cartoon-characters":
      return (
        <section className="relative overflow-hidden bg-gradient-to-br from-[#fbd9cb] via-[#fbe9df] to-[#e3d6f3] dark:from-[#3a2520] dark:via-[#2a201f] dark:to-[#251f33]">
          <div aria-hidden="true" className="absolute inset-0 bg-[repeating-linear-gradient(to_bottom,transparent_0_3px,rgba(0,0,0,0.03)_3px_4px)]" />
          <Sparkle className="absolute left-[40%] top-12 h-6 w-6 text-[#e86f4a]" />
          <div className="container-page relative grid items-center gap-8 py-12 lg:grid-cols-2 lg:py-16">
            <HeroText cat={cat} members={members} tone="light" eyebrow="Now showing on TV" />
            <div className="relative animate-fade-up [animation-delay:120ms]">
              <RetroTvArt className="absolute -right-6 -top-16 z-10 hidden w-28 rotate-6 lg:block" />
              <FramedImage src={tvCouch} alt="Our five original mascots on a cozy couch, seen from behind, watching a retro TV with a bowl of popcorn" className="-rotate-1" />
            </div>
          </div>
        </section>
      );
  }
}

/* ——— Signature sections (one per category) ——— */

export function CategorySignature({ cat, members }: { cat: Category; members: Character[] }) {
  switch (cat.slug) {
    case "classic-cartoon-characters": {
      const decades = decadeGroups(members);
      return (
        <section aria-labelledby="timeline" className="py-12">
          <h2 id="timeline" className="text-3xl">A timeline of the classic era</h2>
          <p className="mt-1 text-muted">When the characters in our directory first appeared, decade by decade.</p>
          <ol className="relative mt-8 grid gap-4 md:grid-cols-4">
            <span aria-hidden="true" className="absolute left-0 right-0 top-5 hidden h-1 rounded bg-[#2a2622]/15 md:block" />
            {decades.map((d) => {
              const names = d.ids.map((id) => members.find((m) => m.id === id)!.name);
              return (
                <li key={d.key} className="relative">
                  <span className="relative z-10 inline-grid h-10 place-items-center rounded-full border-2 border-[#2a2622] bg-[#f4e8cc] px-4 font-display font-semibold text-[#2a2622]">{d.label}</span>
                  <div className="mt-3 rounded-2xl border border-stone bg-paper p-4">
                    <p className="font-semibold">{d.ids.length} debut{d.ids.length === 1 ? "" : "s"}</p>
                    <p className="mt-1 text-sm text-muted">{names.slice(0, 5).join(", ")}{names.length > 5 ? `, and ${names.length - 5} more` : ""}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </section>
      );
    }
    case "animal-cartoon-characters": {
      const anthropomorphism = [
        { label: "Animal-like", example: "Pluto", text: "Behaves mostly like a real animal and rarely talks." },
        { label: "Partly human", example: "Bugs Bunny", text: "Walks upright and talks, but keeps strong animal traits." },
        { label: "Fully humanlike", example: "Bluey", text: "Lives in a human-style world with family, school, and home." },
      ];
      return (
        <section aria-labelledby="spectrum" className="py-12">
          <div className="grid items-center gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,28rem)]">
            <div>
              <h2 id="spectrum" className="text-3xl">From animal-like to fully human</h2>
              <p className="mt-1 text-muted">Animators call humanlike animals &ldquo;anthropomorphic&rdquo;. Most animal characters sit somewhere on this scale, like our own mascots enjoying a very human picnic.</p>
            </div>
            <SceneImage src={animalPicnic} alt="Our original bear, bird, and fox mascots sharing sandwiches at a picnic in a sunny forest" />
          </div>
          <ol className="mt-6 grid gap-4 md:grid-cols-3">
            {anthropomorphism.map((a, i) => (
              <li key={a.label} className="rounded-[var(--radius-card)] border border-[#b9d6aa] bg-[#eef6e7] p-5 dark:border-[#2f4a33] dark:bg-[#1b2a1e]">
                <div className="flex items-center gap-2" aria-hidden="true">
                  {[0, 1, 2].map((n) => (
                    <span key={n} className={`h-2.5 flex-1 rounded-full ${n <= i ? "bg-[#5f9a58]" : "bg-[#5f9a58]/20"}`} />
                  ))}
                </div>
                <h3 className="mt-4 font-display text-xl font-semibold">{a.label}</h3>
                <p className="mt-1 text-sm text-muted">{a.text}</p>
                <p className="mt-3 text-sm"><span className="font-semibold">Example:</span> {a.example}</p>
              </li>
            ))}
          </ol>
        </section>
      );
    }
    case "cartoon-villains":
      return (
        <section aria-labelledby="types" className="my-12 rounded-[2rem] bg-[#2b1f42] p-6 text-white sm:p-8">
          <div className="grid items-center gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,26rem)]">
            <div>
              <h2 id="types" className="text-3xl">Types of cartoon villain</h2>
              <p className="mt-1 text-white/75">An editorial grouping of the villains in our directory by how they work. Even our friendly robot mascot can play the schemer.</p>
            </div>
            <SceneImage src={villainLair} alt="Our original robot mascot dressed as a cartoon villain in a top hat and cape, scheming over a map in a candlelit castle room" className="border-[#c9b8f5]" />
          </div>
          <ul className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {VILLAIN_TYPES.map((t) => (
              <li key={t.key} className="rounded-2xl border border-white/10 bg-white/5 p-5">
                <h3 className="font-display text-xl font-semibold text-[#d8cbfa]">{t.label}</h3>
                <p className="mt-1 text-sm text-white/75">{t.description}</p>
                <ul className="mt-3 flex flex-wrap gap-1.5">
                  {t.ids.map((id) => {
                    const c = members.find((m) => m.id === id);
                    return c ? (
                      <li key={id}>
                        <Link href={finderUrl({ c: id })} className="inline-flex rounded-full bg-white/10 px-2.5 py-1 text-xs font-semibold hover:bg-white/20">{c.name}</Link>
                      </li>
                    ) : null;
                  })}
                </ul>
              </li>
            ))}
          </ul>
        </section>
      );
    case "cartoon-sidekicks": {
      const pairs = members.filter((c) => SIDEKICK_PARTNERS[c.id]);
      return (
        <section aria-labelledby="pairs" className="py-12">
          <div className="grid items-center gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,28rem)]">
            <div>
              <h2 id="pairs" className="text-3xl">Famous partnerships</h2>
              <p className="mt-1 text-muted">Who each sidekick in our directory supports, and the job they do in the story.</p>
            </div>
            <SceneImage src={sidekickDuo} alt="Our original fox and bear mascots high-fiving in a comic-book panel" className="border-[#2a2622] shadow-[4px_4px_0_0_#2a2622]" />
          </div>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {pairs.map((c) => {
              const p = SIDEKICK_PARTNERS[c.id];
              return (
                <li key={c.id} className={`relative rounded-2xl border-2 border-[#2a2622] p-4 shadow-[4px_4px_0_0_#2a2622] ${p.side === "villain" ? "bg-[#e7ddf6] dark:bg-[#2b2340]" : "bg-paper"}`}>
                  <p className="font-display text-lg font-semibold">
                    <Link href={finderUrl({ c: c.id })} className="hover:text-accent">{c.name}</Link>
                    <span aria-hidden="true" className="mx-2 text-[#e86f4a]">&amp;</span>
                    <span>{p.partner}</span>
                  </p>
                  <p className="mt-1 text-sm text-muted">{p.dynamic}</p>
                  <span className="absolute right-3 top-3 rounded-full bg-[#ffe06b] px-2 py-0.5 text-[0.65rem] font-bold uppercase text-[#2a2622]">
                    {p.side === "villain" ? "Villain's sidekick" : "Hero's sidekick"}
                  </span>
                </li>
              );
            })}
          </ul>
        </section>
      );
    }
    case "tv-cartoon-characters": {
      const decades = decadeGroups(members);
      return (
        <section aria-labelledby="eras" className="py-12">
          <h2 id="eras" className="text-3xl">Decades on the dial</h2>
          <p className="mt-1 text-muted">How many characters in our directory debuted on television in each decade.</p>
          <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
            {decades.map((d) => (
              <li key={d.key} className="rounded-2xl border-2 border-[#2a2622] bg-[#fbe9df] p-4 text-center text-[#2a2622] shadow-[0_4px_0_0_#2a2622] dark:bg-[#3a2520] dark:text-ink">
                <p className="font-display text-2xl font-semibold">{d.label}</p>
                <p className="text-sm">{d.ids.length} character{d.ids.length === 1 ? "" : "s"}</p>
              </li>
            ))}
          </ul>
        </section>
      );
    }
  }
}

/* ——— Design note: a guide illustration tied to each category ——— */

const designNotes: Record<Category["slug"], { src: StaticImageData; alt: string; title: string; text: string; anchor: string }> = {
  "classic-cartoon-characters": {
    src: guideModelSheet,
    alt: "Model sheet turnaround of our original fox mascot from the front, three-quarter, side, and back",
    title: "Model sheets kept classic characters consistent",
    text: "Studios have used model sheets since the early days of animation so that many artists could draw the same character the same way, frame after frame.",
    anchor: "model-sheet",
  },
  "animal-cartoon-characters": {
    src: guideProportions,
    alt: "Our original fox mascot drawn three ways: chibi, standard, and tall and stylized",
    title: "Proportions decide how an animal character feels",
    text: "A big head and short limbs read as young and cute; a taller, slimmer build feels more grown-up or heroic. Animal designers push these choices hard.",
    anchor: "proportions",
  },
  "cartoon-villains": {
    src: guideShapes,
    alt: "Three original characters built from circles, squares, and triangles",
    title: "Why villains often look sharp",
    text: "Designers frequently build antagonists from angular, triangular shapes and heroes from rounder ones. It's a convention, not a rule, and great villains break it.",
    anchor: "shapes",
  },
  "cartoon-sidekicks": {
    src: guideSilhouette,
    alt: "Four distinct solid silhouettes of original cartoon characters",
    title: "Partners need contrasting silhouettes",
    text: "A hero and sidekick should be told apart at a glance. Different heights, outlines, and shapes make a duo instantly readable, even as solid shadows.",
    anchor: "silhouette",
  },
  "tv-cartoon-characters": {
    src: guideColor,
    alt: "Our original fox mascot in a three-color palette next to the same drawing in grayscale",
    title: "Simple palettes read well on any screen",
    text: "A few strong colors with clear contrast keep a character recognizable on small screens, in thumbnails, and even in grayscale.",
    anchor: "color",
  },
};

export function CategoryDesignNote({ cat }: { cat: Category }) {
  const n = designNotes[cat.slug];
  return (
    <section aria-labelledby="design-note" className="my-12 grid items-center gap-6 rounded-[2rem] border border-stone bg-paper p-6 sm:p-8 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
      <Link href={`/guides/how-to-create-a-cartoon-character#${n.anchor}`} className="block overflow-hidden rounded-2xl transition-transform hover:-translate-y-1">
        <Image src={n.src} alt={n.alt} sizes="(min-width: 768px) 560px, 100vw" className="h-auto w-full rounded-2xl border border-stone" />
      </Link>
      <div>
        <p className="eyebrow bg-mint text-accent">Design note</p>
        <h2 id="design-note" className="mt-3 text-2xl">{n.title}</h2>
        <p className="mt-2 text-muted">{n.text}</p>
        <Link href={`/guides/how-to-create-a-cartoon-character#${n.anchor}`} className="btn btn-secondary mt-4 text-sm">
          Learn more in the design guide →
        </Link>
      </div>
    </section>
  );
}

function Leaf({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={className} viewBox="0 0 48 48" fill="currentColor">
      <path d="M8 40C8 18 22 6 42 6c0 22-12 36-34 34z" />
      <path d="M10 38L34 14" stroke="#fff" strokeOpacity="0.5" strokeWidth="2.5" fill="none" strokeLinecap="round" />
    </svg>
  );
}

function Bat({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={className} viewBox="0 0 64 28" fill="currentColor">
      <path d="M32 8c2-4 4-4 4 0 6-6 16-8 28-2-8 0-12 6-12 12-4-4-10-4-12 2-2-4-6-4-8 0-2-4-6-4-8 0-2-6-8-6-12-2 0-6-4-12-12-12 12-6 22-4 28 2 0-4 2-4 4 0z" />
    </svg>
  );
}
