import type { CategorySlug, ContentSection } from "../types/index.ts";

/**
 * Blog articles. Original editorial content; facts are consistent with the
 * character dataset (data/characters.ts). Add a post here and it appears on
 * /blog, gets its own page, and is added to the sitemap automatically.
 */
export interface Post {
  slug: string;
  title: string;
  /** SEO title (no brand suffix). Keep under ~60 characters. */
  seoTitle: string;
  description: string;
  /** YYYY-MM-DD */
  published: string;
  readMinutes: number;
  tag: string;
  /** Which illustration the cover uses (see components/BlogCover.tsx). */
  cover: "reel" | "camera" | "glove";
  intro: string;
  sections: ContentSection[];
  related: CategorySlug[];
}

export const posts: Post[] = [
  {
    slug: "how-cartoon-debut-dates-work",
    title: "How Cartoon Debut Dates Work, and Why They're Often Disputed",
    seoTitle: "How Cartoon Debut Dates Work (and Why They're Disputed)",
    description:
      "Why a cartoon character's first appearance is hard to pin down: release vs. production, prototypes, name changes, adaptations, and disputed credit.",
    published: "2026-12-30",
    readMinutes: 5,
    tag: "Animation history",
    cover: "reel",
    intro:
      "Ask when a famous cartoon character was born and you'll often get two or three different answers, all of them defensible. Here is why debut dates are tricky, and the rules this site uses to make them consistent.",
    sections: [
      {
        heading: "Released or produced?",
        paragraphs: [
          "The first source of confusion is the gap between making a cartoon and releasing it. Mickey Mouse is the classic example. Plane Crazy was produced first, but Steamboat Willie was the first Mickey cartoon released to the public, in 1928. Plane Crazy was released later, with sound added.",
          "We date every character by first public release or publication, because that is when audiences actually met them, and because release dates are usually better documented than production schedules. You can see every debut date in the [Character Finder](/character-finder).",
        ],
      },
      {
        heading: "Prototypes and early versions",
        paragraphs: [
          "Many characters evolved from earlier, similar designs. Bugs Bunny's official debut is generally given as A Wild Hare (1940), but rabbit characters with a similar attitude appeared in Warner Bros. cartoons from 1938. Elmer Fudd has a similar story: a character called Egghead, who looked and behaved a lot like him, appeared from 1937.",
          "Where does the prototype end and the character begin? There is no universal rule. We use the appearance most widely treated as the official debut, and the entry notes the earlier versions.",
        ],
      },
      {
        heading: "Name changes",
        paragraphs: ["Some characters debuted under a different name, which can make them hard to trace in old records:"],
        bullets: [
          "Goofy first appeared in Mickey's Revue (1932) as Dippy Dawg, as one of our [cartoon sidekicks](/categories/cartoon-sidekicks).",
          "Tom, of Tom and Jerry, was called Jasper in his first cartoon, Puss Gets the Boot (1940).",
          "Betty Boop's design changed too: she was first drawn with dog-like features before becoming fully human.",
        ],
      },
      {
        heading: "Adaptations: book first, cartoon later",
        paragraphs: [
          "Plenty of famous cartoon characters didn't start in cartoons at all. Winnie the Pooh first appeared in A. A. Milne's 1926 book, decades before Disney's 1966 featurette. Popeye began in the Thimble Theatre newspaper comic strip in 1929 and was first animated by Fleischer Studios in 1933. The Grinch was a 1957 Dr. Seuss book before the 1966 television special.",
          "For these characters we use the original publication date, so the directory reflects when the character was created, not when it was first animated. Many of them appear on our [classic cartoon characters](/categories/classic-cartoon-characters) page.",
        ],
      },
      {
        heading: "Disputed credit",
        paragraphs: [
          "Even when the date is clear, the creator may not be. Credit for Felix the Cat, who first appeared in Feline Follies (1919), has long been disputed between studio owner Pat Sullivan and animator Otto Messmer. Studio-era cartoons were team efforts, and official credits did not always reflect who did the creative work.",
          "Our rule: name creators where credit is clear, note disputes openly, and leave the field blank rather than guess when credit was shared across a studio. Read more about [how we compile the directory](/about).",
        ],
      },
      {
        heading: "The short version",
        paragraphs: ["When you see a debut date on this site, it means:"],
        bullets: [
          "the first time the character was released or published, not designed or produced;",
          "the original book or comic strip for adapted characters;",
          "the appearance generally treated as official, with prototypes noted;",
          "the name and look may have been different at the time.",
        ],
      },
    ],
    related: ["classic-cartoon-characters", "tv-cartoon-characters", "cartoon-sidekicks"],
  },
  {
    slug: "golden-age-of-american-animation",
    title: "The Golden Age of American Animation, Explained",
    seoTitle: "The Golden Age of American Animation, Explained",
    description:
      "A short guide to the golden age of American animation: theatrical shorts, the rise of sound, the big studios and their stars, and why the era faded.",
    published: "2026-12-30",
    readMinutes: 6,
    tag: "Animation history",
    cover: "camera",
    intro:
      "For about three decades, American cartoons were made for movie theaters. They played before feature films, starred characters who are still famous today, and were produced by a handful of competing studios. Here is how that era worked.",
    sections: [
      {
        heading: "Before sound: the first cartoon stars",
        paragraphs: [
          "Animated characters existed before the golden age, but few became stars. Felix the Cat, who debuted in 1919, was one of the first to become a major celebrity, with a recognizable design and personality that audiences followed from cartoon to cartoon.",
        ],
      },
      {
        heading: "1928: sound changes everything",
        paragraphs: [
          "Steamboat Willie (1928) was one of the earliest cartoons with synchronized sound, and it made Mickey Mouse a star. Sound let cartoons use music, sound effects, and eventually dialogue as part of the comedy, and studios raced to keep up.",
          "In the United States, that 1928 cartoon entered the public domain in January 2024. That covers only the specific early version of the characters in that film; later versions and trademarks are still protected.",
        ],
      },
      {
        heading: "The studios and their stars",
        paragraphs: [
          "Several studios competed for screen time, each with its own style and characters. You can browse them all on our [classic cartoon characters](/categories/classic-cartoon-characters) page:",
        ],
        bullets: [
          "Disney: Mickey and Minnie Mouse (1928), Pluto (1930), Goofy (1932), and Donald Duck (1934), plus feature films such as Pinocchio (1940).",
          "Fleischer Studios: Betty Boop (1930) and, from 1933, animated Popeye cartoons.",
          "Warner Bros.: Porky Pig (1935), Daffy Duck (1937), Bugs Bunny (1940), Tweety (1942), Sylvester (1945), and Wile E. Coyote and the Road Runner (1949).",
          "MGM: Tom and Jerry, created by William Hanna and Joseph Barbera, starting with Puss Gets the Boot (1940).",
          "Walter Lantz Productions: Woody Woodpecker (1940).",
        ],
      },
      {
        heading: "How theatrical shorts worked",
        paragraphs: [
          "A typical cartoon ran for several minutes and was shown in cinemas alongside newsreels and a feature film. Because they were made for general audiences, not just children, many golden-age cartoons were full of jokes aimed at adults.",
          "Studios released a steady stream of shorts with recurring stars, which is why so many characters from this era have dozens or hundreds of appearances. Chase cartoons also made stars of their [comic pursuers](/categories/cartoon-villains), such as Wile E. Coyote and Sylvester.",
        ],
      },
      {
        heading: "Why the era faded",
        paragraphs: [
          "By the late 1950s, television was changing the business. Theatrical shorts were expensive to make, and audiences increasingly watched entertainment at home. MGM closed its cartoon studio in 1957, and Hanna and Barbera went on to make cartoons for television, starting with characters such as Huckleberry Hound and Yogi Bear (1958) and later The Flintstones (1960). Their story continues on our [TV cartoon characters](/categories/tv-cartoon-characters) page.",
          "There is no official end date for the golden age. This site uses 1960 as the cutoff for classic characters, a simple, checkable rule explained on the [classic characters page](/categories/classic-cartoon-characters).",
        ],
      },
    ],
    related: ["classic-cartoon-characters", "cartoon-villains", "tv-cartoon-characters"],
  },
  {
    slug: "why-cartoon-characters-wear-gloves",
    title: "Why Do So Many Cartoon Characters Wear White Gloves?",
    seoTitle: "Why Do So Many Cartoon Characters Wear White Gloves?",
    description:
      "Why classic cartoon characters wear white gloves: readable hands, faster animation, humanlike animals, and the cultural history historians point to.",
    published: "2026-12-30",
    readMinutes: 4,
    tag: "Character design",
    cover: "glove",
    intro:
      "Mickey Mouse wears them. So does Bugs Bunny. White gloves are one of the most recognizable conventions of classic American animation. There isn't one single reason for them, but several explanations come up again and again.",
    sections: [
      {
        heading: "1. Hands you can actually see",
        paragraphs: [
          "Many [early cartoon characters](/categories/classic-cartoon-characters) had solid black bodies, a design that was quick to draw and read clearly on screen. The problem: black hands in front of a black body disappear. White gloves keep the hands visible, which matters because so much cartoon acting happens through gestures.",
          "This was especially important in black-and-white films, where contrast was the only way to separate shapes.",
        ],
      },
      {
        heading: "2. Fewer details to draw",
        paragraphs: [
          "Animation means drawing the same character thousands of times. A simple glove shape hides knuckles, fingernails, and skin details that would otherwise need to be drawn consistently in every frame.",
          "The same logic explains another familiar convention: many cartoon characters have three fingers and a thumb instead of four fingers. One fewer finger is a small saving per drawing that adds up across a whole film.",
        ],
      },
      {
        heading: "3. Making animals feel more human",
        paragraphs: [
          "Gloves also turn paws into hands. A mouse or rabbit wearing gloves reads as a character who walks, talks, and acts like a person, which supports the anthropomorphic style our [animal characters page](/categories/animal-cartoon-characters) describes.",
        ],
      },
      {
        heading: "4. A more uncomfortable history",
        paragraphs: [
          "Animation historians have also traced the look of early cartoon characters, including the white gloves, to blackface minstrel shows, a popular and racist form of American stage entertainment whose performers wore white gloves. Early animation borrowed heavily from vaudeville and minstrel performance.",
          "For a detailed academic treatment, see Nicholas Sammond's Birth of an Industry: Blackface Minstrelsy and the Rise of American Animation (Duke University Press, 2015).",
        ],
      },
      {
        heading: "What it means for your own designs",
        paragraphs: [
          "If you are designing a character, gloves are a tool, not a requirement. Ask what problem they solve: readability against the body, simpler drawings, or a more humanlike feel. Our [step-by-step character design guide](/guides/how-to-create-a-cartoon-character) covers how to make choices like this deliberately.",
        ],
      },
    ],
    related: ["classic-cartoon-characters", "animal-cartoon-characters"],
  },
];

export function getPost(slug: string): Post | undefined {
  return posts.find((p) => p.slug === slug);
}
