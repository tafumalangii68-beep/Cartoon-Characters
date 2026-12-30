import Link from "next/link";
import { footerNav, siteConfig } from "@/lib/site-config";
import { categoryList } from "@/data/categories";
import CookieSettingsButton from "./CookieSettingsButton";

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-stone bg-sand">
      <div className="container-page grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div className="lg:col-span-2">
          <p className="text-lg font-bold">{siteConfig.name}</p>
          <p className="mt-2 max-w-sm text-sm text-muted">
            An independent guide to famous cartoon characters. Not affiliated with any studio or rights holder.
            Character names are trademarks of their respective owners.
          </p>
        </div>

        <nav aria-label="Categories">
          <p className="text-sm font-semibold">Browse</p>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <Link href="/#finder" className="text-muted hover:text-ink">Character Finder</Link>
            </li>
            {categoryList.map((c) => (
              <li key={c.slug}>
                <Link href={`/categories/${c.slug}`} className="text-muted hover:text-ink">
                  {c.h1}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/guides/how-to-create-a-cartoon-character" className="text-muted hover:text-ink">
                Character Design Guide
              </Link>
            </li>
          </ul>
        </nav>

        <nav aria-label="Site information">
          <p className="text-sm font-semibold">Information</p>
          <ul className="mt-3 space-y-2 text-sm">
            {footerNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-muted hover:text-ink">{item.label}</Link>
              </li>
            ))}
            <li>
              <CookieSettingsButton />
            </li>
          </ul>
        </nav>
      </div>
      <div className="border-t border-stone">
        <p className="container-page py-5 text-xs text-muted">
          © {new Date(siteConfig.contentUpdated).getFullYear()} {siteConfig.name}. Information is provided for general
          reference only.
        </p>
      </div>
    </footer>
  );
}
