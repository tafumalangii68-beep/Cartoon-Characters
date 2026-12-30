/**
 * Original hand-drawn-style SVG illustrations used in page heroes.
 * All are decorative (aria-hidden); page text carries the meaning.
 */
const LINE = "#2a2622";

/** Classic page: vintage movie camera on a tripod, with film reels and a strip. */
export function ClassicCameraArt({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={className} viewBox="0 0 360 300" fill="none" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="190" cy="140" r="120" fill="#f1dfb8" />
      {/* sunburst rays */}
      {Array.from({ length: 16 }).map((_, i) => {
        const a = (i / 16) * Math.PI * 2;
        return <path key={i} d={`M${190 + Math.cos(a) * 70} ${140 + Math.sin(a) * 70}L${190 + Math.cos(a) * 118} ${140 + Math.sin(a) * 118}`} stroke="#e6cc94" strokeWidth="10" />;
      })}
      {/* film strip */}
      <path d="M10 250c80-30 150 10 230-20s100-10 115 0" stroke={LINE} strokeWidth="34" />
      <path d="M10 250c80-30 150 10 230-20s100-10 115 0" stroke="#3d3631" strokeWidth="26" />
      <path d="M10 250c80-30 150 10 230-20s100-10 115 0" stroke="#f6ebd3" strokeWidth="5" strokeDasharray="10 12" />
      {/* tripod */}
      <path d="M180 175l-48 95M196 175l4 98M210 175l50 92" stroke={LINE} strokeWidth="7" />
      {/* reels */}
      <circle cx="140" cy="70" r="40" fill="#f6ebd3" stroke={LINE} strokeWidth="6" />
      <circle cx="222" cy="64" r="34" fill="#f6ebd3" stroke={LINE} strokeWidth="6" />
      {[0, 120, 240].map((d) => {
        const r = (d * Math.PI) / 180;
        return (
          <g key={d}>
            <circle cx={140 + Math.cos(r) * 20} cy={70 + Math.sin(r) * 20} r="9" fill="#17685d" stroke={LINE} strokeWidth="4" />
            <circle cx={222 + Math.cos(r + 0.5) * 16} cy={64 + Math.sin(r + 0.5) * 16} r="7" fill="#17685d" stroke={LINE} strokeWidth="4" />
          </g>
        );
      })}
      <circle cx="140" cy="70" r="6" fill={LINE} />
      <circle cx="222" cy="64" r="5" fill={LINE} />
      {/* camera body */}
      <rect x="128" y="104" width="128" height="78" rx="12" fill="#3d3631" stroke={LINE} strokeWidth="6" />
      <rect x="142" y="118" width="56" height="18" rx="5" fill="#f6ebd3" opacity="0.85" />
      <circle cx="230" cy="143" r="12" fill="#17685d" stroke={LINE} strokeWidth="5" />
      {/* lens */}
      <path d="M256 124l46-18v72l-46-18z" fill="#6b5d52" stroke={LINE} strokeWidth="6" />
      <ellipse cx="303" cy="142" rx="10" ry="36" fill="#f6ebd3" stroke={LINE} strokeWidth="6" />
      {/* crank */}
      <path d="M128 150h-20v22" stroke={LINE} strokeWidth="6" />
      <circle cx="108" cy="176" r="6" fill={LINE} />
      {/* motion sparks */}
      <path d="M318 92l14-12M326 142h18M318 192l14 12" stroke={LINE} strokeWidth="5" />
    </svg>
  );
}

/** TV page: a retro television set. The screen area (x 70–250, y 92–232) is left for an image overlay. */
export function RetroTvArt({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={className} viewBox="0 0 360 330" fill="none" strokeLinecap="round" strokeLinejoin="round">
      {/* antennas */}
      <path d="M170 60L112 6M190 60l58-52" stroke={LINE} strokeWidth="6" />
      <circle cx="110" cy="6" r="7" fill="#e86f4a" stroke={LINE} strokeWidth="4" />
      <circle cx="250" cy="7" r="7" fill="#e86f4a" stroke={LINE} strokeWidth="4" />
      <ellipse cx="180" cy="62" rx="26" ry="10" fill="#3d3631" stroke={LINE} strokeWidth="5" />
      {/* cabinet */}
      <rect x="30" y="66" width="300" height="200" rx="34" fill="#e0894f" stroke={LINE} strokeWidth="7" />
      <rect x="44" y="80" width="272" height="172" rx="26" fill="#c96f39" opacity="0.35" />
      {/* screen bezel */}
      <rect x="58" y="82" width="204" height="160" rx="30" fill="#2a2622" />
      <rect x="70" y="92" width="180" height="140" rx="24" fill="#17685d" />
      <path d="M86 108c30-10 70-12 110-4" stroke="#fff" strokeOpacity="0.35" strokeWidth="6" />
      {/* control panel */}
      <circle cx="290" cy="122" r="16" fill="#f6ebd3" stroke={LINE} strokeWidth="5" />
      <path d="M290 112v10" stroke={LINE} strokeWidth="4" />
      <circle cx="290" cy="170" r="16" fill="#f6ebd3" stroke={LINE} strokeWidth="5" />
      <path d="M282 170h16" stroke={LINE} strokeWidth="4" />
      {[204, 216, 228].map((y) => (
        <path key={y} d={`M276 ${y}h28`} stroke={LINE} strokeWidth="4" />
      ))}
      {/* legs */}
      <path d="M80 266l-14 52M280 266l14 52" stroke={LINE} strokeWidth="8" />
      {/* sparkles */}
      <path d="M18 120l10 4-10 4-4 10-4-10-10-4 10-4 4-10zM344 250l7 3-7 3-3 7-3-7-7-3 7-3 3-7z" fill="#f2c94c" stroke={LINE} strokeWidth="2.5" />
    </svg>
  );
}

