import Link from "next/link";
import ContactEmail from "@/components/ContactEmail";
import CookieSettingsButton from "@/components/CookieSettingsButton";
import LegalPage from "@/components/LegalPage";
import { CONSENT_STORAGE_KEY } from "@/lib/consent";
import { THEME_STORAGE_KEY } from "@/lib/theme";
import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";

const title = "Privacy Policy";
const description =
  "How Cartoon Characters handles your information: searches stay in your browser, one storage item remembers your cookie choice, and no analytics or ads are used.";

export const metadata = buildMetadata({ title, description, path: "/privacy-policy" });

export default function PrivacyPolicyPage() {
  return (
    <LegalPage icon="privacy" title={title} description={description} path="/privacy-policy"
      intro="Short version: we do not ask for, collect, or sell personal information. Your searches stay in your browser.">
      <h2>Who we are</h2>
      <p>
        This policy covers {siteConfig.url} (&ldquo;the site&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;). You can
        contact us using <ContactEmail />.
      </p>

      <h2>Information we collect</h2>
      <p>
        The site has no accounts, sign-up forms, comments, or newsletter. We do not ask you for personal
        information.
      </p>

      <h3>Character Finder searches</h3>
      <p>
        Everything you type or select in the Character Finder is processed by JavaScript in your own browser. It is
        not sent to our servers or to anyone else, and it is not saved: when you leave or reload the page, it is
        gone.
      </p>

      <h3>Browser storage</h3>
      <p>
        We save at most two small items in your browser&apos;s local storage. <code>{CONSENT_STORAGE_KEY}</code>{" "}
        records whether you accepted or rejected optional cookies, and when. <code>{THEME_STORAGE_KEY}</code> is
        saved only if you use the light/dark theme toggle, and records the theme you chose. Both stay on your device
        until you clear your browser data, and we cannot read them remotely. You can review or change your cookie
        choice at any time using <CookieSettingsButton className="text-accent underline" />.
      </p>

      <h3>Analytics and advertising</h3>
      <p>
        The site does not currently use any analytics, advertising, or social media tracking scripts, and no such
        script runs whether you accept or reject optional cookies. If that changes, we will update this policy, list
        the services, and load them only after you consent.
      </p>

      <h3>Server logs</h3>
      <p>
        Like any website, the site is delivered by a hosting provider. When your browser requests a page, the
        hosting provider&apos;s servers may automatically record technical information such as your IP address,
        browser type, the page requested, and the time of the request, for security and to operate the service.
        We do not use these logs to identify individual visitors.
      </p>

      <h3>Emails you send us</h3>
      <p>
        If you email us, we receive your email address and whatever you include in your message. We use it only to
        read and reply to your message, and we delete it when it is no longer needed for that purpose. The contact
        page form does not send anything itself; it only opens a draft in your own email app.
      </p>

      <h2>Third-party services</h2>
      <p>
        The site does not load fonts, scripts, or images from third-party services. Its heading font is bundled
        with the site and served from our own domain. Links to other websites are
        governed by those websites&apos; own privacy policies.
      </p>

      <h2>Sharing and selling</h2>
      <p>We do not sell or share personal information, and we do not use it for targeted advertising.</p>

      <h2>Your rights</h2>
      <p>
        Depending on where you live, you may have rights to access, correct, or delete personal information about
        you, and to opt out of its sale or sharing. Because we hold very little information, the most relevant
        rights are about emails you have sent us; contact us to exercise them. You can delete the consent item
        yourself at any time by clearing your browser&apos;s site data. The same applies to the saved theme.
      </p>

      <h2>Children</h2>
      <p>
        The site is a general-audience reference and does not knowingly collect personal information from children
        under 13. If you believe a child has sent us personal information by email, contact us and we will delete
        it.
      </p>

      <h2>Changes to this policy</h2>
      <p>
        We will update this page if our practices change and revise the &ldquo;last updated&rdquo; date above. See
        also our <Link href="/cookie-policy">Cookie Policy</Link> and{" "}
        <Link href="/terms-and-conditions">Terms and Conditions</Link>.
      </p>
    </LegalPage>
  );
}
