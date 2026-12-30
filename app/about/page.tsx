import Link from "next/link";
import LegalPage from "@/components/LegalPage";
import Illustration from "@/components/Illustration";
import aboutImage from "@/public/images/about-notebook.webp";
import { characters } from "@/data/characters";
import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";

const title = "About Us";
const description =
  "About Cartoon Characters: an independent guide to famous cartoon characters, how the directory is compiled, and our editorial standards.";

export const metadata = buildMetadata({ title, description, path: "/about" });

export default function AboutPage() {
  return (
    <LegalPage title={title} description={description} path="/about" showUpdated={false}
      intro="An independent, ad-free reference for people who want quick, reliable facts about famous cartoon characters.">
      <Illustration
        src={aboutImage}
        alt="Original cartoon characters, a fox, a bear, a robot, a bird, and a ghost, climbing out of an open sketchbook on a desk"
        priority
        sizes="(min-width: 768px) 736px, 100vw"
      />
      <h2>What this site is</h2>
      <p>
        {siteConfig.name} is an independent informational website. It offers a free{" "}
        <Link href="/#finder">Character Finder</Link> covering {characters.length} well-known characters, category
        guides, and a guide to designing your own character. There are no accounts, no paywalls, and currently no
        advertising or analytics.
      </p>

      <h2>What this site is not</h2>
      <p>
        We are not affiliated with, sponsored by, or endorsed by any studio, network, publisher, or rights holder
        mentioned on the site. Character names are trademarks of their respective owners and are used only to
        identify the characters being described. We do not publish official character artwork, because we do not
        own it. The illustrations on this site show original characters made for it, such as our goggle-wearing
        fox.
      </p>

      <h2>How the directory is compiled</h2>
      <p>
        Every entry records the same facts: first appearance, year, medium, credited creators, studio or company,
        type, and role. Our editorial rules are:
      </p>
      <ul>
        <li>Dates refer to the first public release or publication, not to production or design.</li>
        <li>Characters from books and comic strips are dated to their original publication.</li>
        <li>Roles describe the character&apos;s main function in the debut work.</li>
        <li>Where credit or dates are disputed, the entry says so instead of picking a side silently.</li>
        <li>Creators are omitted rather than guessed when credit is shared across a studio.</li>
      </ul>
      <p>
        Entries are compiled from widely published information about each character. We do not claim to have
        consulted primary archives for every entry, and mistakes are possible.
      </p>

      <h2>Further reading</h2>
      <p>If you want to go deeper into animation history, these widely cited books are good starting points:</p>
      <ul>
        <li>Leonard Maltin, <em>Of Mice and Magic: A History of American Animated Cartoons</em>.</li>
        <li>Michael Barrier, <em>Hollywood Cartoons: American Animation in Its Golden Age</em> (Oxford University Press).</li>
        <li>Jerry Beck (editor), <em>The 50 Greatest Cartoons</em>.</li>
      </ul>
      <p>
        For film-level facts, the Library of Congress National Film Registry and the official websites of each
        studio are also useful references.
      </p>

      <h2>Corrections</h2>
      <p>
        If you find an error or want to suggest a character, please get in touch through the{" "}
        <Link href="/contact">contact page</Link>. Corrections are reviewed and the &ldquo;last updated&rdquo; date
        on affected pages is changed when content is revised.
      </p>

      <h2>Privacy by design</h2>
      <p>
        The Character Finder runs entirely in your browser. Your searches are not sent to us or stored. The only
        thing the site saves is your cookie choice. See the <Link href="/privacy-policy">Privacy Policy</Link> for
        details.
      </p>
    </LegalPage>
  );
}
