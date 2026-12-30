import Image from "next/image";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import FaqSearch from "@/components/FaqSearch";
import JsonLd from "@/components/JsonLd";
import { Sparkle } from "@/components/Art";
import { generalFaqs } from "@/data/faqs";
import { buildMetadata, faqSchema, webPageSchema } from "@/lib/seo";
import { FINDER_PATH } from "@/lib/site-config";
import faqBird from "@/public/images/faq-bird.webp";

const title = "Cartoon Character FAQ";
const description =
  "Answers to common questions about cartoon characters: who came first, cartoons vs. anime, what makes a character memorable, and how this site works.";

export const metadata = buildMetadata({ title, description, path: "/faq", image: faqBird, imageAlt: "Our bird mascot holding a question-mark sign" });

const byQuestion = (q: string) => generalFaqs.find((f) => f.question.startsWith(q))!;
const groups = [
  {
    title: "About cartoon characters",
    faqs: ["What is a cartoon character", "Who was the first", "What is the difference", "Are cartoons only", "What makes a cartoon"].map(byQuestion),
  },
  {
    title: "About this website",
    faqs: ["Why don't you show", "Is this site affiliated", "How are the facts"].map(byQuestion),
  },
  { title: "Privacy and cookies", faqs: ["Does this website use cookies"].map(byQuestion) },
];

export default function FaqPage() {
  return (
    <>
      <JsonLd data={[webPageSchema({ title, description, path: "/faq" }), faqSchema(generalFaqs)]} />

      <section className="relative overflow-hidden border-b border-stone bg-gradient-to-b from-[#dcebf8] to-cream dark:from-[#1a2632] dark:to-cream">
        <Sparkle className="absolute right-[12%] top-10 h-6 w-6 text-[#e2c25c]" />
        <div className="container-page relative grid items-center gap-8 py-12 md:grid-cols-[minmax(0,1fr)_26rem]">
          <div>
            <Breadcrumbs crumbs={[{ name: "FAQ", path: "/faq" }]} />
            <p className="eyebrow mt-4 bg-paper text-accent">Help center</p>
            <h1 className="mt-3 text-4xl leading-tight sm:text-5xl">Frequently Asked Questions About Cartoon Characters</h1>
            <p className="mt-4 max-w-2xl text-lg text-muted">
              Answers about cartoon characters and how this site works. Questions about using the finder are on the{" "}
              <Link href="/#faq" className="text-link">homepage</Link>.
            </p>
          </div>
          <div className="relative mx-auto w-64 md:w-full">
            <div aria-hidden="true" className="absolute -left-4 -top-4 grid h-16 w-16 rotate-[-8deg] place-items-center rounded-2xl border-2 border-[#2a2622] bg-paper font-display text-3xl font-bold text-accent shadow-[0_4px_0_0_#2a2622]">?</div>
            <Image src={faqBird} alt="Our original bird mascot holding a sign with a big question mark" priority sizes="(min-width: 768px) 400px, 100vw" className="h-auto w-full rounded-[2rem] border-[3px] border-[#2a2622] shadow-[0_6px_0_0_#2a2622]" />
          </div>
        </div>
      </section>

      <div className="container-page py-12">
        <FaqSearch groups={groups} />

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { title: "Look up a character", text: "Search the directory by name, studio, era, or role.", href: FINDER_PATH, cta: "Character Finder" },
            { title: "Browse categories", text: "Classic stars, animals, villains, sidekicks, and TV favorites.", href: "/categories", cta: "All categories" },
            { title: "Read the blog", text: "Short articles on animation history and character design.", href: "/blog", cta: "Blog articles" },
            { title: "Still need help?", text: "Report a mistake, suggest a character, or read about us.", href: "/contact", cta: "Contact us" },
          ].map((c) => (
            <div key={c.title} className="flex flex-col rounded-[var(--radius-card)] border border-stone bg-paper p-6">
              <p className="font-display text-xl font-semibold">{c.title}</p>
              <p className="mt-1 text-muted">{c.text}</p>
              <Link href={c.href} className="btn btn-secondary mt-4 self-start">{c.cta} →</Link>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
