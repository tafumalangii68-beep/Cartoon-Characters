# Cartoon Characters

A static, SEO-focused Next.js website for **https://cartooncharactershub.com** (no www): a client-side Character Finder (search and filter a curated directory of famous cartoon characters), five category pages, a character design guide, an FAQ page, and the trust and legal pages.

- No `.env` files, environment variables, API keys, database, accounts, or custom backend.
- Every page is prerendered at build time. The only client-side JavaScript is the finder, the mobile menu, the cookie banner and settings, and the contact form helper.
- No analytics, ads, third-party scripts, or web fonts are loaded.

## Requirements

- Node.js 20.9 or newer (tested with Node 26)
- npm

## Commands

```bash
npm install          # install dependencies
npm run dev          # development server at http://localhost:3000
npm run build        # production build (static prerender)
npm start            # serve the production build
npm run lint         # ESLint
npm run typecheck    # generate Next route types, then run tsc
npm test             # unit tests for finder logic, content, and consent (node:test)
```

## Before launch (owner checklist)

1. **Contact email**: set `contactEmail` in `lib/site-config.ts`. Until then, the contact page says no email has been published yet, and the mailto form stays hidden.
2. **Domain**: confirm `url` in `lib/site-config.ts`. Canonicals, the sitemap, robots.txt, and Open Graph URLs are all generated from it.
3. **Fact check**: spot-check entries in `data/characters.ts`. They were compiled from widely published information and have not been checked against primary sources.
4. **Legal review**: have the Privacy Policy, Terms, Cookie Policy, and Disclaimer reviewed for your jurisdiction. The governing-law clause in the Terms is generic on purpose, and the server-log section of the Privacy Policy should match what your host actually logs.
5. **Search Console**: after deploying, submit `https://<domain>/sitemap.xml`.

## Project structure

```
app/                 Routes, layout, sitemap.ts, robots.ts, opengraph-image.tsx, icon.svg
  categories/[slug]/ Five statically generated category pages (unknown slugs return 404)
  guides/...         Character design guide
components/          Header, MobileNav, Footer, CharacterFinder, CookieConsent, Breadcrumbs, RichText, ...
data/                characters.ts (dataset), categories.ts (page content), faqs.ts
lib/                 finder.ts (filter + category rules), seo.ts (metadata + JSON-LD), consent.ts, site-config.ts
types/               Shared TypeScript types
tests/               node:test unit tests
```

## Common tasks

**Add a character**: add an entry to `data/characters.ts`. The `year` field is the year of first public release or publication. Category membership is computed automatically by `categoryRules` in `lib/finder.ts`, so you never edit category lists by hand. Run `npm test` afterwards.

**Add a category**: add a slug to `CategorySlug` in `types/index.ts`, a rule to `categoryRules` and `categoryOrder` in `lib/finder.ts`, and content to `data/categories.ts`. The page, sitemap entry, footer link, and finder filter are generated from these.

**Add analytics later**: add the service name to `optionalServices` in `lib/site-config.ts`, load its script only when the visitor has accepted that category (read the saved choice with `parseConsent(getConsentSnapshot())` from `lib/consent.ts`), bump `CONSENT_VERSION` so visitors are asked again, and update the Privacy and Cookie policies.

## Pages and design system

- **Palette** (`app/globals.css`): dark teal `#17685D`, mint `#DDEDE0`, cream `#FBF8ED`, sage `#9ABBA6`, charcoal `#202522`, plus dark-mode values. Headings use Fredoka (via `next/font`).
- **Character Finder** (`/character-finder`, `components/CharacterFinder.tsx`): search, seven filters, A–Z browsing, pagination, a detail panel, Surprise me, and copyable links. It reads `?q=` (search), `?category=` (filter) and `?c=` (open a character) from the URL.
- **Category pages** (`app/categories/[slug]/page.tsx`): each category has its own themed hero and signature section in `components/CategoryThemes.tsx`, plus a filterable collection (`components/CharacterCollection.tsx`). The editorial groupings (villain types, sidekick partners, species families, featured characters) are in `lib/showcase.ts`, and unit tests check them against the dataset.
- **Illustrations:** original SVG artwork is in `components/Art.tsx` (vintage camera, retro TV, starburst, film reel, legal icons) and `components/FooterArt.tsx`. Raster illustrations are in `public/images/`.
- **Character badges** (`components/CharacterAvatar.tsx`) show initials and a type icon instead of official artwork, which we don't have the rights to use.
- **Not included yet:** a newsletter (needs an email service and a privacy update) and a blog (needs real posts). Add either one only when it can actually work.

