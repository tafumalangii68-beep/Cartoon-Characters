import Link from "next/link";
import { FINDER_PATH } from "@/lib/site-config";

/** Call-to-action box linking to the Character Finder. */
export default function FinderCta({ title, text, href = FINDER_PATH }: { title: string; text: string; href?: string }) {
  return (
    <aside className="flex flex-col items-start justify-between gap-4 rounded-[2rem] bg-mint/70 p-6 sm:flex-row sm:items-center sm:p-8">
      <div>
        <p className="font-display text-2xl font-semibold">{title}</p>
        <p className="mt-1 text-muted">{text}</p>
      </div>
      <Link href={href} className="btn btn-primary shrink-0">Open the Character Finder →</Link>
    </aside>
  );
}
