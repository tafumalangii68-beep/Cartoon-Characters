import Image from "next/image";
import Link from "next/link";
import contactImage from "@/public/images/contact-envelope.webp";
import LegalPage from "@/components/LegalPage";
import MailtoForm from "@/components/MailtoForm";
import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";

const title = "Contact Us";
const description =
  "Contact Cartoon Characters to report a correction, suggest a character for the directory, or ask a privacy question.";

export const metadata = buildMetadata({ title, description, path: "/contact" });

export default function ContactPage() {
  const email = siteConfig.contactEmail;
  return (
    <LegalPage title={title} description={description} path="/contact" showUpdated={false}
      intro="Found a mistake, want to suggest a character, or have a question about privacy? Email us.">
      <Image
        src={contactImage}
        alt=""
        priority
        sizes="280px"
        className="h-auto w-[220px] rounded-[var(--radius-card)] border border-stone sm:float-right sm:ml-6 sm:w-[280px]"
      />
      {email ? (
        <>
          <p>
            Email: <a href={`mailto:${email}`}>{email}</a>
          </p>
          <p>
            You can also use the form below to prepare an email. It opens a draft in your own email app; nothing is
            sent through this website.
          </p>
          <MailtoForm email={email} />
        </>
      ) : (
        <p className="rounded-lg border border-stone bg-sand p-4">
          A contact email address has not been published yet. It will appear on this page before the site launches.
        </p>
      )}

      <h2>What to include</h2>
      <ul>
        <li><strong>Corrections:</strong> the character&apos;s name, what is wrong, and, if possible, a reliable source.</li>
        <li><strong>Suggestions:</strong> the character&apos;s name and where they first appeared.</li>
        <li><strong>Privacy questions:</strong> see the <Link href="/privacy-policy">Privacy Policy</Link> first; it may already answer your question.</li>
      </ul>
      <p>
        Please do not send sensitive personal information. We are a small independent site and cannot promise a
        reply to every message.
      </p>
    </LegalPage>
  );
}
