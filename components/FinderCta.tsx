import Link from "next/link";

/** Call-to-action box linking back to the Character Finder on the homepage. */
export default function FinderCta({ title, text }: { title: string; text: string }) {
  return (
    <aside className="rounded-[var(--radius-card)] border border-accent/30 bg-accent-soft p-6">
      <p className="text-lg font-bold">{title}</p>
      <p className="mt-1 text-muted">{text}</p>
      <Link href="/#finder" className="btn btn-primary mt-4">
        Open the Character Finder
      </Link>
    </aside>
  );
}
