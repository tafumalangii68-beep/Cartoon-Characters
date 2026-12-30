import { siteConfig } from "@/lib/site-config";

/** Inline contact email link, or a plain note if the owner has not configured one yet. */
export default function ContactEmail() {
  const email = siteConfig.contactEmail;
  if (!email) return <>the contact details on our Contact page (an email address will be published there before launch)</>;
  return <a href={`mailto:${email}`}>{email}</a>;
}
