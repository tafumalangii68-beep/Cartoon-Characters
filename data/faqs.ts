import type { FaqItem } from "../types/index.ts";

/** FAQs about using the Character Finder (shown on the homepage). */
export const finderFaqs: FaqItem[] = [
  {
    question: "Do I need an account to use the Character Finder?",
    answer:
      "No. The finder works straight away in your browser with no sign-up, and your searches are not sent to us or saved.",
  },
  {
    question: "Why can't I find a particular character?",
    answer:
      "The directory is a curated selection, not a complete database of every cartoon ever made. If a search returns nothing, try fewer words or clear the filters. You are also welcome to suggest an addition through the [contact page](/contact).",
  },
  {
    question: "What does \"first appearance\" mean?",
    answer:
      "The first time the character was released to the public: in a cinema, on television, in a newspaper, or in a published book. It is not the date the character was designed or first produced.",
  },
  {
    question: "Why does a character appear in more than one category?",
    answer:
      "Categories are not exclusive. Scar, for example, is both an animal character and a villain, so he appears on both pages.",
  },
  {
    question: "Can I use these characters in my own project?",
    answer:
      "Character names and designs are usually protected by copyright and trademark. This site provides factual information only. If you want to use a character commercially, get permission from the rights holder or legal advice.",
  },
];

/** General FAQs for the /faq page. Kept distinct from the homepage FAQs to avoid duplication. */
export const generalFaqs: FaqItem[] = [
  {
    question: "What is a cartoon character?",
    answer:
      "A cartoon character is a fictional character created for animation, comic strips, or illustrated books, usually drawn in a simplified and exaggerated style. On this site, the term covers characters from animated shorts, feature films, TV series, comic strips, and picture books.",
  },
  {
    question: "Who was the first cartoon character?",
    answer:
      "There is no single agreed answer because it depends on how you define \"character\" and \"cartoon\". Winsor McCay's Gertie the Dinosaur (1914) is often cited as an early example of an animated character with a personality, and Felix the Cat (1919) is widely described as the first animated character to become a major star. See more early stars on our [classic cartoon characters](/categories/classic-cartoon-characters) page.",
  },
  {
    question: "What is the difference between a cartoon and anime?",
    answer:
      "\"Anime\" usually refers to animation produced in Japan, which has its own conventions in art style, storytelling, and production. \"Cartoon\" is a broader, informal English word for animation, especially comedic or Western animation. The boundary is cultural rather than technical, and people use the words differently.",
  },
  {
    question: "Are cartoons only for children?",
    answer:
      "No. Theatrical cartoons of the 1930s–1950s played for general cinema audiences, and many current animated series are made for teens and adults. Our [Character Finder](/character-finder) lets you filter by the audience each character's debut work was made for.",
  },
  {
    question: "What makes a cartoon character memorable?",
    answer:
      "Designers commonly point to a clear, recognizable silhouette, a simple and limited color palette, exaggerated features, and a personality that comes through in how the character moves and reacts. Our [guide to creating a cartoon character](/guides/how-to-create-a-cartoon-character) covers each of these in detail.",
  },
  {
    question: "Why don't you show pictures of the characters?",
    answer:
      "Character artwork is owned by the studios and rights holders. We do not have permission to reproduce it, so the directory provides factual information only. The illustrations you see on the site show original characters made for this website. Official images are available from each rights holder's own websites.",
  },
  {
    question: "Is this site affiliated with any studio?",
    answer:
      "No. Cartoon Characters is an independent informational website. It is not affiliated with, sponsored by, or endorsed by any studio, network, or rights holder mentioned on the site. Read more [about us](/about).",
  },
  {
    question: "How are the facts in the directory checked?",
    answer:
      "Entries are compiled from widely published information about each character's first release, creators, and studio. Where credit or dates are disputed, the entry says so. Mistakes are possible, so please report any you find through the [contact page](/contact). Our [About page](/about) explains our editorial standards.",
  },
  {
    question: "Does this website use cookies?",
    answer:
      "The site stores small items in your browser only to remember your cookie choice and, if you use the theme toggle, your light or dark theme. It does not currently use analytics or advertising cookies. See the [cookie policy](/cookie-policy) for details, and use the Cookie Settings link in the footer to change your choice at any time.",
  },
];
