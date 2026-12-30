import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { categoryList } from "@/data/categories";
import { footerNav, siteConfig, socialLinks } from "@/lib/site-config";
import logo from "@/public/images/logo.png";
import mascot from "@/public/images/contact-envelope.webp";
import CookieSettingsButton from "./CookieSettingsButton";
import { BookIcon, Bush, ChevronRight, Clapperboard, Hills, InfoIcon, SocialIcon } from "./FooterArt";

const linkClass =
  "group inline-flex items-center gap-2 rounded text-[0.95rem] text-ink/85 transition-colors hover:text-footer-teal dark:hover:text-accent";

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
    <h2 className="inline-flex items-center gap-2.5 rounded-2xl bg-footer-mint px-4 py-2 font-sans text-lg font-extrabold tracking-tight text-ink">
      <span className="text-footer-teal dark:text-accent">{icon}</span>
      {children}
    </h2>
  );
}

const browseLinks = [
  { label: "Character Finder", href: "/#finder" },
  ...categoryList.map((c) => ({ label: c.h1, href: `/categories/${c.slug}` })),
  { label: "Character Design Guide", href: "/guides/how-to-create-a-cartoon-character" },
];

export default function Footer() {
  const socials = socialLinks.filter((s) => s.url);
  const year = new Date(siteConfig.contentUpdated).getFullYear();

  return (
    <footer className="relative mt-20 overflow-hidden border-t border-footer-divider bg-footer-bg transition-colors duration-300">
      <div className="container-page grid gap-10 pb-10 pt-14 md:grid-cols-2 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)_minmax(0,1fr)] lg:gap-0">
        {/* Brand */}
        <div className="md:col-span-2 lg:col-span-1 lg:pr-10">
          <Link
            href="/"
            className="inline-flex max-w-full items-center gap-2 rounded-2xl border-[2.5px] border-footer-teal bg-paper py-1.5 pl-1.5 pr-4 shadow-[0_3px_0_0_var(--footer-teal)] transition-transform hover:-translate-y-0.5"
          >
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-footer-teal text-sm font-extrabold text-white">CC</span>
            <Image src={logo} alt="" width={40} height={40} className="-my-3 h-12 w-12 shrink-0 rounded-full border-[2.5px] border-footer-teal bg-paper" />
            <span className="whitespace-nowrap font-sans text-lg font-extrabold tracking-tight text-ink sm:text-xl">{siteConfig.name}</span>
          </Link>
          <div className="mt-5 flex items-center gap-6 md:gap-10 lg:gap-6">
          <div className="min-w-0 max-w-sm lg:flex-1">
            <p className="max-w-sm text-[0.95rem] leading-relaxed text-muted">
              An independent guide to famous cartoon characters. Not affiliated with any studio or rights holder.
              Character names are trademarks of their respective owners.
            </p>
            {socials.length > 0 && (
              <ul className="mt-5 flex flex-wrap gap-3" aria-label="Follow us">
                {socials.map((s) => (
                  <li key={s.network}>
                    <a
                      href={s.url}
                      target="_blank"
                      rel="me noopener noreferrer"
                      aria-label={`${siteConfig.name} on ${s.label}`}
                      className="grid h-11 w-11 place-items-center rounded-full bg-footer-teal text-white shadow-[0_3px_0_0_rgba(0,0,0,0.18)] transition-transform hover:-translate-y-0.5"
                    >
                      <SocialIcon network={s.network} />
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Mascot in a round frame, with motion accents */}
          <div aria-hidden="true" className="relative hidden shrink-0 sm:block">
            <svg className="absolute -left-5 -top-3 z-10 h-10 w-10 text-ink" viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round">
              <path d="M8 8l7 8M21 4v11M33 9l-6 8" />
            </svg>
            <div className="h-36 w-36 overflow-hidden rounded-full border-[2.5px] border-footer-teal bg-[#fbf3e6] shadow-[0_4px_0_0_var(--footer-teal)] xl:h-40 xl:w-40">
              <Image src={mascot} alt="" sizes="160px" className="h-full w-full scale-[1.12] object-cover object-[42%_30%]" />
            </div>
          </div>
          </div>
        </div>

        {/* Browse */}
        <nav aria-label="Browse" className="lg:border-l lg:border-footer-divider lg:px-10">
          <ColumnHeading icon={<BookIcon />}>Browse</ColumnHeading>
          <ul className="mt-5 space-y-3 pl-1">
            {browseLinks.map((l) => (
              <FooterLink key={l.href} href={l.href}>{l.label}</FooterLink>
            ))}
          </ul>
        </nav>

        {/* Information */}
        <nav aria-label="Site information" className="lg:border-l lg:border-footer-divider lg:pl-10">
          <ColumnHeading icon={<InfoIcon />}>Information</ColumnHeading>
          <ul className="mt-5 space-y-3 pl-1">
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
      <div className="relative pt-10">
        <Hills className="absolute inset-x-0 bottom-0 h-28 w-full" />
        <Bush className="absolute -left-10 bottom-6 w-40 sm:w-52" />
        <Bush className="absolute -right-12 bottom-10 hidden w-44 sm:block" flip />
        <div className="container-page relative pb-4">
          <div className="relative flex min-h-16 items-center rounded-2xl border-2 border-[#fbf8ed]/80 bg-footer-teal px-5 py-4 pr-5 shadow-[0_8px_24px_-12px_rgba(23,104,93,0.6)] sm:px-7 sm:pr-48">
            <p className="text-sm text-white sm:text-[0.95rem]">
              © {year} {siteConfig.name}. Information is provided for general reference only.
            </p>
            <Clapperboard className="absolute -top-14 right-2 hidden w-44 sm:block" />
          </div>
        </div>
      </div>
    </footer>
  );
}
