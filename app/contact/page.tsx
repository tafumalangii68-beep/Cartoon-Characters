import Image from "next/image";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import MailtoForm from "@/components/MailtoForm";
import RichText from "@/components/RichText";
import { HillsBand } from "@/components/Art";
import { buildMetadata, webPageSchema } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";
import contactImage from "@/public/images/contact-robot.webp";

const title = "Contact Us";
const description =
  "Contact Cartoon Characters to report a correction, suggest a character for the directory, or ask a privacy question.";

export const metadata = buildMetadata({ title, description, path: "/contact", image: contactImage, imageAlt: "Our robot mascot carrying envelopes" });

const reasons = [
  { title: "Corrections", text: "The character's name, what is wrong, and, if possible, a reliable source." },
  { title: "Suggestions", text: "The character's name and where they first appeared." },
  { title: "Privacy questions", text: "Check the [Privacy Policy](/privacy-policy) first; it may already answer your question." },
  { title: "General questions", text: "Many are already answered in our [FAQ](/faq) and on our [About](/about) page." },
];

export default function ContactPage() {
  const email = siteConfig.contactEmail;
  return (
    <>
      <JsonLd data={webPageSchema({ title, description, path: "/contact" })} />
      <section className="relative overflow-hidden bg-gradient-to-b from-[#dcebf8] via-[#eef4ee] to-cream pb-24 dark:from-[#1a2632] dark:via-[#171d1a] dark:to-cream">
        <HillsBand className="absolute inset-x-0 bottom-0 h-24 w-full" />
        <div aria-hidden="true" className="absolute left-[10%] top-10 h-10 w-24 rounded-full bg-white/80 dark:bg-white/10" />
        <div aria-hidden="true" className="absolute left-[14%] top-6 h-12 w-12 rounded-full bg-white/80 dark:bg-white/10" />
        <div className="container-page relative pt-10 text-center">
          <div className="flex justify-center"><Breadcrumbs crumbs={[{ name: "Contact Us", path: "/contact" }]} /></div>
          <h1 className="mt-4 text-4xl sm:text-5xl">Contact Us</h1>
          <p className="mx-auto mt-3 max-w-xl text-lg text-muted">
            Have a question, a correction, or a character suggestion? We&apos;d love to hear from you.
          </p>
        </div>
      </section>

      <div className="container-page relative z-10 -mt-16 grid gap-6 lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)]">
        <aside className="space-y-4">
          <div className="rounded-[var(--radius-card)] border border-stone bg-paper p-6 shadow-[var(--shadow-soft)]">
            <Image src={contactImage} alt="Our original robot mascot carrying a stack of envelopes with hearts" priority sizes="320px" className="h-auto w-full rounded-2xl border border-stone" />
            <p className="mt-4 font-display text-xl font-semibold">Email us</p>
            {email ? (
              <a href={`mailto:${email}`} className="text-link mt-1 inline-block break-all">{email}</a>
            ) : (
              <p className="mt-1 text-sm text-muted">A contact email address has not been published yet. It will appear here before the site launches.</p>
            )}
          </div>
          <ul className="space-y-3">
            {reasons.map((r) => (
              <li key={r.title} className="rounded-2xl border border-stone bg-paper p-4">
                <p className="font-semibold">{r.title}</p>
                <p className="mt-0.5 text-sm text-muted"><RichText text={r.text} /></p>
              </li>
            ))}
          </ul>
        </aside>

        <div className="rounded-[var(--radius-card)] border border-stone bg-paper p-6 shadow-[var(--shadow-lift)] sm:p-8">
          <h2 className="text-2xl">Send a message</h2>
          <p className="mt-1 text-sm text-muted">
            The form opens a draft in your own email app; nothing is sent through this website. Please don&apos;t
            include sensitive personal information.
          </p>
          <div className="mt-6">
            <MailtoForm email={email} />
          </div>
          <p className="mt-6 border-t border-stone pt-4 text-sm text-muted">
            We are a small independent site and cannot promise a reply to every message. See the{" "}
            <Link href="/privacy-policy" className="text-link">Privacy Policy</Link> for how we handle emails.
          </p>
        </div>
      </div>
    </>
  );
}
