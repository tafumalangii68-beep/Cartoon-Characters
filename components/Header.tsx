import Image from "next/image";
import Link from "next/link";
import { mainNav, siteConfig } from "@/lib/site-config";
import logo from "@/public/images/logo.png";
import HeaderSearch from "./HeaderSearch";
import MobileNav from "./MobileNav";
import NavLinks from "./NavLinks";
import ThemeToggle from "./ThemeToggle";

/**
 * Sticky site header.
 * - xl/lg (≥1024px): logo · nav · search · theme toggle
 * - md (768–1023px): logo · search · theme toggle · menu
 * - <md: logo · menu (nav, search and theme toggle live in the menu)
 */
export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-stone bg-cream/90 backdrop-blur-md transition-colors duration-300">
      <div className="container-page flex h-16 items-center gap-3 lg:gap-4 xl:gap-6">
        <Link href="/" className="group flex min-w-0 items-center gap-2 rounded-xl sm:gap-2.5">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-stone bg-paper p-1 shadow-sm transition-colors group-hover:border-accent">
            <Image src={logo} alt="" width={30} height={30} priority className="h-[30px] w-[30px] rounded-lg" />
          </span>
          <span className="truncate font-display text-base font-semibold tracking-tight text-accent sm:text-lg">
            {siteConfig.name}
          </span>
        </Link>

        <nav aria-label="Main" className="mx-auto hidden lg:block">
          <NavLinks items={mainNav} />
        </nav>

        <div className="ml-auto flex shrink-0 items-center gap-2 lg:ml-0">
          <HeaderSearch className="hidden w-64 md:block lg:w-40 xl:w-60" />
          <div className="hidden md:block">
            <ThemeToggle />
          </div>
          <MobileNav items={mainNav} />
        </div>
      </div>
    </header>
  );
}
