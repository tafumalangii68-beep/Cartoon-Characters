import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import CategoryCards, { CategoryIcon, categoryTone } from "@/components/CategoryCards";
import JsonLd from "@/components/JsonLd";
import { categoryOrder } from "@/lib/finder";
import { buildMetadata, webPageSchema } from "@/lib/seo";
import { FINDER_PATH } from "@/lib/site-config";

const title = "Cartoon Character Categories";
const description =
  "Browse cartoon characters by category: classic characters from before 1960, animal characters, villains, sidekicks, and characters who debuted on TV.";

export const metadata = buildMetadata({ title, description, path: "/categories" });

export default function CategoriesPage() {
  return (
    <>
      <JsonLd data={webPageSchema({ title, description, path: "/categories" })} />
      <section className="relative overflow-hidden border-b border-stone bg-sand">
        <div aria-hidden="true" className="absolute inset-0 tex-dots opacity-60" />
        <div className="container-page relative grid items-center gap-8 py-12 lg:grid-cols-[minmax(0,1fr)_auto]">
          <div>
            <Breadcrumbs crumbs={[{ name: "Categories", path: "/categories" }]} />
            <h1 className="mt-4 text-4xl sm:text-5xl">Cartoon Character Categories</h1>
            <p className="mt-4 max-w-2xl text-lg text-muted">
              Five ways to browse the directory. Each category uses a simple, published rule, and a character can appear
              in more than one.
            </p>
          </div>
          {/* Badge cluster */}
          <div aria-hidden="true" className="relative mx-auto h-48 w-72">
            {categoryOrder.map((slug, i) => {
              const pos = ["left-0 top-6 -rotate-6", "left-24 top-0 rotate-3", "left-48 top-8 rotate-6", "left-10 top-28 rotate-3", "left-36 top-28 -rotate-3"][i];
              return (
                <span key={slug} className={`absolute grid h-20 w-20 place-items-center rounded-3xl border-2 border-[#2a2622] text-accent shadow-[0_4px_0_0_#2a2622] ${categoryTone[slug]} ${pos}`}>
                  <CategoryIcon slug={slug} className="h-11 w-11" />
                </span>
              );
            })}
          </div>
        </div>
      </section>
      <div className="container-page py-12">
        <CategoryCards slugs={categoryOrder} headingLevel="h2" />
        <div className="mt-12 flex flex-col items-start justify-between gap-4 rounded-[2rem] bg-mint/70 p-6 sm:flex-row sm:items-center sm:p-8">
          <div>
            <p className="font-display text-2xl font-semibold">Prefer to search?</p>
            <p className="mt-1 text-muted">Use the Character Finder to search by name or combine several filters at once.</p>
          </div>
          <Link href={FINDER_PATH} className="btn btn-primary">Open the Character Finder →</Link>
        </div>
      </div>
    </>
  );
}
