import { AVATAR_TONES, avatarTone, initials } from "@/lib/showcase";
import type { Character } from "@/types";

/**
 * Text-and-icon badge standing in for character artwork, which we don't have the
 * rights to show. Color is stable per character; the corner glyph shows the type.
 */
export default function CharacterAvatar({ character, size = "md" }: { character: Character; size?: "sm" | "md" | "lg" }) {
  const dims = { sm: "h-12 w-12 text-lg rounded-xl", md: "aspect-square w-full text-4xl rounded-2xl", lg: "h-36 w-36 text-6xl rounded-3xl" }[size];
  return (
    <div aria-hidden="true" className={`relative grid shrink-0 place-items-center overflow-hidden font-display font-semibold ${dims} ${AVATAR_TONES[avatarTone(character.id)]}`}>
      <span className="pointer-events-none absolute inset-0 tex-dots opacity-60" />
      <span className="relative">{initials(character.name)}</span>
      {size !== "sm" && (
        <span className="absolute bottom-2 right-2 grid h-7 w-7 place-items-center rounded-full bg-paper/80 text-current">
          <KindGlyph kind={character.kind} />
        </span>
      )}
    </div>
  );
}

export function KindGlyph({ kind }: { kind: Character["kind"] }) {
  if (kind === "animal")
    return (
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
        <ellipse cx="6" cy="10" rx="2.2" ry="2.8" />
        <ellipse cx="10" cy="6" rx="2.2" ry="2.8" />
        <ellipse cx="14.5" cy="6" rx="2.2" ry="2.8" />
        <ellipse cx="18.5" cy="10" rx="2.2" ry="2.8" />
        <path d="M12 11c3 0 6 4.5 6 7 0 2-2 2.5-3.2 2-1-.4-1.8-.8-2.8-.8s-1.8.4-2.8.8C8 20.5 6 20 6 18c0-2.5 3-7 6-7z" />
      </svg>
    );
  if (kind === "human")
    return (
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
        <circle cx="12" cy="7.5" r="4" />
        <path d="M4 21c0-4.4 3.6-7.5 8-7.5s8 3.1 8 7.5z" />
      </svg>
    );
  return (
    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2l2.2 6.3L20.5 10l-6.3 2.2L12 18.5l-2.2-6.3L3.5 10l6.3-1.7z" />
      <path d="M19 15l.9 2.1 2.1.9-2.1.9L19 21l-.9-2.1-2.1-.9 2.1-.9z" />
    </svg>
  );
}
