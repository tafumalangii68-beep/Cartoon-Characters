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
}

export const mainNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Characters", href: "/#finder" },
  { label: "Categories", href: "/categories" },
  { label: "About Us", href: "/about" },
  { label: "FAQs", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

export const footerNav: NavItem[] = [
  { label: "About Us", href: "/about" },
  { label: "Contact Us", href: "/contact" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms and Conditions", href: "/terms-and-conditions" },
  { label: "Cookie Policy", href: "/cookie-policy" },
  { label: "Disclaimer", href: "/disclaimer" },
];
