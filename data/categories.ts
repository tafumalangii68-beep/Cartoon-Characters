import type { Category, CategorySlug } from "../types/index.ts";

/**
 * Editorial content for each category page. Membership itself is NOT stored here —
 * it is computed from the dataset by `categoryRules` in lib/finder.ts, so the
 * lists on each page always match the rule described in `inclusionRule`.
 */
export const categories: Record<CategorySlug, Category> = {
  "classic-cartoon-characters": {
    slug: "classic-cartoon-characters",
    name: "Classic",
    h1: "Classic Cartoon Characters",
    title: "Classic Cartoon Characters: Stars From Before 1960",
    metaDescription:
      "Explore classic cartoon characters who debuted before 1960, from Felix the Cat and Mickey Mouse to Bugs Bunny, with first appearances, studios, and creators.",
    summary: "Characters who first appeared before 1960, from silent-era shorts to the end of the theatrical cartoon era.",
    definition:
      "A classic cartoon character, as used on this site, is a character whose first released or published appearance came before 1960. Most of them were born in short cartoons shown in movie theaters before a feature film, or in newspaper comic strips and books that were later animated.",
    inclusionRule: "First released or published appearance before 1960.",
    sections: [
      {
        heading: "Why 1960 is the cutoff",
        paragraphs: [
          "There is no official end date for the \"classic\" era, so we use a simple, checkable rule. By the end of the 1950s, theatrical cartoon production was shrinking and television was becoming the main home for new animated characters. MGM closed its cartoon studio in 1957, and its directors William Hanna and Joseph Barbera went on to make cartoons for television.",
          "A fixed year keeps the list consistent. It also means a few characters who are clearly from the same tradition, such as Fred Flintstone (1960), fall just outside it. You will find them on the [TV cartoon characters](/categories/tv-cartoon-characters) page instead. For the wider story, read [The Golden Age of American Animation, Explained](/blog/golden-age-of-american-animation).",
        ],
      },
      {
        heading: "Where classic characters came from",
        paragraphs: [
          "Most classic characters debuted in one of three places, and the finder lets you filter by each of them.",
        ],
        bullets: [
          "Theatrical shorts: six- to ten-minute cartoons shown in cinemas, such as Disney's Mickey Mouse films and Warner Bros.' Looney Tunes and Merrie Melodies.",
          "Comic strips: newspaper characters like Popeye (Thimble Theatre, 1929) and Charlie Brown (Peanuts, 1950), many of whom were later animated.",
          "Books and feature films: characters such as Winnie the Pooh (1926) and Jiminy Cricket (Pinocchio, 1940).",
        ],
      },
      {
        heading: "How the era shaped character design",
        paragraphs: [
          "Early animated characters were often drawn with simple, rounded shapes, solid black bodies, and white faces. That style was practical: round forms were quicker to draw consistently across thousands of frames and read clearly on screen. Felix the Cat and the early Mickey Mouse both show it.",
          "Through the 1930s and 1940s, studios added color, more detailed backgrounds, and stronger personalities. Characters such as Bugs Bunny and Daffy Duck were defined as much by attitude and voice as by appearance. Many classic characters were also redesigned over time, so their first appearance can look quite different from the version people know today.",
        ],
      },
      {
        heading: "A note on copyright and the public domain",
        paragraphs: [
          "In the United States, the 1928 cartoon Steamboat Willie entered the public domain in January 2024. That applies only to that specific early version of Mickey and Minnie as they appear in that film. Later versions of the characters remain protected by copyright, and character names and likenesses can also be protected as trademarks. If you plan to use a classic character commercially, get legal advice first.",
        ],
      },
    ],
    misconceptions: [
      {
        claim: "Mickey Mouse was the first cartoon star.",
        reality:
          "Felix the Cat was already a popular animated star in the early 1920s, years before Mickey's 1928 debut.",
      },
      {
        claim: "A character's famous look is how they first appeared.",
        reality:
          "Many classic characters changed a lot. Goofy debuted as \"Dippy Dawg\", Betty Boop began with dog-like features, and Bugs Bunny was preceded by earlier rabbit prototypes.",
      },
      {
        claim: "\"Classic\" means \"best\".",
        reality: "Here it is only a date rule. It says nothing about quality or popularity.",
      },
    ],
    faqs: [
      {
        question: "Who is the oldest character in the directory?",
        answer:
          "Felix the Cat, whose first cartoon, Feline Follies, was released in 1919. Use the finder's \"Before 1930\" era filter to see every early character we list.",
      },
      {
        question: "Why is Winnie the Pooh listed as a 1926 character?",
        answer:
          "We date characters to their first publication, even if they were animated later. Pooh first appeared in A. A. Milne's 1926 book; Disney's animated version followed in 1966.",
      },
      {
        question: "Are all classic cartoon characters in the public domain?",
        answer:
          "No. Public domain status depends on the specific work and its publication date, and trademarks can protect names and designs separately. Check carefully or ask a lawyer before reusing any character.",
      },
    ],
    related: ["animal-cartoon-characters", "cartoon-villains", "tv-cartoon-characters"],
  },

  "animal-cartoon-characters": {
    slug: "animal-cartoon-characters",
    name: "Animal",
    h1: "Animal Cartoon Characters",
    title: "Animal Cartoon Characters: Mice, Rabbits, Dogs & More",
    metaDescription:
      "Browse famous animal cartoon characters by species, from mice and rabbits to sea sponges, and learn why animators so often turn animals into characters.",
    summary: "Characters depicted as real-world animals, from talking rabbits to a very cheerful sea sponge.",
    definition:
      "An animal cartoon character is a character depicted as a real-world species, whether it behaves like an animal, like a person, or somewhere in between. Animators call humanlike animals \"anthropomorphic\": they walk upright, talk, wear clothes, or have human jobs and feelings.",
    inclusionRule: "Depicted as a real-world animal species. Mythical creatures (dragons, fairies) are not included.",
    sections: [
      {
        heading: "Why so many cartoon characters are animals",
        paragraphs: [
          "Animal characters have a long history in storytelling, from Aesop's fables onward, and animation adopted them early. A few practical reasons are often given for their popularity:",
        ],
        bullets: [
          "Instant shorthand: a fox suggests cunning and a mouse suggests smallness before the character says a word.",
          "Broad appeal: an animal is not tied to a specific age, nationality, or background, so audiences everywhere can project onto it.",
          "Freedom to exaggerate: ears, tails, and snouts give designers extra shapes to animate and to use for expression.",
          "Distance for comedy: slapstick violence is easier to laugh at when the victim is a cartoon cat or coyote.",
        ],
      },
      {
        heading: "Degrees of anthropomorphism",
        paragraphs: [
          "Animal characters fall along a spectrum. It is useful when comparing characters, but it is our descriptive framework, not an industry standard.",
        ],
        bullets: [
          "Animal-like: behaves mostly like a real animal and usually does not talk. Pluto is the classic example.",
          "Partly human: walks upright and talks but keeps strong animal traits. Bugs Bunny and Tom are good examples.",
          "Fully humanlike: lives in a human-style world with families, jobs, and houses. Peppa Pig, Bluey, and Arthur Read work this way.",
        ],
      },
      {
        heading: "The Goofy and Pluto question",
        paragraphs: [
          "Goofy and Pluto are both dogs from the same studio, but Pluto is Mickey's pet while Goofy is Mickey's friend who talks and wears clothes. This is the clearest example of why we classify by depicted species rather than by behavior: both are listed as dogs, and the difference between them is a matter of anthropomorphism, not species. White gloves are one classic trick for making animals feel more human, as our article on [why cartoon characters wear white gloves](/blog/why-cartoon-characters-wear-gloves) explains.",
        ],
      },
      {
        heading: "Most common species in the directory",
        paragraphs: [
          "Dogs, cats, mice, and birds appear most often in our list, which reflects the chase-comedy tradition of cats versus mice and cats versus birds in theatrical shorts. Use the [Character Finder](/character-finder) to look up any species by name, for example \"cat\", \"bear\", or \"duck\".",
        ],
      },
    ],
    misconceptions: [
      {
        claim: "Animal cartoons are only for young children.",
        reality:
          "Many were made for general cinema audiences, including adults. Theatrical shorts played before feature films for everyone in the theater.",
      },
      {
        claim: "Characters always match their real species' behavior.",
        reality:
          "Species is often a starting point, then deliberately subverted: a timid lion, a fearless mouse, or a grumpy octopus who plays the clarinet.",
      },
    ],
    faqs: [
      {
        question: "Is Mushu counted as an animal character?",
        answer:
          "No. Dragons are mythical, so Mushu is listed under \"Other\". The same applies to Maleficent (a fairy) and Ursula (a sea witch).",
      },
      {
        question: "What species is Squidward?",
        answer:
          "Despite the name, Squidward Tentacles is an octopus. We list the depicted species, not what the name suggests.",
      },
      {
        question: "Can I search for a specific animal?",
        answer:
          "Yes. Type the species, such as \"rabbit\" or \"dog\", into the finder's search box. It matches names, species, studios, creators, and first-appearance titles.",
      },
    ],
    related: ["classic-cartoon-characters", "cartoon-sidekicks", "tv-cartoon-characters"],
  },

  "cartoon-villains": {
    slug: "cartoon-villains",
    name: "Villains",
    h1: "Cartoon Villains",
    title: "Cartoon Villains: Famous Antagonists & How They Work",
    metaDescription:
      "Meet famous cartoon villains, from Wile E. Coyote to Maleficent and Plankton, and learn the main villain types: comic pursuers, schemers, and dramatic villains.",
    summary: "Antagonists whose main job in their debut story is to oppose the hero.",
    definition:
      "A cartoon villain is a character whose main narrative job is to oppose the protagonist. In storytelling terms that makes them an antagonist. Not every antagonist is evil: many cartoon \"villains\" are sympathetic characters who simply want something the hero stands in the way of.",
    inclusionRule: "Main role in the debut work is opposing the protagonist (villain or antagonist).",
    sections: [
      {
        heading: "Three common types of cartoon villain",
        paragraphs: [
          "Looking across the characters in our list, most cartoon antagonists fit one of three broad types. These are descriptive groupings to help you compare characters, not formal categories.",
        ],
        bullets: [
          "The comic pursuer: chases the hero and always fails, often becoming the character the audience sympathizes with. Wile E. Coyote, Sylvester, and Elmer Fudd fit here.",
          "The schemer: hatches plans that collapse through incompetence or bad luck. Boris Badenov and Natasha Fatale, Dick Dastardly, and Plankton are schemers.",
          "The dramatic villain: a genuine threat whose defeat carries real stakes. Feature-film villains such as Maleficent, Scar, Jafar, and Ursula belong here.",
        ],
      },
      {
        heading: "Why comic villains rarely win",
        paragraphs: [
          "In short-form comedy, the antagonist's repeated failure is the joke. The audience knows Wile E. Coyote will never catch the Road Runner; the entertainment is in watching how the plan goes wrong. That is why these characters can return episode after episode without the story changing.",
          "Feature-film villains work differently. A film needs one story with rising tension and a resolution, so its villain must seem capable of winning until near the end.",
        ],
      },
      {
        heading: "Visual conventions",
        paragraphs: [
          "Designers often give villains sharper, more angular shapes, darker or more limited color palettes, and distinctive silhouettes, while heroes tend toward rounder forms. This is a widely used convention in character design rather than a rule, and many memorable villains break it. Our [guide to creating a cartoon character](/guides/how-to-create-a-cartoon-character#shapes) explains shape language in more detail.",
        ],
      },
      {
        heading: "Villain or antihero?",
        paragraphs: [
          "Some characters change roles. The Grinch is the antagonist of his story until he has a change of heart at the end. Sylvester is the pursuer in Tweety cartoons but the star of some of his own. We classify by the role in the debut work and note where the picture is more complicated.",
        ],
      },
    ],
    misconceptions: [
      {
        claim: "Every cartoon villain is evil.",
        reality:
          "Many are simply hungry, jealous, or competitive. Wile E. Coyote just wants lunch; he is an antagonist, not a monster.",
      },
      {
        claim: "Villains are always the less popular characters.",
        reality:
          "Antagonists are often among a franchise's best-known characters, and several have gone on to lead their own stories.",
      },
    ],
    faqs: [
      {
        question: "Why is Sylvester listed as a villain?",
        answer:
          "In his best-known cartoons he is the cat trying to catch Tweety, which makes him the antagonist. He also starred in his own shorts, which we mention in his entry.",
      },
      {
        question: "Are sidekicks of villains listed here?",
        answer:
          "No. Characters such as Iago and Muttley assist villains, so they are listed on the [cartoon sidekicks](/categories/cartoon-sidekicks) page instead.",
      },
      {
        question: "How do I see only villains from films?",
        answer:
          "In the finder, set Role to \"Villain / antagonist\" and First appeared in to \"Animated feature film\".",
      },
    ],
    related: ["cartoon-sidekicks", "classic-cartoon-characters", "animal-cartoon-characters"],
  },

  "cartoon-sidekicks": {
    slug: "cartoon-sidekicks",
    name: "Sidekicks",
    h1: "Cartoon Sidekicks",
    title: "Cartoon Sidekicks: Famous Companions & What They Do",
    metaDescription:
      "Discover famous cartoon sidekicks, from Goofy and Barney Rubble to Patrick Star and Timon and Pumbaa, and the storytelling jobs sidekicks perform.",
    summary: "Companions who support a lead character — the hero's or the villain's.",
    definition:
      "A cartoon sidekick is a companion character who accompanies and supports a lead character. Sidekicks can belong to heroes or to villains, and they usually have a clear storytelling purpose: to make the audience laugh, to give the lead someone to talk to, or to act as a contrast.",
    inclusionRule: "Main role in the debut work is supporting a lead character, whether hero or villain.",
    sections: [
      {
        heading: "What sidekicks do in a story",
        paragraphs: [
          "Sidekicks are rarely there just to fill space. Writers use them for specific jobs, and a single sidekick often does several:",
        ],
        bullets: [
          "Comic relief: lightening tense moments, as Timon and Pumbaa do in The Lion King.",
          "A sounding board: a lead who talks to a companion can explain plans and feelings without narration. Boo-Boo's worried warnings to Yogi work this way.",
          "Contrast: a sidekick's personality highlights the lead's. Patrick's simple cheerfulness makes SpongeBob's enthusiasm look almost organized.",
          "A conscience: Jiminy Cricket is literally appointed as Pinocchio's conscience.",
        ],
      },
      {
        heading: "Hero sidekicks and villain sidekicks",
        paragraphs: [
          "[Villains](/categories/cartoon-villains) need sidekicks too. Iago gives Jafar someone to scheme with, and Muttley's snickering undercuts Dick Dastardly's plans. Villain sidekicks often get some of the biggest laughs because they can react to the villain's failures in ways the audience wants to.",
        ],
      },
      {
        heading: "When the sidekick becomes the star",
        paragraphs: [
          "Popular sidekicks sometimes outgrow their role. Goofy started as a supporting character in Mickey Mouse cartoons and later starred in his own. Timon and Pumbaa went on to lead their own television series. Some leads, such as Morty in Rick and Morty, share title billing while still functioning as the other lead's companion, which is why we note borderline cases in individual entries. Our article on [how cartoon debut dates work](/blog/how-cartoon-debut-dates-work) covers how characters like Goofy changed over time.",
        ],
      },
      {
        heading: "Classic sidekick pairings",
        paragraphs: [
          "Many of the best-known pairings in our list share a pattern: a big, confident lead and a smaller or more cautious companion. Fred and Barney, Yogi and Boo-Boo, and SpongeBob and Patrick all show variations on this dynamic. [Browse every sidekick in the Character Finder](/character-finder?role=sidekick).",
        ],
      },
    ],
    misconceptions: [
      {
        claim: "Sidekicks are less important characters.",
        reality:
          "A good sidekick often makes the lead work. Removing one can leave the lead with no one to react to.",
      },
      {
        claim: "Sidekicks are always funny.",
        reality:
          "Comic relief is common but not required. Some sidekicks serve mainly as the voice of reason or emotional support.",
      },
    ],
    faqs: [
      {
        question: "Is Goofy a sidekick?",
        answer:
          "In his debut and in many early Mickey Mouse cartoons, yes. He later starred in his own cartoons, but we classify characters by their role in their first appearance.",
      },
      {
        question: "Why are Iago and Muttley here instead of on the villains page?",
        answer:
          "Because their role is to assist a villain rather than to be the main antagonist. Their entries note whose side they are on.",
      },
      {
        question: "Can a character be both a lead and a sidekick?",
        answer:
          "Yes. Characters can have more than one role in our data, and some shift over time. Morty Smith is a title co-lead who often works as Rick's sidekick.",
      },
    ],
    related: ["cartoon-villains", "animal-cartoon-characters", "tv-cartoon-characters"],
  },

  "tv-cartoon-characters": {
    slug: "tv-cartoon-characters",
    name: "TV",
    h1: "TV Cartoon Characters",
    title: "TV Cartoon Characters: From The Flintstones to Bluey",
    metaDescription:
      "Explore TV cartoon characters who debuted on television, from Hanna-Barbera classics to The Simpsons, SpongeBob, and Bluey, with years, networks, and creators.",
    summary: "Characters who debuted in a television series, from 1950s syndication to today's streaming-era hits.",
    definition:
      "A TV cartoon character, as used here, is a character whose first appearance was in a television series rather than in a theatrical cartoon, film, comic strip, or book. That includes everything from late-1950s syndicated shows to prime-time sitcoms and preschool series.",
    inclusionRule: "First appearance was in a television series.",
    sections: [
      {
        heading: "Made for television",
        paragraphs: [
          "Television needed far more animation than cinemas did, on much smaller budgets. Studios such as Hanna-Barbera relied on limited animation: fewer drawings per second, reused cycles of movement, and characters whose bodies stayed still while their mouths moved. That approach shaped how TV characters were designed, with strong outlines, distinctive collars or ties that separated the head from the body, and personalities carried by voice and dialogue.",
        ],
      },
      {
        heading: "Four eras of TV cartoon characters",
        paragraphs: ["The characters in our list cluster into a few broad periods:"],
        bullets: [
          "Early TV (late 1950s–1960s): Huckleberry Hound, Yogi Bear, Rocky and Bullwinkle, The Flintstones, and The Jetsons. The Flintstones is often cited as the first animated series to air in prime time.",
          "Saturday mornings (late 1960s onward): shows such as Wacky Races and Scooby-Doo, Where Are You! aimed at children on weekend mornings.",
          "The prime-time and cable revival (late 1980s–1990s): The Simpsons, Rugrats, King of the Hill, SpongeBob SquarePants, and Family Guy.",
          "Recent decades: preschool favorites such as Dora the Explorer, Peppa Pig, and Bluey, alongside adult series such as Bob's Burgers and Rick and Morty.",
        ],
      },
      {
        heading: "Family shows and shows for older audiences",
        paragraphs: [
          "Not every TV cartoon is for children. Our directory labels each character's debut work as aimed at families or at teens and adults. That label is a general guide to who the show was made for, not an official content rating. Check the actual TV rating before choosing a show for a child.",
        ],
      },
      {
        heading: "Where characters debuted vs. where they are famous",
        paragraphs: [
          "Some characters known from television did not start there. The Grinch and Arthur Read first appeared in books, and Charlie Brown in a comic strip, so they are not on this page even though many people know them from TV. The Simpsons characters are included because they began as shorts on The Tracey Ullman Show in 1987, a television program, before their own series launched in 1989. Our article on [how cartoon debut dates work](/blog/how-cartoon-debut-dates-work) explains these rules in more detail.",
        ],
      },
    ],
    misconceptions: [
      {
        claim: "TV animation is just cheaper film animation.",
        reality:
          "It developed its own design language around limited animation, and many of its techniques were deliberate creative choices, not only cost-cutting.",
      },
      {
        claim: "Any cartoon on TV is suitable for kids.",
        reality:
          "Several of the longest-running animated series were made for teen and adult audiences. Check the rating.",
      },
    ],
    faqs: [
      {
        question: "Why aren't Bugs Bunny or Mickey Mouse on this page?",
        answer:
          "They are famous on television, but they debuted in theatrical cartoons shown in cinemas. You will find them on the [classic cartoon characters](/categories/classic-cartoon-characters) page.",
      },
      {
        question: "Does \"teen and adult\" mean the show is explicit?",
        answer:
          "No. It means the show was primarily made for an older audience. It is not a content rating, so check the official TV rating for specifics.",
      },
      {
        question: "Which TV character in the directory debuted most recently?",
        answer:
          "Bluey, whose series premiered in 2018. Sort the finder by \"Newest first\" to see the most recent debuts.",
      },
    ],
    related: ["classic-cartoon-characters", "cartoon-sidekicks", "animal-cartoon-characters"],
  },
};

export const categoryList = Object.values(categories);
