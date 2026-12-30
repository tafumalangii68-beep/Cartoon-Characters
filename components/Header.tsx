import { mainNav } from "@/lib/site-config";
import BrandLogo from "./BrandLogo";
import HeaderSearch from "./HeaderSearch";
import MobileNav from "./MobileNav";
import NavLinks from "./NavLinks";
import ThemeToggle from "./ThemeToggle";

/**
 * Sticky site header.
 * - ≥1280px: logo · nav (with Categories dropdown) · search · theme toggle
 * - 768–1279px: logo · search · theme toggle · menu
 * - <768px: logo · menu (nav, search and theme toggle live in the menu)
 */
export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-stone bg-cream/90 backdrop-blur-md transition-colors duration-300">
      <div className="container-page flex h-[4.25rem] items-center gap-3 xl:gap-3 2xl:gap-5">
        <BrandLogo priority />

        <nav aria-label="Main" className="mx-auto hidden shrink-0 xl:block">
          <NavLinks items={mainNav} />
        </nav>

        <div className="ml-auto flex shrink-0 items-center gap-2 xl:ml-0">
          <HeaderSearch className="hidden w-64 md:block xl:w-32 2xl:w-52" />
          <div className="hidden md:block">
            <ThemeToggle />
          </div>
          <MobileNav items={mainNav} />
        </div>
      </div>
    </header>
  );
}
