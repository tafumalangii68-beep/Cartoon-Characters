import type { Character } from "@/types";

/**
 * Original, generic illustrations of each character's TYPE (a cat, a duck, a person...).
 * They deliberately do not depict any specific copyrighted character; they only
 * show what kind of character an entry is.
 */
export type ArtKind =
  | "cat" | "mouse" | "dog" | "canine" | "duck" | "rabbit" | "pig" | "bird" | "bear" | "squirrel"
  | "moose" | "lion" | "bug" | "mammal" | "sea-sponge" | "starfish" | "octopus" | "crab" | "tiny"
  | "person" | "magic" | "alien" | "monster" | "ghost" | "princess" | "superhero" | "fairy" | "mermaid";

const RULES: [RegExp, ArtKind][] = [
  [/cat/i, "cat"], [/mouse/i, "mouse"], [/coyote/i, "canine"], [/dog/i, "dog"], [/duck/i, "duck"],
  [/rabbit/i, "rabbit"], [/pig/i, "pig"], [/canary|roadrunner|woodpecker|parrot/i, "bird"], [/bear/i, "bear"],
  [/squirrel/i, "squirrel"], [/moose/i, "moose"], [/lion/i, "lion"], [/cricket/i, "bug"], [/sponge/i, "sea-sponge"],
  [/starfish/i, "starfish"], [/octopus/i, "octopus"], [/crab/i, "crab"], [/plankton/i, "tiny"],
  [/meerkat|warthog|aardvark|monkey/i, "mammal"],
  // Non-animal types (checked after animals, so "Mouse (superhero)" stays a mouse)
  [/alien/i, "alien"], [/monster|ogre/i, "monster"], [/ghost/i, "ghost"], [/mermaid/i, "mermaid"],
  [/princess/i, "princess"], [/superhero/i, "superhero"], [/^fairy/i, "fairy"],
];

export function artKind(c: Character): ArtKind {
  for (const [re, k] of RULES) if (re.test(c.species ?? "")) return k;
  if (c.kind === "human") return "person";
  if (c.kind === "other") return "magic";
  return "mammal";
}

const L = "#2a2622"; // outline
const W = 3.2;

/** Shared cute face: two eyes, cheeks, small smile. */
function Face({ y = 54, gap = 10, mouth = true }: { y?: number; gap?: number; mouth?: boolean }) {
  return (
    <g>
      <ellipse cx={50 - gap} cy={y} rx="3.4" ry="4.2" fill={L} />
      <ellipse cx={50 + gap} cy={y} rx="3.4" ry="4.2" fill={L} />
      <circle cx={50 - gap - 0.9} cy={y - 1.6} r="1.1" fill="#fff" />
      <circle cx={50 + gap - 0.9} cy={y - 1.6} r="1.1" fill="#fff" />
      <ellipse cx={50 - gap - 7} cy={y + 8} rx="4" ry="2.6" fill="#f49aa0" opacity="0.55" />
      <ellipse cx={50 + gap + 7} cy={y + 8} rx="4" ry="2.6" fill="#f49aa0" opacity="0.55" />
      {mouth && <path d={`M${45} ${y + 9}q5 5 10 0`} stroke={L} strokeWidth="2.6" fill="none" strokeLinecap="round" />}
    </g>
  );
}