/** Sidekicks page: comic-book starburst. */
export function StarBurst({ className = "", fill = "#ffd84d" }: { className?: string; fill?: string }) {
  const pts = Array.from({ length: 28 }, (_, i) => {
    const a = (i / 28) * Math.PI * 2;
    const r = i % 2 ? 100 : 72;
    return `${120 + Math.cos(a) * r},${120 + Math.sin(a) * r}`;
  }).join(" ");
  return (
    <svg aria-hidden="true" className={className} viewBox="0 0 240 240">
      <polygon points={pts} fill={fill} stroke={LINE} strokeWidth="5" strokeLinejoin="round" />
    </svg>
  );
}

/** 404 page: a film reel with its strip unspooling. */
export function UnspooledReelArt({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={className} viewBox="0 0 360 240" fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d="M150 120c40 40 70 90 120 70s20-80 60-70" stroke={LINE} strokeWidth="30" />
      <path d="M150 120c40 40 70 90 120 70s20-80 60-70" stroke="#3d3631" strokeWidth="22" />
      <path d="M150 120c40 40 70 90 120 70s20-80 60-70" stroke="#f6ebd3" strokeWidth="4" strokeDasharray="9 11" />
      <circle cx="110" cy="110" r="80" fill="#f6ebd3" stroke={LINE} strokeWidth="7" />
      {[0, 72, 144, 216, 288].map((d) => {
        const r = (d * Math.PI) / 180;
        return <circle key={d} cx={110 + Math.cos(r) * 44} cy={110 + Math.sin(r) * 44} r="18" fill="#17685d" stroke={LINE} strokeWidth="5" />;
      })}
      <circle cx="110" cy="110" r="12" fill={LINE} />
      <text x="300" y="70" fontFamily="var(--font-fredoka), sans-serif" fontSize="44" fontWeight="700" fill="#17685d" stroke={LINE} strokeWidth="2">?</text>
    </svg>
  );
}

/** Small icon badges for the legal pages. */
export function LegalIcon({ kind, className = "" }: { kind: "privacy" | "terms" | "cookies" | "disclaimer" | "about" | "contact"; className?: string }) {
  const paths: Record<typeof kind, React.ReactNode> = {
    privacy: (
      <>
        <path d="M32 6l20 8v14c0 14-9 24-20 30C21 52 12 42 12 28V14z" fill="#ddede0" />
        <rect x="23" y="27" width="18" height="15" rx="3" fill="#17685d" />
        <path d="M26 27v-4a6 6 0 0 1 12 0v4" stroke="#17685d" />
      </>
    ),
    terms: (
      <>
        <path d="M16 6h24l10 10v40H16z" fill="#ddede0" />
        <path d="M40 6v10h10M23 28h18M23 36h18M23 44h12" />
      </>
    ),
    cookies: (
      <>
        <path d="M32 8a24 24 0 1 0 24 24 7 7 0 0 1-8-8 7 7 0 0 1-8-8 7 7 0 0 1-8-8z" fill="#f1dfb8" />
        <circle cx="24" cy="30" r="3" fill="#2a2622" />
        <circle cx="36" cy="42" r="3" fill="#2a2622" />
        <circle cx="22" cy="44" r="2.5" fill="#2a2622" />
        <circle cx="40" cy="30" r="2" fill="#2a2622" />
      </>
    ),
    disclaimer: (
      <>
        <circle cx="32" cy="32" r="24" fill="#ddede0" />
        <path d="M32 28v16" />
        <circle cx="32" cy="20" r="2" fill="#2a2622" />
      </>
    ),
    about: (
      <>
        <path d="M32 54s-20-12-20-28a11 11 0 0 1 20-6 11 11 0 0 1 20 6c0 16-20 28-20 28z" fill="#ddede0" />
      </>
    ),
    contact: (
      <>
        <rect x="8" y="16" width="48" height="34" rx="6" fill="#ddede0" />
        <path d="M10 20l22 16 22-16" />
      </>
    ),
  };
  return (
    <svg aria-hidden="true" className={className} viewBox="0 0 64 64" fill="none" stroke={LINE} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
      {paths[kind]}
    </svg>
  );
}

/** Generic decorative sparkle. */
export function Sparkle({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 1l2.6 7.4L22 11l-7.4 2.6L12 21l-2.6-7.4L2 11l7.4-2.6z" />
    </svg>
  );
}

/** Rolling hills band used at the bottom of illustrated heroes. */
export function HillsBand({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={className} viewBox="0 0 1440 120" preserveAspectRatio="none">
      <path d="M0 70 C 240 20, 480 100, 760 50 S 1220 20, 1440 60 V120 H0z" fill="var(--hill-back)" />
      <path d="M0 95 C 300 60, 560 120, 900 85 S 1300 75, 1440 95 V120 H0z" fill="var(--hill-front)" />
    </svg>
  );
}
