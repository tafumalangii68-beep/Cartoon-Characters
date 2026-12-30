import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { categoryList } from "@/data/categories";
import { FINDER_PATH, footerNav, siteConfig, socialLinks } from "@/lib/site-config";
import mascot from "@/public/images/contact-envelope.webp";
import BrandLogo from "./BrandLogo";
import CookieSettingsButton from "./CookieSettingsButton";
import { BookIcon, Bush, ChevronRight, Clapperboard, Hills, InfoIcon, SocialIcon } from "./FooterArt";

const linkClass =
  "group inline-flex items-center gap-1.5 rounded text-sm text-ink/85 transition-colors hover:text-footer-teal dark:hover:text-accent";

function FooterLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <li>
      <Link href={href} className={linkClass}>
        {children}
        <ChevronRight />
      </Link>
    </li>
  );
}

function ColumnHeading({ icon, children }: { icon: ReactNode; children: ReactNode }) {
  return (
    <h2 className="inline-flex items-center gap-2 rounded-xl bg-footer-mint px-3 py-1.5 text-base tracking-tight text-ink">
      <span className="text-footer-teal dark:text-accent [&_svg]:h-5 [&_svg]:w-5">{icon}</span>
      {children}
    </h2>
  );
}

const browseLinks = [
  { label: "Character Finder", href: FINDER_PATH },
  ...categoryList.map((c) => ({ label: c.h1, href: `/categories/${c.slug}` })),
  { label: "Character Design Guide", href: "/guides/how-to-create-a-cartoon-character" },
  { label: "Blog", href: "/blog" },
];

export default function Footer() {
  const socials = socialLinks.filter((s) => s.url);
  const year = new Date(siteConfig.contentUpdated).getFullYear();

  return (
    <footer className="relative mt-16 overflow-hidden border-t border-footer-divider bg-footer-bg transition-colors duration-300">
      <div className="container-page grid grid-cols-2 gap-x-6 gap-y-8 pb-4 pt-10 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_minmax(0,1fr)] lg:gap-0">
        {/* Brand */}
        <div className="col-span-2 lg:col-span-1 lg:pr-8">
          <BrandLogo />
          <div className="mt-4 flex items-center gap-5">
            <div className="min-w-0 max-w-xs lg:flex-1">
              <p className="text-sm leading-relaxed text-muted">
                An independent guide to famous cartoon characters. Not affiliated with any studio or rights holder.
                Character names are trademarks of their respective owners.
              </p>
              {/* Icons with a URL in lib/site-config.ts are links; the rest show as "coming soon". */}
              <ul className="mt-4 flex flex-wrap items-center gap-2" aria-label="Follow us">
                {socialLinks.map((s) => (
                  <li key={s.network}>
                    {s.url ? (
                      <a
                        href={s.url}
                        target="_blank"
                        rel="me noopener noreferrer"
                        aria-label={`${siteConfig.name} on ${s.label}`}
                        className="grid h-9 w-9 place-items-center rounded-full bg-footer-teal text-white shadow-[0_2px_0_0_rgba(0,0,0,0.18)] transition-transform hover:-translate-y-0.5 [&_svg]:h-4 [&_svg]:w-4"
                      >
                        <SocialIcon network={s.network} />
                      </a>
                    ) : (
                      <span
                        role="img"
                        aria-label={`${s.label} (coming soon)`}
                        title={`${s.label}: coming soon`}
                        className="grid h-9 w-9 cursor-default place-items-center rounded-full bg-footer-teal/75 text-white [&_svg]:h-4 [&_svg]:w-4"
                      >
                        <SocialIcon network={s.network} />
                      </span>
                    )}
                  </li>
                ))}
                {socials.length === 0 && <li className="text-xs text-muted">Social pages coming soon</li>}
              </ul>
            </div>
            {/* Mascot in a round frame */}
            <div aria-hidden="true" className="relative hidden shrink-0 sm:block">
              <svg className="absolute -left-4 -top-2 z-10 h-7 w-7 text-ink" viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round">
                <path d="M8 8l7 8M21 4v11M33 9l-6 8" />
              </svg>
              <div className="h-24 w-24 overflow-hidden rounded-full border-2 border-footer-teal bg-[#fbf3e6] shadow-[0_3px_0_0_var(--footer-teal)]">
                <Image src={mascot} alt="" sizes="96px" className="h-full w-full scale-[1.12] object-cover object-[42%_30%]" />
              </div>
            </div>
          </div>
        </div>

        {/* Browse */}
        <nav aria-label="Browse" className="lg:border-l lg:border-footer-divider lg:px-8">
          <ColumnHeading icon={<BookIcon />}>Browse</ColumnHeading>
          <ul className="mt-3 space-y-1.5 pl-1">
            {browseLinks.map((l) => (
              <FooterLink key={l.href} href={l.href}>{l.label}</FooterLink>
            ))}
          </ul>
        </nav>

        {/* Information */}
        <nav aria-label="Site information" className="lg:border-l lg:border-footer-divider lg:pl-8">
          <ColumnHeading icon={<InfoIcon />}>Information</ColumnHeading>
          <ul className="mt-3 space-y-1.5 pl-1">
            {footerNav.map((item) => (
              <FooterLink key={item.href} href={item.href}>{item.label}</FooterLink>
            ))}
            <li>
              <CookieSettingsButton className={linkClass}>
                <ChevronRight />
              </CookieSettingsButton>
            </li>
          </ul>
        </nav>
      </div>

      {/* Scenery + copyright bar */}
      <div className="relative pt-6">
        <Hills className="absolute inset-x-0 bottom-0 h-16 w-full" />
        <Bush className="absolute -left-8 bottom-3 w-24 sm:w-32" />
        <Bush className="absolute -right-8 bottom-5 hidden w-28 sm:block" flip />
        <div className="container-page relative pb-3">
          <div className="relative flex items-center rounded-xl border-2 border-[#fbf8ed]/80 bg-footer-teal px-4 py-2.5 sm:px-6 sm:pr-36">
            <p className="text-xs text-white sm:text-sm">
              © {year} {siteConfig.name}. Information is provided for general reference only.
            </p>
            <Clapperboard className="absolute -top-8 right-2 hidden w-28 sm:block" />
          </div>
        </div>
      </div>
    </footer>
  );
}
