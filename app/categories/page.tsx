import CategoryCards from "@/components/CategoryCards";
import FinderCta from "@/components/FinderCta";
import JsonLd from "@/components/JsonLd";
import PageHeader from "@/components/PageHeader";
import { categoryOrder } from "@/lib/finder";
import { buildMetadata, webPageSchema } from "@/lib/seo";

const title = "Cartoon Character Categories";
const description =
  "Browse cartoon characters by category: classic characters from before 1960, animal characters, villains, sidekicks, and characters who debuted on TV.";

export const metadata = buildMetadata({ title, description, path: "/categories" });

export default function CategoriesPage() {
  return (
    <>
      <JsonLd data={webPageSchema({ title, description, path: "/categories" })} />
      <PageHeader
        crumbs={[{ name: "Categories", path: "/categories" }]}
        title="Cartoon Character Categories"
        intro="Five ways to browse the directory. Each category uses a simple rule, and a character can appear in more than one."
      />
      <div className="container-page py-12">
        <CategoryCards slugs={categoryOrder} headingLevel="h2" />
        <div className="mt-12">
          <FinderCta title="Prefer to search?" text="Use the Character Finder to search by name or combine several filters at once." />
        </div>
      </div>
    </>
  );
}
