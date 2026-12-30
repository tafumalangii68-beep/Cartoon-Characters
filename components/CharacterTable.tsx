import { kindLabels, mediumLabels, roleLabels } from "@/lib/finder";
import type { Character } from "@/types";

/** Server-rendered, crawlable table of characters. Scrolls horizontally inside its own box on small screens. */
export default function CharacterTable({ list, caption }: { list: Character[]; caption: string }) {
  return (
    <div className="overflow-x-auto rounded-[var(--radius-card)] border border-stone">
      <table className="w-full min-w-[40rem] border-collapse text-left text-sm">
        <caption className="sr-only">{caption}</caption>
        <thead className="bg-sand">
          <tr>
            <th scope="col" className="px-4 py-3 font-semibold">Character</th>
            <th scope="col" className="px-4 py-3 font-semibold">Debut</th>
            <th scope="col" className="px-4 py-3 font-semibold">First appearance</th>
            <th scope="col" className="px-4 py-3 font-semibold">Studio / company</th>
            <th scope="col" className="px-4 py-3 font-semibold">Type and role</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-stone">
          {list.map((c) => (
            <tr key={c.id} className="align-top">
              <th scope="row" className="px-4 py-3 font-semibold">
                {c.name}
                {c.creators && <span className="mt-0.5 block text-xs font-normal text-muted">by {c.creators.join(", ")}</span>}
              </th>
              <td className="px-4 py-3 tabular-nums">{c.year}</td>
              <td className="px-4 py-3">
                <span className="italic">{c.firstAppearance}</span>
                <span className="block text-xs text-muted">{mediumLabels[c.medium]}</span>
              </td>
              <td className="px-4 py-3">{c.company}</td>
              <td className="px-4 py-3">
                {c.species ?? kindLabels[c.kind]}
                <span className="block text-xs text-muted">{c.roles.map((r) => roleLabels[r]).join(", ")}</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
