/**
 * Shared types for the character dataset, categories, and content blocks.
 */

/** The narrative job a character does in the work where it first appeared. */
export type Role = "hero" | "sidekick" | "villain" | "ensemble";

/** Broad kind of character: a real-world animal, a human, or anything else (fairies, dragons, sea witches...). */
export type CharacterKind = "animal" | "human" | "other";

/** The medium of the character's first published or broadcast appearance. */
export type OriginMedium =
  | "theatrical-short"
  | "feature-film"
  | "tv-series"
  | "comic-strip"
  | "comic-book"
  | "book";

/** The general audience the debut work was made for. */
export type Audience = "family" | "teen-adult";

export type CategorySlug =
  | "classic-cartoon-characters"
  | "animal-cartoon-characters"
  | "cartoon-villains"
  | "cartoon-sidekicks"
  | "tv-cartoon-characters";

export interface Character {
  /** URL-safe unique id. */
  id: string;
  name: string;
  /** Year of the first released/published appearance. */
  year: number;
  /** Title of the first released/published appearance. */
  firstAppearance: string;
  medium: OriginMedium;
  /** Credited creators. Omitted when credit is shared across a studio or is too disputed to state simply. */
  creators?: string[];
  /** Studio, network, syndicate, or publisher most associated with the debut. */
  company: string;
  kind: CharacterKind;
  /** Depicted species for animal characters, or a short descriptor for "other". */
  species?: string;
  roles: Role[];
  audience: Audience;
  /** Short clarifying note, e.g. about prototypes or disputed credit. */
  note?: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface ContentSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface Category {
  slug: CategorySlug;
  /** Short name used in navigation and filters. */
  name: string;
  /** Page H1. */
  h1: string;
  /** SEO title (brand is appended automatically). */
  title: string;
  metaDescription: string;
  /** One-sentence summary used on cards. */
  summary: string;
  /** Concise definition shown at the top of the page. */
  definition: string;
  /** Plain-language description of the rule that puts a character in this category. */
  inclusionRule: string;
  sections: ContentSection[];
  misconceptions: { claim: string; reality: string }[];
  faqs: FaqItem[];
  related: CategorySlug[];
}
