import Image from "next/image";
import Link from "next/link";
import { mainNav, siteConfig } from "@/lib/site-config";
import logo from "@/public/images/logo.png";
import MobileNav from "./MobileNav";

export default function Header() {
  return (
    <header className="relative border-b border-stone bg-paper">
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2 text-lg font-bold tracking-tight text-ink">
          <Image src={logo} alt="" width={32} height={32} priority className="h-8 w-8" />
          {siteConfig.name}
        </Link>

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="rounded-md px-3 py-2 text-sm font-medium text-muted transition-colors hover:bg-sand hover:text-ink"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <MobileNav items={mainNav} />
      </div>
    </header>
  );
}
