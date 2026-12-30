import Link from "next/link";
import ContactEmail from "@/components/ContactEmail";
import LegalPage from "@/components/LegalPage";
import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";

const title = "Terms and Conditions";
const description =
  "The terms for using Cartoon Characters, including acceptable use, intellectual property, accuracy of information, and limitation of liability.";

export const metadata = buildMetadata({ title, description, path: "/terms-and-conditions" });

export default function TermsPage() {
  return (
    <LegalPage icon="terms" title={title} description={description} path="/terms-and-conditions"
      intro="By using this website you agree to these terms. If you do not agree, please do not use the site.">
      <h2>1. About the site</h2>
      <p>
        {siteConfig.name} ({siteConfig.url}) is a free, independent informational website about cartoon characters.
        It is provided for general reference and entertainment.
      </p>

      <h2>2. Acceptable use</h2>
      <p>You agree not to:</p>
      <ul>
        <li>use the site in any way that breaks the law or infringes anyone&apos;s rights;</li>
        <li>attempt to disrupt, overload, or gain unauthorized access to the site or its hosting;</li>
        <li>scrape or copy substantial parts of the site&apos;s original content for republication without permission.</li>
      </ul>

      <h2>3. Intellectual property</h2>
      <p>
        The site&apos;s original text, layout, and code are owned by the site owner. You may quote short excerpts
        with a link back to the source page.
      </p>
      <p>
        Character names and any related marks are the property of their respective owners. They are used on this
        site only to identify and describe the characters. The site is not affiliated with, sponsored by, or
        endorsed by any of those owners. Nothing on this site grants you any right to use a character.
      </p>

      <h2>4. Accuracy of information</h2>
      <p>
        We try to keep the directory accurate, but facts such as debut dates and creator credits can be disputed or
        change as new research emerges. The site is provided &ldquo;as is&rdquo; without warranties of any kind,
        and you should verify important facts with primary sources before relying on them. Category and role labels
        are editorial classifications, not official designations.
      </p>

      <h2>5. Availability</h2>
      <p>
        We may change, suspend, or discontinue any part of the site at any time without notice, and we do not
        guarantee that it will always be available or free of errors.
      </p>

      <h2>6. External links</h2>
      <p>Links to other websites are provided for convenience. We are not responsible for their content or practices.</p>

      <h2>7. Limitation of liability</h2>
      <p>
        To the fullest extent permitted by law, the site owner is not liable for any loss or damage arising from
        your use of, or inability to use, the site or its content. Nothing in these terms excludes liability that
        cannot be excluded under applicable law.
      </p>

      <h2>8. Changes to these terms</h2>
      <p>We may update these terms from time to time. Continued use of the site after changes means you accept them.</p>

      <h2>9. Governing law</h2>
      <p>
        These terms are governed by the laws of the jurisdiction in which the site owner is based, unless the law
        where you live requires otherwise.
      </p>

      <h2>10. Contact</h2>
      <p>
        Questions about these terms can be sent using <ContactEmail />. See also the{" "}
        <Link href="/privacy-policy">Privacy Policy</Link> and <Link href="/disclaimer">Disclaimer</Link>.
      </p>
    </LegalPage>
  );
}