function Art({ kind }: { kind: ArtKind }) {
  const s = { stroke: L, strokeWidth: W, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
  switch (kind) {
    case "cat":
      return (
        <g>
          <path d="M22 44L26 16l20 18M78 44L74 16 54 34" fill="#f2a65a" {...s} />
          <circle cx="50" cy="56" r="30" fill="#f2a65a" {...s} />
          <path d="M30 20l4 12M70 20l-4 12" stroke="#f7c99a" strokeWidth="4" strokeLinecap="round" />
          <Face />
          <path d="M47 60l3 3 3-3" fill="#e5737d" stroke={L} strokeWidth="2" />
          <path d="M20 58h12M20 64l12-2M80 58H68M80 64l-12-2" stroke={L} strokeWidth="2" strokeLinecap="round" />
        </g>
      );
    case "mouse":
      return (
        <g>
          <ellipse cx="24" cy="32" rx="15" ry="14" fill="#b9b2ad" {...s} />
          <ellipse cx="76" cy="32" rx="15" ry="14" fill="#b9b2ad" {...s} />
          <ellipse cx="24" cy="32" rx="8" ry="7" fill="#f6b8c0" />
          <ellipse cx="76" cy="32" rx="8" ry="7" fill="#f6b8c0" />
          <ellipse cx="50" cy="58" rx="27" ry="26" fill="#b9b2ad" {...s} />
          <Face y={55} gap={9} />
          <circle cx="50" cy="63" r="3.5" fill="#e5737d" stroke={L} strokeWidth="2" />
        </g>
      );
    case "dog":
      return (
        <g>
          <path d="M26 30c-12 4-14 26-6 34 6-6 10-18 10-30z" fill="#8a5a3b" {...s} />
          <path d="M74 30c12 4 14 26 6 34-6-6-10-18-10-30z" fill="#8a5a3b" {...s} />
          <circle cx="50" cy="54" r="28" fill="#d9a066" {...s} />
          <ellipse cx="50" cy="68" rx="14" ry="10" fill="#f3dcc0" {...s} />
          <Face y={50} mouth={false} />
          <ellipse cx="50" cy="63" rx="5" ry="3.6" fill={L} />
          <path d="M45 70q5 4 10 0" stroke={L} strokeWidth="2.4" fill="none" strokeLinecap="round" />
        </g>
      );
    case "canine":
      return (
        <g>
          <path d="M26 42L28 12l18 20M74 42l-2-30-18 20" fill="#b08a63" {...s} />
          <path d="M50 30c18 0 28 14 28 28 0 12-12 22-28 22S22 70 22 58c0-14 10-28 28-28z" fill="#b08a63" {...s} />
          <path d="M38 64c4 10 20 10 24 0-4-4-20-4-24 0z" fill="#efdcc3" {...s} />
          <Face y={52} mouth={false} />
          <ellipse cx="50" cy="64" rx="4.5" ry="3.2" fill={L} />
        </g>
      );
    case "duck":
      return (
        <g>
          <circle cx="50" cy="52" r="28" fill="#f7f3ea" {...s} />
          <path d="M44 20c0-6 8-8 10-2" stroke={L} strokeWidth={W} fill="none" strokeLinecap="round" />
          <Face y={48} gap={10} mouth={false} />
          <path d="M34 62c10-6 22-6 32 0-6 10-26 10-32 0z" fill="#f5a524" {...s} />
        </g>
      );
    case "rabbit":
      return (
        <g>
          <path d="M36 40c-8-18-6-34 2-34s10 18 8 34M64 40c8-18 6-34-2-34s-10 18-8 34" fill="#e9e6f0" {...s} />
          <path d="M38 34c-3-12-2-22 1-22M62 34c3-12 2-22-1-22" stroke="#f6b8c0" strokeWidth="5" strokeLinecap="round" />
          <circle cx="50" cy="60" r="26" fill="#e9e6f0" {...s} />
          <Face y={57} gap={9} mouth={false} />
          <path d="M47 64l3 3 3-3" fill="#e5737d" stroke={L} strokeWidth="2" />
          <path d="M50 67v4M46 74h8" stroke={L} strokeWidth="2.2" strokeLinecap="round" />
          <rect x="46" y="70" width="8" height="6" rx="1.5" fill="#fff" stroke={L} strokeWidth="1.8" />
        </g>
      );
    case "pig":
      return (
        <g>
          <path d="M24 36l4-16 14 10M76 36l-4-16-14 10" fill="#f4a9b8" {...s} />
          <circle cx="50" cy="56" r="29" fill="#f7bfca" {...s} />
          <Face y={50} gap={12} mouth={false} />
          <ellipse cx="50" cy="64" rx="11" ry="8" fill="#f08fa3" {...s} />
          <ellipse cx="46" cy="64" rx="2" ry="3" fill={L} />
          <ellipse cx="54" cy="64" rx="2" ry="3" fill={L} />
        </g>
      );
    case "bird":
      return (
        <g>
          <path d="M50 22c-2-8 6-12 10-8M50 22c4-6 12-6 12 0" stroke={L} strokeWidth={W} fill="#f5c542" strokeLinecap="round" />
          <circle cx="50" cy="54" r="28" fill="#f5c542" {...s} />
          <Face y={50} gap={10} mouth={false} />
          <path d="M42 60l8 10 8-10z" fill="#f08a24" {...s} />
          <path d="M22 60c-6 2-8 10-4 14M78 60c6 2 8 10 4 14" stroke={L} strokeWidth={W} fill="none" />
        </g>
      );
    case "bear":
      return (
        <g>
          <circle cx="26" cy="30" r="12" fill="#9c6b45" {...s} />
          <circle cx="74" cy="30" r="12" fill="#9c6b45" {...s} />
          <circle cx="26" cy="30" r="5.5" fill="#d9a77c" />
          <circle cx="74" cy="30" r="5.5" fill="#d9a77c" />
          <circle cx="50" cy="56" r="29" fill="#9c6b45" {...s} />
          <ellipse cx="50" cy="66" rx="13" ry="10" fill="#d9a77c" {...s} />
          <Face y={50} mouth={false} />
          <ellipse cx="50" cy="62" rx="5" ry="3.6" fill={L} />
          <path d="M45 69q5 4 10 0" stroke={L} strokeWidth="2.4" fill="none" strokeLinecap="round" />
        </g>
      );
    case "squirrel":
      return (
        <g>
          <path d="M78 80c14-8 16-34 2-46-8-6-18 0-14 10 6 0 10 6 6 14" fill="#c98a4b" {...s} />
          <path d="M30 34l2-14 12 12M64 32l2-14-12 12" fill="#c98a4b" {...s} />
          <circle cx="47" cy="56" r="25" fill="#c98a4b" {...s} />
          <ellipse cx="47" cy="66" rx="11" ry="8" fill="#f2d7b6" />
          <g transform="translate(-3 0)"><Face y={52} gap={9} /></g>
        </g>
      );
    case "moose":
      return (
        <g>
          <path d="M30 34c-12-2-20-12-18-22 6 4 6 10 12 10 0-6 2-10 6-12 2 6 2 12 6 16M70 34c12-2 20-12 18-22-6 4-6 10-12 10 0-6-2-10-6-12-2 6-2 12-6 16" fill="#e7c48c" {...s} />
          <path d="M50 30c16 0 24 12 24 26 0 16-10 26-24 26S26 72 26 56c0-14 8-26 24-26z" fill="#9a6a44" {...s} />
          <ellipse cx="50" cy="70" rx="15" ry="10" fill="#b98a62" {...s} />
          <Face y={50} mouth={false} />
          <ellipse cx="45" cy="70" rx="2" ry="2.6" fill={L} /><ellipse cx="55" cy="70" rx="2" ry="2.6" fill={L} />
        </g>
      );
    case "lion":
      return (
        <g>
          {Array.from({ length: 12 }).map((_, i) => {
            const a = (i / 12) * Math.PI * 2;
            return <circle key={i} cx={50 + Math.cos(a) * 30} cy={55 + Math.sin(a) * 30} r="11" fill="#c8742f" stroke={L} strokeWidth="2.4" />;
          })}
          <circle cx="50" cy="55" r="27" fill="#f0b55a" {...s} />
          <Face y={51} mouth={false} />
          <path d="M45 60h10l-5 5z" fill="#8a4f2a" stroke={L} strokeWidth="2" />
          <path d="M44 69q6 4 12 0" stroke={L} strokeWidth="2.4" fill="none" strokeLinecap="round" />
        </g>
      );
    case "bug":
      return (
        <g>
          <path d="M42 26c-4-10-12-14-18-12M58 26c4-10 12-14 18-12" stroke={L} strokeWidth={W} fill="none" strokeLinecap="round" />
          <circle cx="50" cy="44" r="20" fill="#7cc46b" {...s} />
          <ellipse cx="50" cy="76" rx="16" ry="14" fill="#5fa84f" {...s} />
          <g transform="translate(0 -10)"><Face y={52} gap={8} /></g>
        </g>
      );
    case "mammal":
      return (
        <g>
          <ellipse cx="28" cy="34" rx="9" ry="11" fill="#c9a27e" {...s} />
          <ellipse cx="72" cy="34" rx="9" ry="11" fill="#c9a27e" {...s} />
          <circle cx="50" cy="56" r="28" fill="#c9a27e" {...s} />
          <ellipse cx="50" cy="66" rx="12" ry="9" fill="#ead6bd" {...s} />
          <Face y={51} mouth={false} />
          <ellipse cx="50" cy="62" rx="4" ry="3" fill={L} />
          <path d="M46 69q4 3 8 0" stroke={L} strokeWidth="2.2" fill="none" strokeLinecap="round" />
        </g>
      );
    case "sea-sponge":
      return (
        <g>
          <rect x="20" y="22" width="60" height="62" rx="8" fill="#f5e06a" {...s} />
          {[[30, 34], [66, 40], [34, 72], [64, 74], [48, 28]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r="4" fill="#d9bd36" />)}
          <Face y={52} gap={11} />
        </g>
      );
    case "starfish":
      return (
        <g>
          <path d="M50 12l10 26 28 2-22 17 8 27-24-15-24 15 8-27-22-17 28-2z" fill="#f48aa0" {...s} />
          <Face y={50} gap={8} />
        </g>
      );
    case "octopus":
      return (
        <g>
          <path d="M24 60c0-24 12-38 26-38s26 14 26 38" fill="#9ab8e8" {...s} />
          {[26, 38, 50, 62, 74].map((x) => <path key={x} d={`M${x} 58c-2 10 2 18 ${x < 50 ? -4 : 4} 26`} stroke={L} strokeWidth="9" strokeLinecap="round" fill="none" />)}
          {[26, 38, 50, 62, 74].map((x) => <path key={`f${x}`} d={`M${x} 58c-2 10 2 18 ${x < 50 ? -4 : 4} 26`} stroke="#9ab8e8" strokeWidth="5" strokeLinecap="round" fill="none" />)}
          <Face y={46} gap={10} />
        </g>
      );
    case "crab":
      return (
        <g>
          <path d="M22 34c-8-2-10-12-4-16 2 6 8 6 10 2 4 4 2 12-6 14zM78 34c8-2 10-12 4-16-2 6-8 6-10 2-4 4-2 12 6 14z" fill="#e8533f" {...s} />
          <path d="M28 36l8 10M72 36l-8 10" stroke={L} strokeWidth={W} strokeLinecap="round" />
          <ellipse cx="50" cy="60" rx="30" ry="22" fill="#e8533f" {...s} />
          <path d="M22 70l-8 8M24 78l-6 8M78 70l8 8M76 78l6 8" stroke={L} strokeWidth={W} strokeLinecap="round" />
          <Face y={56} gap={10} />
        </g>
      );
    case "tiny":
      return (
        <g>
          <path d="M44 30c-2-8-8-12-12-12M56 30c2-8 8-12 12-12" stroke={L} strokeWidth={W} fill="none" strokeLinecap="round" />
          <ellipse cx="50" cy="58" rx="20" ry="28" fill="#6fbf73" {...s} />
          <ellipse cx="50" cy="48" rx="7" ry="8" fill="#fff" stroke={L} strokeWidth="2.4" />
          <circle cx="50" cy="48" r="3.4" fill={L} />
          <path d="M43 66q7 4 14 0" stroke={L} strokeWidth="2.4" fill="none" strokeLinecap="round" />
        </g>
      );
    case "person":
      return (
        <g>
          <circle cx="50" cy="52" r="27" fill="#f2c9a0" {...s} />
          <path d="M23 46c2-18 16-26 30-24 12 2 22 10 24 24-10-4-18-10-24-16-6 8-18 14-30 16z" fill="#5a3d2b" {...s} />
          <ellipse cx="23" cy="56" rx="4" ry="6" fill="#f2c9a0" {...s} />
          <ellipse cx="77" cy="56" rx="4" ry="6" fill="#f2c9a0" {...s} />
          <Face y={55} gap={10} />
        </g>
      );
    case "alien":
      return (
        <g>
          <path d="M38 24l-8-14M62 24l8-14" stroke={L} strokeWidth={W} strokeLinecap="round" />
          <circle cx="30" cy="9" r="4" fill="#f5c542" stroke={L} strokeWidth="2.4" />
          <circle cx="70" cy="9" r="4" fill="#f5c542" stroke={L} strokeWidth="2.4" />
          <path d="M50 20c18 0 30 12 30 30 0 18-14 34-30 34S20 68 20 50c0-18 12-30 30-30z" fill="#8fd16e" {...s} />
          <ellipse cx="38" cy="50" rx="8" ry="10" fill={L} />
          <ellipse cx="62" cy="50" rx="8" ry="10" fill={L} />
          <circle cx="35" cy="46" r="2.4" fill="#fff" /><circle cx="59" cy="46" r="2.4" fill="#fff" />
          <path d="M43 70q7 5 14 0" stroke={L} strokeWidth="2.6" fill="none" strokeLinecap="round" />
        </g>
      );
    case "monster":
      return (
        <g>
          <path d="M30 30l-6-16 14 8M70 30l6-16-14 8" fill="#fff4d6" {...s} />
          <path d="M50 22c20 0 32 14 32 32 0 20-14 32-32 32S18 74 18 54c0-18 12-32 32-32z" fill="#f29b48" {...s} />
          <circle cx="38" cy="48" r="8" fill="#fff" stroke={L} strokeWidth="2.4" />
          <circle cx="62" cy="48" r="8" fill="#fff" stroke={L} strokeWidth="2.4" />
          <circle cx="39" cy="49" r="3.6" fill={L} /><circle cx="61" cy="49" r="3.6" fill={L} />
          <path d="M34 66c10 8 22 8 32 0" fill="#7a2f1a" {...s} />
          <path d="M40 66l3 5 3-4M54 67l3 4 3-5" fill="#fff" stroke={L} strokeWidth="1.6" />
        </g>
      );
    case "ghost":
      return (
        <g>
          <path d="M24 84V46c0-16 12-28 26-28s26 12 26 28v38l-7-6-6 6-7-6-6 6-7-6-6 6z" fill="#ffffff" {...s} />
          <ellipse cx="41" cy="48" rx="4" ry="5.5" fill={L} />
          <ellipse cx="59" cy="48" rx="4" ry="5.5" fill={L} />
          <ellipse cx="50" cy="62" rx="5" ry="4" fill={L} />
          <ellipse cx="34" cy="56" rx="4" ry="2.6" fill="#f49aa0" opacity="0.5" />
          <ellipse cx="66" cy="56" rx="4" ry="2.6" fill="#f49aa0" opacity="0.5" />
        </g>
      );
    case "princess":
      return (
        <g>
          <path d="M22 60c-4-26 10-40 28-40s32 14 28 40l-4 24H26z" fill="#c9893f" {...s} />
          <circle cx="50" cy="56" r="24" fill="#f2c9a0" {...s} />
          <path d="M28 48c4-12 14-18 22-18s18 6 22 18c-8-2-16-6-22-12-6 6-14 10-22 12z" fill="#c9893f" {...s} />
          <path d="M34 30l4-14 6 8 6-12 6 12 6-8 4 14z" fill="#f5c542" {...s} />
          <circle cx="50" cy="18" r="2.4" fill="#e5374b" />
          <g transform="translate(0 4)"><Face y={54} gap={9} /></g>
        </g>
      );
    case "superhero":
      return (
        <g>
          <path d="M18 92c2-22 14-30 32-30s30 8 32 30z" fill="#e5374b" {...s} />
          <circle cx="50" cy="46" r="24" fill="#f2c9a0" {...s} />
          <path d="M26 40c2-14 12-22 24-22s22 8 24 22c-10-6-38-6-48 0z" fill="#3a3a5a" {...s} />
          <path d="M28 46c6-4 16-4 22 0 6-4 16-4 22 0-2 6-8 9-14 8-4 0-6-3-8-3s-4 3-8 3c-6 1-12-2-14-8z" fill="#2f7fd8" {...s} />
          <circle cx="40" cy="47" r="2.6" fill="#fff" /><circle cx="60" cy="47" r="2.6" fill="#fff" />
          <path d="M43 58q7 5 14 0" stroke={L} strokeWidth="2.6" fill="none" strokeLinecap="round" />
          <path d="M42 74l8 8 8-8-8-6z" fill="#f5c542" stroke={L} strokeWidth="2" />
        </g>
      );
    case "fairy":
      return (
        <g>
          <ellipse cx="26" cy="46" rx="16" ry="22" fill="#cdeefc" stroke={L} strokeWidth="2.4" opacity="0.95" />
          <ellipse cx="74" cy="46" rx="16" ry="22" fill="#cdeefc" stroke={L} strokeWidth="2.4" opacity="0.95" />
          <path d="M36 92l6-24h16l6 24z" fill="#f49ac1" {...s} />
          <circle cx="50" cy="48" r="20" fill="#f2c9a0" {...s} />
          <path d="M30 44c2-12 10-18 20-18s18 6 20 18c-6-2-14-6-20-10-6 4-14 8-20 10z" fill="#8a5a3b" {...s} />
          <g transform="translate(0 -4)"><Face y={54} gap={8} /></g>
          <path d="M78 70l8-14" stroke={L} strokeWidth="2.6" strokeLinecap="round" />
          <path d="M86 52l2 4 4 2-4 2-2 4-2-4-4-2 4-2z" fill="#fbd96a" />
        </g>
      );
    case "mermaid":
      return (
        <g>
          <path d="M40 60c-4 14 0 24 10 30-10 0-18 4-20 6 10-2 22-2 30 0-2-2-6-4-10-6 10-6 14-16 10-30z" fill="#8a6fd6" {...s} />
          <path d="M24 56c-2-24 10-38 26-38s28 14 26 38l-6 10H30z" fill="#6b4a2b" {...s} />
          <circle cx="50" cy="46" r="21" fill="#f2c9a0" {...s} />
          <g transform="translate(0 -8)"><Face y={54} gap={8} /></g>
          <circle cx="20" cy="30" r="3" fill="#bfe0ff" stroke={L} strokeWidth="1.6" />
          <circle cx="82" cy="22" r="4" fill="#bfe0ff" stroke={L} strokeWidth="1.6" />
        </g>
      );
    case "magic":
      return (
        <g>
          <path d="M50 8L28 60h44z" fill="#7b5cd6" {...s} />
          <path d="M20 62c10-6 50-6 60 0-4 8-56 8-60 0z" fill="#5a40b0" {...s} />
          <path d="M50 26l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" fill="#fbd96a" />
          <circle cx="36" cy="80" r="3" fill="#fbd96a" /><circle cx="64" cy="84" r="2.4" fill="#fbd96a" /><circle cx="76" cy="76" r="2" fill="#fbd96a" />
          <path d="M26 86l4-4M70 70l4-4" stroke="#fbd96a" strokeWidth="2.4" strokeLinecap="round" />
        </g>
      );
  }
}

/** Generic illustration for a character's type. Decorative (the card shows the name). */
export default function SpeciesArt({ character, className = "" }: { character: Character; className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 100 100" className={className}>
      <Art kind={artKind(character)} />
    </svg>
  );
}
