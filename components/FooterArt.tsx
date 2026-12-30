/**
 * Original hand-drawn-style SVG artwork and icons used by the footer.
 * All decorative pieces are aria-hidden; icons that carry meaning get labels where used.
 */

const OUTLINE = "#242424";

export function ChevronRight() {
  return (
    <svg aria-hidden="true" className="h-3.5 w-3.5 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 5l7 7-7 7" />
    </svg>
  );
}

export function BookIcon() {
  return (
    <svg aria-hidden="true" className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 5.5C4.5 4 8 4 12 6c4-2 7.5-2 10-.5V19c-2.5-1.5-6-1.5-10 .5-4-2-7.5-2-10-.5z" />
      <path d="M12 6v13.5" />
    </svg>
  );
}

export function InfoIcon() {
  return (
    <svg aria-hidden="true" className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <circle cx="12" cy="12" r="9.5" />
      <path d="M12 11v6" />
      <circle cx="12" cy="7.6" r="0.6" fill="currentColor" />
    </svg>
  );
}

/** Simple, recognizable social glyphs (drawn here, no icon library). */
export function SocialIcon({ network }: { network: "youtube" | "instagram" | "x" | "facebook" | "pinterest" }) {
  const common = { "aria-hidden": true, className: "h-5 w-5", viewBox: "0 0 24 24" } as const;
  switch (network) {
    case "youtube":
      return (
        <svg {...common} fill="currentColor">
          <path d="M21.6 7.2a2.6 2.6 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.6 2.6 0 0 0 2.4 7.2 27 27 0 0 0 2 12a27 27 0 0 0 .4 4.8 2.6 2.6 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.6 2.6 0 0 0 1.8-1.8A27 27 0 0 0 22 12a27 27 0 0 0-.4-4.8zM10 15V9l5.2 3z" />
        </svg>
      );
    case "instagram":
      return (
        <svg {...common} fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
    case "x":
      return (
        <svg {...common} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
          <path d="M5 4l14 16M19 4L5 20" />
        </svg>
      );
    case "facebook":
      return (
        <svg {...common} fill="currentColor">
          <path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.6-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4V10.5H8v3h2.5V21z" />
        </svg>
      );
    case "pinterest":
      return (
        <svg {...common} fill="currentColor">
          <path d="M12 2.5a9.5 9.5 0 0 0-3.5 18.3c-.1-.8-.1-2 0-2.8l1.2-5s-.3-.6-.3-1.5c0-1.4.8-2.5 1.8-2.5.9 0 1.3.6 1.3 1.4 0 .9-.6 2.2-.9 3.4-.2 1 .5 1.9 1.6 1.9 1.9 0 3.3-2 3.3-4.9 0-2.6-1.8-4.4-4.5-4.4-3 0-4.8 2.3-4.8 4.6 0 .9.4 1.9.8 2.4l.1.4-.3 1.2c0 .2-.2.3-.4.2-1.3-.6-2.2-2.5-2.2-4.1 0-3.3 2.4-6.4 7-6.4 3.7 0 6.5 2.6 6.5 6.1 0 3.7-2.3 6.6-5.5 6.6-1.1 0-2.1-.6-2.4-1.2l-.7 2.5c-.2.9-.9 2.1-1.3 2.8A9.5 9.5 0 1 0 12 2.5z" />
        </svg>
      );
  }
}

/** Vintage clapperboard and film reel with motion lines. */
export function Clapperboard({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={className} viewBox="0 0 220 150" fill="none" strokeLinecap="round" strokeLinejoin="round">
      {/* motion lines */}
      <path d="M14 70l22 6M10 92l24-2M22 114l18-8" stroke="var(--footer-bg)" strokeWidth="5" />
      {/* board body */}
      <g transform="rotate(-8 100 95)">
        <rect x="42" y="62" width="112" height="72" rx="8" fill="var(--footer-teal)" stroke={OUTLINE} strokeWidth="5" />
        <path d="M54 88h88M54 104h60M54 118h74" stroke="#fbf8ed" strokeOpacity="0.55" strokeWidth="4" />
        {/* striped bar on the body */}
        <rect x="42" y="50" width="112" height="16" rx="3" fill="#fbf8ed" stroke={OUTLINE} strokeWidth="5" />
        <path d="M58 50l-12 16M82 50l-12 16M106 50l-12 16M130 50l-12 16M152 52l-10 14" stroke={OUTLINE} strokeWidth="6" />
      </g>
      {/* open clapper arm */}
      <g transform="rotate(-28 46 46)">
        <rect x="40" y="28" width="112" height="16" rx="3" fill="#fbf8ed" stroke={OUTLINE} strokeWidth="5" />
        <path d="M60 28l-12 16M84 28l-12 16M108 28l-12 16M132 28l-12 16" stroke={OUTLINE} strokeWidth="6" />
      </g>
      <circle cx="46" cy="50" r="5" fill={OUTLINE} />
      {/* film reel */}
      <circle cx="178" cy="108" r="34" fill="#fbf8ed" stroke={OUTLINE} strokeWidth="5" />
      <circle cx="178" cy="108" r="6" fill={OUTLINE} />
      {[0, 72, 144, 216, 288].map((a) => {
        const r = (a * Math.PI) / 180;
        return <circle key={a} cx={178 + 19 * Math.cos(r)} cy={108 + 19 * Math.sin(r)} r="8" fill="var(--footer-teal)" stroke={OUTLINE} strokeWidth="4" />;
      })}
    </svg>
  );
}

/** Rolling hills with bushes at each edge, sitting behind the copyright bar. */
export function Hills({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={className} viewBox="0 0 1440 160" preserveAspectRatio="none">
      <path d="M0 90 C 220 40, 420 120, 720 70 S 1200 30, 1440 80 V160 H0z" fill="var(--hill-back)" />
      <path d="M0 120 C 260 80, 520 140, 860 105 S 1280 90, 1440 115 V160 H0z" fill="var(--hill-front)" />
    </svg>
  );
}

export function Bush({ className = "", flip = false }: { className?: string; flip?: boolean }) {
  return (
    <svg aria-hidden="true" className={className} viewBox="0 0 200 120" style={flip ? { transform: "scaleX(-1)" } : undefined}>
      <circle cx="60" cy="78" r="46" fill="var(--bush-dark)" />
      <circle cx="112" cy="62" r="52" fill="var(--bush)" />
      <circle cx="162" cy="86" r="38" fill="var(--bush-dark)" />
      <circle cx="28" cy="96" r="30" fill="var(--bush)" />
      <path d="M96 40c6-6 14-8 22-6M140 70c5-4 11-5 17-3" stroke="#fbf8ed" strokeOpacity="0.35" strokeWidth="5" fill="none" strokeLinecap="round" />
    </svg>
  );
}
