"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import type { NavItem } from "@/lib/site-config";

/** True when `href` is the current section. */
export function isActive(pathname: string, href: string): boolean {
  if (href.includes("#")) return false;
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(href + "/");
}

const pill = "rounded-full font-medium transition-colors duration-200";
const activeCls = "bg-accent-solid text-white shadow-sm";
const idleCls = "text-muted hover:bg-mint hover:text-ink";

function Chevron({ open }: { open: boolean }) {
  return (
    <svg aria-hidden="true" className={`h-3.5 w-3.5 transition-transform duration-200 ${open ? "rotate-180" : ""}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 9l6 6 6-6" />
    </svg>
  );
}

/** Desktop dropdown. Opens on click or keyboard; closes on Escape, outside click, or navigation. */
function Dropdown({ item, active }: { item: NavItem; active: boolean }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLLIElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const menuId = useId();
  const pathname = usePathname();

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => { if (!ref.current?.contains(e.target as Node)) setOpen(false); };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setOpen(false); buttonRef.current?.focus(); }
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("mousedown", onDown); document.removeEventListener("keydown", onKey); };
  }, [open]);

  return (
    <li ref={ref} className="relative">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => setOpen((v) => !v)}
        onKeyDown={(e) => {
          if (e.key === "ArrowDown") {
            e.preventDefault();
            setOpen(true);
            requestAnimationFrame(() => document.getElementById(menuId)?.querySelector("a")?.focus());
          }
        }}
        className={`${pill} inline-flex items-center gap-1 px-2.5 py-1.5 text-sm xl:px-3.5 ${active ? activeCls : idleCls}`}
      >
        {item.label}
        <Chevron open={open} />
      </button>
      <div
        id={menuId}
        hidden={!open}
        className="absolute left-1/2 top-full z-50 mt-2 w-72 -translate-x-1/2 rounded-2xl border border-stone bg-paper p-2 shadow-[var(--shadow-lift)]"
      >
        <ul>
          {item.children!.map((child) => {
            const current = pathname === child.href;
            return (
              <li key={child.href}>
                <Link
                  href={child.href}
                  onClick={() => setOpen(false)}
                  aria-current={current ? "page" : undefined}
                  className={`flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${current ? "bg-mint text-accent" : "text-ink hover:bg-sand"}`}
                >
                  {child.label}
                  <span aria-hidden="true" className="text-muted">→</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </li>
  );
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

  if (layout === "column") {
    return (
      <ul className="flex flex-col gap-1">
        {items.map((item) => {
          const active = isActive(pathname, item.href);
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                onClick={onNavigate}
                aria-current={pathname === item.href ? "page" : undefined}
                className={`${pill} block px-4 py-3 text-base ${active ? activeCls : idleCls}`}
              >
                {item.label}
              </Link>
              {item.children && (
                <ul className="ml-4 mt-1 border-l-2 border-mint pl-3">
                  {item.children.slice(1).map((child) => (
                    <li key={child.href}>
                      <Link
                        href={child.href}
                        onClick={onNavigate}
                        aria-current={pathname === child.href ? "page" : undefined}
                        className={`block rounded-xl px-3 py-2 text-sm ${pathname === child.href ? "font-semibold text-accent" : "text-muted hover:text-ink"}`}
                      >
                        {child.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          );
        })}
      </ul>
    );
  }

  return (
    <ul className="flex items-center gap-0.5 xl:gap-1">
      {items.map((item) => {
        const active = isActive(pathname, item.href);
        if (item.children) return <Dropdown key={item.href} item={item} active={active} />;
        return (
          <li key={item.href}>
            <Link
              href={item.href}
              onClick={onNavigate}
              aria-current={active ? "page" : undefined}
              className={`${pill} block px-2.5 py-1.5 text-sm xl:px-3.5 ${active ? activeCls : idleCls}`}
            >
              {item.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
