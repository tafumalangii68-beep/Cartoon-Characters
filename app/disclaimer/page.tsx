import Link from "next/link";
import LegalPage from "@/components/LegalPage";
import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";

const title = "Disclaimer";
const description =
  "Cartoon Characters is an independent reference site, not affiliated with any studio. Information is for general reference and may contain errors.";

export const metadata = buildMetadata({ title, description, path: "/disclaimer" });

export default function DisclaimerPage() {
  return (
    <LegalPage icon="disclaimer" title={title} description={description} path="/disclaimer">
      <h2>No affiliation</h2>
      <p>
        {siteConfig.name} is an independent website. It is not affiliated with, sponsored by, or endorsed by any
        studio, television network, publisher, syndicate, or other rights holder mentioned on the site. All
        character names are trademarks or registered trademarks of their respective owners and are used here for
        identification and commentary only.
      </p>

      <h2>Illustrations</h2>
      <p>
        The site does not reproduce official or copyrighted character artwork. The illustrations on the site show
        original characters created for this website. They are not intended to depict, and are not affiliated
        with, any existing character.
      </p>

      <h2>General information only</h2>
      <p>
        The Character Finder and all content on this site are provided for general reference and entertainment.
        Dates, credits, and classifications are compiled from widely published information and may be incomplete,
        disputed, or wrong. Category and role labels are our own editorial choices. Audience labels describe who a
        work was generally made for and are not content ratings; check official ratings before choosing content for
        children.
      </p>

      <h2>Not legal advice</h2>
      <p>
        Mentions of copyright, trademarks, or the public domain are general information, not legal advice. If you
        plan to use a character in your own work, especially commercially, consult a qualified lawyer.
      </p>

      <p>
        See also our <Link href="/terms-and-conditions">Terms and Conditions</Link>.
      </p>
    </LegalPage>
  );
}
