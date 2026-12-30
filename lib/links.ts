/**
 * Content strings can contain internal links written as [anchor text](/path).
 * components/RichText.tsx renders them as links; plainText() strips them for
 * structured data and meta tags.
 */
export const LINK_RE = /\[([^\]]+)\]\((\/[^)\s]*)\)/g;

export function plainText(text: string): string {
  return text.replace(LINK_RE, "$1");
}

/** All internal link targets used inside a piece of content (for tests). */
export function linkTargets(text: string): string[] {
  return [...text.matchAll(LINK_RE)].map((m) => m[2]);
}
