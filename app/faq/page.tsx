import Link from "next/link";
import FaqList from "@/components/FaqList";
import FinderCta from "@/components/FinderCta";
import JsonLd from "@/components/JsonLd";
import PageHeader from "@/components/PageHeader";
import { generalFaqs } from "@/data/faqs";
import { buildMetadata, faqSchema, webPageSchema } from "@/lib/seo";

const title = "Cartoon Character FAQ";
const description =
  "Answers to common questions about cartoon characters: who came first, cartoons vs. anime, what makes a character memorable, and how this site works.";

export const metadata = buildMetadata({ title, description, path: "/faq" });

export default function FaqPage() {
  return (
    <>
      <JsonLd data={[webPageSchema({ title, description, path: "/faq" }), faqSchema(generalFaqs)]} />
      <PageHeader
        crumbs={[{ name: "FAQ", path: "/faq" }]}
        title="Frequently Asked Questions About Cartoon Characters"
        intro={
          <>
            General questions about cartoon characters and this site. Questions about using the finder are answered
            on the <Link href="/#faq" className="text-link">homepage</Link>.
          </>
        }
      />
      <div className="container-page py-12">
        <div className="max-w-3xl">
          <FaqList faqs={generalFaqs} headingLevel="h2" />
        </div>
        <div className="mt-12">
          <FinderCta title="Look up a character" text="Search the directory by name, studio, era, or role." />
        </div>
      </div>
    </>
  );
}
