import Link from "next/link";
import CookieSettingsButton from "@/components/CookieSettingsButton";
import LegalPage from "@/components/LegalPage";
import { CONSENT_STORAGE_KEY } from "@/lib/consent";
import { THEME_STORAGE_KEY } from "@/lib/theme";
import { buildMetadata } from "@/lib/seo";

const title = "Cookie Policy";
const description =
  "Which cookies and browser storage Cartoon Characters uses: a single necessary item that remembers your cookie choice, and no analytics or marketing cookies.";

export const metadata = buildMetadata({ title, description, path: "/cookie-policy" });

export default function CookiePolicyPage() {
  return (
    <LegalPage icon="cookies" title={title} description={description} path="/cookie-policy"
      intro="This site uses no tracking cookies. It stores small items in your browser only to remember your cookie choice and, if you change it, your theme.">
      <h2>What cookies and browser storage are</h2>
      <p>
        Cookies are small text files a website can save in your browser. Local storage is a similar browser feature
        that lets a site keep small amounts of data on your device. Privacy laws generally treat both the same way,
        so this policy covers both.
      </p>

      <h2>What we use</h2>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[32rem] border-collapse text-left text-sm">
          <thead className="bg-sand">
            <tr>
              <th scope="col" className="border border-stone px-3 py-2">Name</th>
              <th scope="col" className="border border-stone px-3 py-2">Category</th>
              <th scope="col" className="border border-stone px-3 py-2">Purpose</th>
              <th scope="col" className="border border-stone px-3 py-2">Duration</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border border-stone px-3 py-2"><code>{CONSENT_STORAGE_KEY}</code> (local storage)</td>
              <td className="border border-stone px-3 py-2">Necessary</td>
              <td className="border border-stone px-3 py-2">Remembers your cookie choice so the banner is not shown on every page.</td>
              <td className="border border-stone px-3 py-2">Until you clear site data or change your choice</td>
            </tr>
            <tr>
              <td className="border border-stone px-3 py-2"><code>{THEME_STORAGE_KEY}</code> (local storage)</td>
              <td className="border border-stone px-3 py-2">Necessary (preference you set)</td>
              <td className="border border-stone px-3 py-2">Remembers the light or dark theme you chose with the theme toggle. Saved only if you use the toggle.</td>
              <td className="border border-stone px-3 py-2">Until you clear site data</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>The site sets no other cookies and uses no other browser storage.</p>

      <h2>Categories</h2>
      <h3>Necessary</h3>
      <p>
        Storage needed for the site to work as you expect: remembering your consent choice and, if you set one, your
        theme. It cannot be switched off in the settings because without it we could not remember that you switched
        things off.
      </p>
      <h3>Analytics (optional, off by default)</h3>
      <p>Would measure how the site is used. No analytics service is currently installed.</p>
      <h3>Marketing (optional, off by default)</h3>
      <p>Would support advertising. No marketing or advertising service is currently installed.</p>
      <p>
        Accepting these categories today has no effect, because no optional services exist. If we add one, we will
        list it here, ask again for your consent, and load it only if you agree.
      </p>

      <h2>Changing your choice</h2>
      <p>
        Open <CookieSettingsButton className="text-accent underline" /> at any time, also available in the footer
        of every page, to review categories, switch optional ones on or off, or withdraw consent. You can also clear
        the site&apos;s data in your browser settings, after which the banner will appear again.
      </p>
      <p>
        For more about how we handle information, see the <Link href="/privacy-policy">Privacy Policy</Link>.
      </p>
    </LegalPage>
  );
}
