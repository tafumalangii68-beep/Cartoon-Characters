"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import type { NavItem } from "@/lib/site-config";
import NavIcon from "./NavIcon";

/** True when `href` is the current section. */
export function isActive(pathname: string, href: string): boolean {
  if (href.includes("#") || href.includes("?")) return false;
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

function DropdownLink({ item, onClick }: { item: NavItem; onClick: () => void }) {
  return (
    <li>
      <Link
        href={item.href}
        onClick={onClick}
        className="flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium text-ink transition-colors hover:bg-mint focus-visible:bg-mint"
      >
        {item.icon && <NavIcon name={item.icon} className="h-5 w-5 shrink-0" />}
        <span className="whitespace-nowrap">{item.label}</span>
      </Link>
    </li>
  );
}

/** Desktop dropdown. Opens on click or keyboard; closes on Escape, outside click, or navigation. */
function Dropdown({ item, active }: { item: NavItem; active: boolean }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLLIElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const menuId = useId();
  const children = item.children!;
  const twoColumns = children.some((c) => c.column === 2);
  const close = () => setOpen(false);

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
        className={`${pill} inline-flex items-center gap-1 whitespace-nowrap border-2 px-1.5 py-1 text-sm 2xl:px-3 ${
          active ? `${activeCls} border-accent-solid` : open ? "border-accent-solid bg-paper text-ink" : `border-transparent ${idleCls}`
        }`}
      >
        {item.label}
        <Chevron open={open} />
      </button>
      <div
        id={menuId}
        hidden={!open}
        className="absolute left-0 top-full z-50 mt-3 w-max rounded-2xl border-2 border-accent-solid/70 bg-white p-2 shadow-[var(--shadow-lift)] dark:bg-paper"
      >
        {twoColumns ? (
          <div className="grid grid-cols-2 divide-x divide-stone">
            {[1, 2].map((col) => (
              <ul key={col} className={col === 2 ? "pl-2" : "pr-2"}>
                {children.filter((c) => (c.column ?? 1) === col).map((c) => (
                  <DropdownLink key={c.label} item={c} onClick={close} />
                ))}
              </ul>
            ))}
          </div>
        ) : (
          <ul>
            {children.map((c) => (
              <DropdownLink key={c.label} item={c} onClick={close} />
            ))}
          </ul>
        )}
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
          if (item.children) {
            return (
              <li key={item.label}>
                <details className="group rounded-2xl [&[open]]:bg-paper">
                  <summary className={`${pill} flex cursor-pointer list-none items-center justify-between px-4 py-3 text-base [&::-webkit-details-marker]:hidden ${active ? "text-accent" : "text-muted hover:text-ink"}`}>
                    {item.label}
                    <svg aria-hidden="true" className="h-4 w-4 transition-transform group-open:rotate-180" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M6 9l6 6 6-6" /></svg>
                  </summary>
                  <ul className="grid gap-0.5 px-2 pb-2 sm:grid-cols-2">
                    {item.children.map((child) => (
                      <li key={child.label}>
                        <Link
                          href={child.href}
                          onClick={onNavigate}
                          className="flex items-center gap-3 rounded-xl px-3 py-2 text-sm text-ink hover:bg-mint"
                        >
                          {child.icon && <NavIcon name={child.icon} className="h-5 w-5 shrink-0" />}
                          {child.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </details>
              </li>
            );
          }
          return (
            <li key={item.label}>
              <Link
                href={item.href}
                onClick={onNavigate}
                aria-current={active ? "page" : undefined}
                className={`${pill} block px-4 py-3 text-base ${active ? activeCls : idleCls}`}
              >
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    );
  }

  return (
    <ul className="flex items-center gap-0.5">
      {items.map((item) => {
        const active = isActive(pathname, item.href) && item.label === "Categories";
        if (item.children) return <Dropdown key={item.label} item={item} active={active} />;
        const linkActive = isActive(pathname, item.href);
        return (
          <li key={item.label}>
            <Link
              href={item.href}
              onClick={onNavigate}
              aria-current={linkActive ? "page" : undefined}
              className={`${pill} block whitespace-nowrap px-1.5 py-1.5 text-sm 2xl:px-3 ${linkActive ? activeCls : idleCls}`}
            >
              {item.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