## Header, search, and theme

- **Header** (`components/Header.tsx`): sticky. On 1024px and wider it shows the logo, nav, search and theme toggle. Between 768 and 1023px, the nav moves into the menu. Below 768px, the nav, search and toggle are all in the menu (`components/MobileNav.tsx`). Navigation items are set in `mainNav` in `lib/site-config.ts`, and the active page gets a teal pill (`components/NavLinks.tsx`).
- **Header search** (`components/HeaderSearch.tsx`) does no searching itself. It sends the query to the Character Finder (`/character-finder?q=...`), which reads it via `components/FinderFromUrl.tsx`. The finder also accepts `category`, `role`, `kind`, `medium`, `audience`, `sort` and `c` (open a character).
- **Theme**: colors are CSS variables in `app/globals.css` (`:root` for light, `[data-theme="dark"]` for dark). A tiny inline script in `app/layout.tsx` applies the saved or system theme before first paint, so the page never flashes the wrong theme. The choice is stored in `localStorage` under `cc-theme` (documented in the Privacy and Cookie policies). Use `dark:` utilities for one-off dark-mode tweaks.
- **Heading font**: Fredoka, via `next/font`. It is downloaded at build time and served from this site, so the build needs internet access the first time.

## Internal links in content

Article, category and FAQ text in `data/` can contain internal links written as `[anchor text](/path)`. `components/RichText.tsx` renders them as links, and `plainText()` in `lib/links.ts` strips them for structured data. A unit test checks that every such link points to a real page.

## Images

Original illustrations live in `public/images/` (WebP, 13–87 KB each). The social image is `og-cover.jpg`, and the app icons are `app/icon.png` and `app/apple-icon.png`. Pages import images statically through `next/image`, so their sizes are known ahead of time (no layout shift) and they are lazy-loaded below the fold.

- **Never add official character artwork**, or illustrations that closely resemble real trademarked characters.
- The classic and TV category pages have no banner yet. The drafts supplied for them resembled Mickey Mouse and Oswald the Lucky Rabbit too closely to publish. To add one, generate a clearly original design, put the file in `public/images/`, and add an entry to the `banners` map in `app/categories/[slug]/page.tsx`.

## Deployment

The output works on any Node host or on Vercel with no configuration (`npm run build`, then `npm start`). No environment variables need to be set.

## SEO notes

- Keyword map: `/` → "cartoon characters"; `/categories/classic-cartoon-characters` → "classic cartoon characters"; `/categories/animal-cartoon-characters` → "animal cartoon characters"; `/categories/cartoon-villains` → "cartoon villains"; `/categories/cartoon-sidekicks` → "cartoon sidekicks"; `/categories/tv-cartoon-characters` → "TV cartoon characters"; `/guides/how-to-create-a-cartoon-character` → "how to create a cartoon character"; `/faq` → general questions about cartoon characters. Homepage FAQs cover using the finder, and `/faq` covers general questions, so the two pages don't compete for the same queries.
- Structured data: WebSite, WebPage, BreadcrumbList, ItemList (category lists), FAQPage (category and FAQ pages), and Article (guide). There are no ratings, reviews, or Organization/Person markup, because no such verified information exists.
- No search volumes were used or invented. Validate keyword choices with a real keyword tool before investing in more content.
