import Image, { type StaticImageData } from "next/image";
import { AVATAR_TONES, avatarTone, initials } from "@/lib/showcase";
import type { Character } from "@/types";
import SpeciesArt, { artKind, type ArtKind } from "./SpeciesArt";
import alien from "@/public/images/cards/alien.webp";
import monster from "@/public/images/cards/monster.webp";
import ghost from "@/public/images/cards/ghost.webp";
import princess from "@/public/images/cards/princess.webp";
import superhero from "@/public/images/cards/superhero.webp";
import fairy from "@/public/images/cards/fairy.webp";
import mermaid from "@/public/images/cards/mermaid.webp";

/** Painted card icons (public/images/cards). Types without one use the drawn SVG icon. */
const PAINTED: Partial<Record<ArtKind, StaticImageData>> = { alien, monster, ghost, princess, superhero, fairy, mermaid };

/**
 * Card picture for a character. We don't have the rights to show official artwork,
 * so it shows an original, generic illustration of the character's TYPE (a cat, an
 * alien, a princess...) on a color that's stable per character, plus the initials.
 */
export default function CharacterAvatar({ character, size = "md" }: { character: Character; size?: "sm" | "md" | "lg" }) {
  const dims = { sm: "h-12 w-12 rounded-xl", md: "aspect-square w-full rounded-2xl", lg: "h-36 w-36 rounded-3xl" }[size];
  const painted = PAINTED[artKind(character)];
  return (
    <div aria-hidden="true" className={`relative grid shrink-0 place-items-center overflow-hidden ${dims} ${AVATAR_TONES[avatarTone(character.id)]}`}>
      {painted ? (
        <Image src={painted} alt="" fill sizes={size === "sm" ? "48px" : "(min-width: 1024px) 200px, 45vw"} className="object-cover" />
      ) : (
        <>
          <span className="pointer-events-none absolute inset-0 tex-dots opacity-60" />
          <SpeciesArt character={character} className={size === "sm" ? "relative h-10 w-10" : "relative h-[72%] w-[72%] drop-shadow-sm"} />
        </>
      )}
      {size !== "sm" && (
        <span className="absolute bottom-2 left-2 rounded-full bg-paper/85 px-2 py-0.5 font-display text-xs font-semibold text-current">
          {initials(character.name)}
        </span>
      )}
    </div>
  );
}
