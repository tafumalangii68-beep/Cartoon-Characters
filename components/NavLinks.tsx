"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { NavItem } from "@/lib/site-config";

/** True when `href` is the current section. Anchor links (/#finder) never count as the active page. */
export function isActive(pathname: string, href: string): boolean {
  if (href.includes("#")) return false;
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(href + "/");
}

/** Navigation links with a teal pill on the active page. Used by the desktop header and the mobile menu. */
export default function NavLinks({
  items,
  layout = "row",
  onNavigate,
}: {
  items: NavItem[];
  layout?: "row" | "column";
  onNavigate?: () => void;
}) {
  const pathname = usePathname();
  return (
    <ul className={layout === "row" ? "flex items-center gap-0.5 xl:gap-1" : "flex flex-col gap-1"}>
      {items.map((item) => {
        const active = isActive(pathname, item.href);
        return (
          <li key={item.href}>
            <Link
              href={item.href}
              onClick={onNavigate}
              aria-current={active ? "page" : undefined}
              className={`block rounded-full font-medium transition-colors duration-200 ${
                layout === "row" ? "px-2.5 py-1.5 text-sm xl:px-3.5" : "px-4 py-3 text-base"
              } ${active ? "bg-accent-solid text-white shadow-sm" : "text-muted hover:bg-sand hover:text-ink"}`}
            >
              {item.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
