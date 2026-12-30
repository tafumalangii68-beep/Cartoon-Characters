/**
 * Public site configuration. This is a plain TypeScript file on purpose:
 * the project uses no environment variables, API keys, or .env files.
 * Edit the values here and rebuild.
 */
export const siteConfig = {
  name: "Cartoon Characters",
  /** Canonical origin. No trailing slash. Hostnames are case-insensitive, so it is stored in lowercase. */
  url: "https://cartooncharactershub.com",
  locale: "en_US",
  language: "en",
  tagline: "Search and explore famous cartoon characters",
  description:
    "Search a curated directory of famous cartoon characters by era, role, species, and where they first appeared, with guides to classic characters, villains, sidekicks, and more.",
  /**
   * LAUNCH REQUIREMENT: set the owner's real contact email before publishing.
   * While this is empty, the contact page explains that no email has been published yet.
   */
  contactEmail: "worldwebsites906@gmail.com" as string,
  /** Date the content was last reviewed (YYYY-MM-DD). Used for the sitemap and legal pages. */
  contentUpdated: "2026-12-30",
  /**
   * Optional tracking. Nothing is loaded unless a real service is configured here
   * AND the visitor consents to that category. Both are off/empty by default.
   */
  optionalServices: {
    analytics: [] as string[],
    marketing: [] as string[],
  },
} as const;

/**
 * Social profiles shown as icons in the footer. An icon appears only when its URL
 * is filled in, so the site never shows links to accounts that don't exist.
 */
export const socialLinks: { network: "youtube" | "instagram" | "x" | "facebook" | "pinterest"; label: string; url: string }[] = [
  { network: "youtube", label: "YouTube", url: "" },
  { network: "instagram", label: "Instagram", url: "" },
  { network: "x", label: "X (Twitter)", url: "" },
  { network: "facebook", label: "Facebook", url: "" },
  { network: "pinterest", label: "Pinterest", url: "" },
];

export type NavIconName =
  | "grid" | "star" | "flame" | "layers" | "az" | "heart" | "smile" | "sparkles"
  | "paw" | "person" | "robot" | "monster" | "alien" | "tv" | "clapper"
  | "shield" | "mask" | "people" | "crown" | "bolt" | "wizard";

export interface NavItem {
  label: string;
  href: string;
  /** Optional dropdown items (desktop) / nested list (mobile). */
  children?: NavItem[];
  /** Small icon shown in dropdowns. */
  icon?: NavIconName;
  /** Dropdown column (1 or 2) for two-column menus. */
  column?: 1 | 2;
}

/** URL of the Character Finder. Use `finderUrl()` to build links with a query. */
export const FINDER_PATH = "/character-finder";

/** Finder URL parameters. Every one is optional; the finder ignores invalid values. */
export interface FinderParams {
  q?: string;
  c?: string;
  category?: string;
  role?: string;
  kind?: string;
  medium?: string;
  audience?: string;
  sort?: string;
}

export function finderUrl(params: FinderParams = {}): string {
  const search = new URLSearchParams();
  for (const [k, v] of Object.entries(params)) if (v) search.set(k, v);
  const qs = search.toString();
  return qs ? `${FINDER_PATH}?${qs}` : FINDER_PATH;
}

export const mainNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Character Finder", href: FINDER_PATH },
  {
    // Items without matching data point to the closest real page (see README).
    label: "Cartoon Characters",
    href: FINDER_PATH,
    children: [
      { label: "All Cartoon Characters", href: FINDER_PATH, icon: "grid" },
      { label: "Famous Cartoon Characters", href: finderUrl({ sort: "oldest" }), icon: "star" },
      { label: "Popular Cartoon Characters", href: "/#featured", icon: "flame" },
      { label: "Classic Cartoon Characters", href: "/categories/classic-cartoon-characters", icon: "layers" },
      { label: "Cartoon Characters A–Z", href: finderUrl({ sort: "name" }), icon: "az" },
      { label: "Cute Cartoon Characters", href: finderUrl({ kind: "animal", audience: "family" }), icon: "heart" },
      { label: "Funny Cartoon Characters", href: "/categories/cartoon-sidekicks", icon: "smile" },
      { label: "New Cartoon Characters", href: finderUrl({ sort: "newest" }), icon: "sparkles" },
    ],
  },
  {
    label: "Categories",
    href: "/categories",
    children: [
      { label: "All Categories", href: "/categories", icon: "grid", column: 1 },
      { label: "Animal Characters", href: "/categories/animal-cartoon-characters", icon: "paw", column: 1 },
      { label: "Human Characters", href: finderUrl({ kind: "human" }), icon: "person", column: 1 },
      { label: "Robot Characters", href: finderUrl({ q: "robot" }), icon: "robot", column: 1 },
      { label: "Monster Characters", href: finderUrl({ q: "monster" }), icon: "monster", column: 1 },
      { label: "Alien Characters", href: finderUrl({ q: "alien" }), icon: "alien", column: 1 },
      { label: "TV Cartoon Characters", href: "/categories/tv-cartoon-characters", icon: "tv", column: 1 },
      { label: "Animated Movie Characters", href: finderUrl({ medium: "feature-film" }), icon: "clapper", column: 1 },
      { label: "Cartoon Heroes", href: finderUrl({ role: "hero" }), icon: "shield", column: 2 },
      { label: "Cartoon Villains", href: "/categories/cartoon-villains", icon: "mask", column: 2 },
      { label: "Cartoon Sidekicks", href: "/categories/cartoon-sidekicks", icon: "people", column: 2 },
      { label: "Cartoon Princesses", href: finderUrl({ q: "princess" }), icon: "crown", column: 2 },
      { label: "Superhero Characters", href: finderUrl({ q: "superhero" }), icon: "bolt", column: 2 },
      { label: "Fantasy Characters", href: finderUrl({ kind: "other" }), icon: "wizard", column: 2 },
    ],
  },
  { label: "Design Guide", href: "/guides/how-to-create-a-cartoon-character" },
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/about" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

export const footerNav: NavItem[] = [
  { label: "About Us", href: "/about" },
  { label: "Contact Us", href: "/contact" },
  { label: "FAQ", href: "/faq" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms and Conditions", href: "/terms-and-conditions" },
  { label: "Cookie Policy", href: "/cookie-policy" },
  { label: "Disclaimer", href: "/disclaimer" },
];
