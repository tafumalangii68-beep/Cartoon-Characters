/**
 * Public site configuration. This is a plain TypeScript file on purpose:
 * the project uses no environment variables, API keys, or .env files.
 * Edit the values here and rebuild.
 */
export const siteConfig = {
  name: "Cartoon Characters",
  /** Canonical origin. No trailing slash. Hostnames are case-insensitive, so it is stored in lowercase. */
  url: "https://cartooncharacters.com",
  locale: "en_US",
  language: "en",
  tagline: "Search and explore famous cartoon characters",
  description:
    "Search a curated directory of famous cartoon characters by era, role, species, and where they first appeared, with guides to classic characters, villains, sidekicks, and more.",
  /**
   * LAUNCH REQUIREMENT: set the owner's real contact email before publishing.
   * While this is empty, the contact page explains that no email has been published yet.
   */
  contactEmail: "" as string,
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

export interface NavItem {
  label: string;
  href: string;
  /** Optional dropdown items (desktop) / nested list (mobile). */
  children?: NavItem[];
}

/** URL of the Character Finder. Use `finderUrl()` to build links with a query. */
export const FINDER_PATH = "/character-finder";

export function finderUrl(params: { q?: string; c?: string; category?: string } = {}): string {
  const search = new URLSearchParams();
  for (const [k, v] of Object.entries(params)) if (v) search.set(k, v);
  const qs = search.toString();
  return qs ? `${FINDER_PATH}?${qs}` : FINDER_PATH;
}

export const mainNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Character Finder", href: FINDER_PATH },
  {
    label: "Categories",
    href: "/categories",
    children: [
      { label: "All categories", href: "/categories" },
      { label: "Classic Cartoon Characters", href: "/categories/classic-cartoon-characters" },
      { label: "Animal Cartoon Characters", href: "/categories/animal-cartoon-characters" },
      { label: "Cartoon Villains", href: "/categories/cartoon-villains" },
      { label: "Cartoon Sidekicks", href: "/categories/cartoon-sidekicks" },
      { label: "TV Cartoon Characters", href: "/categories/tv-cartoon-characters" },
    ],
  },
  { label: "Design Guide", href: "/guides/how-to-create-a-cartoon-character" },
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/about" },
  { label: "FAQ", href: "/faq" },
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
