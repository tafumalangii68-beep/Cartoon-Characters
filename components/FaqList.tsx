import type { FaqItem } from "@/types";
import RichText from "./RichText";

/** Accessible FAQ list using native <details>, so it works without JavaScript. */
export default function FaqList({ faqs, headingLevel = "h3" }: { faqs: FaqItem[]; headingLevel?: "h2" | "h3" }) {
  const Heading = headingLevel;
  return (
    <div className="divide-y divide-stone rounded-[var(--radius-card)] border border-stone">
      {faqs.map((faq) => (
        <details key={faq.question} className="group px-5 py-4">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 [&::-webkit-details-marker]:hidden">
            <Heading className="text-base font-semibold">{faq.question}</Heading>
            <span aria-hidden="true" className="text-xl leading-none text-muted transition-transform group-open:rotate-45">
              +
            </span>
          </summary>
          <p className="mt-3 text-muted">
            <RichText text={faq.answer} />
          </p>
        </details>
      ))}
    </div>
  );
}
