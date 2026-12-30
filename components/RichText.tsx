import Link from "next/link";
import { LINK_RE } from "@/lib/links";

/**
 * Renders content text with internal links written as [anchor text](/path),
 * so articles, category write-ups and FAQ answers can link to other pages in context.
 */
export default function RichText({ text }: { text: string }) {
  const parts: React.ReactNode[] = [];
  let last = 0;
  for (const m of text.matchAll(LINK_RE)) {
    const i = m.index ?? 0;
    if (i > last) parts.push(text.slice(last, i));
    parts.push(
      <Link key={i} href={m[2]} className="text-link">
        {m[1]}
      </Link>,
    );
    last = i + m[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return <>{parts}</>;
}
